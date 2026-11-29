#!/usr/bin/env python3
"""
Scrape www.jdickinson.co.uk (WordPress, custom "jdickinson" theme) into
scripts/import/data/content.json, which scripts/import/seed.ts loads into Payload.

    python3 scripts/import/scrape.py            # uses the .wp-cache download cache
    python3 scripts/import/scrape.py --refresh  # re-download everything

The theme stores its page sections in ACF flexible content, which the REST API
does not expose, so pages are read from the rendered HTML: each theme section
type is mapped onto a Payload layout block. Posts, page metadata (Yoast SEO),
products and the menus come from the REST API and the rendered header/footer.

Conventions in the output (resolved by seed.ts):
  {"$media": url, "alt": ...}  -> a Media document (downloaded on import)
  {"$form": key}               -> a form-builder form
  keys ending in "_html"       -> converted to Lexical rich text
"""
import hashlib
import html as htmllib
import json
import os
import re
import subprocess
import sys
from datetime import datetime
from urllib.parse import urljoin, urlparse

from bs4 import BeautifulSoup, Comment, NavigableString, Tag

SITE = 'https://www.jdickinson.co.uk'
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CACHE = os.path.join(ROOT, '.wp-cache')
OUT = os.path.join(ROOT, 'scripts/import/data/content.json')
ICONS_OUT = os.path.join(ROOT, 'src/lib/icons.json')
REFRESH = '--refresh' in sys.argv
os.makedirs(CACHE, exist_ok=True)

warnings: list[str] = []


def warn(msg: str):
    warnings.append(msg)
    print('  !', msg, file=sys.stderr)


# --------------------------------------------------------------------------- fetching

def fetch(url: str) -> str:
    """GET with an on-disk cache. curl respects HTTPS_PROXY."""
    key = hashlib.sha1(url.encode()).hexdigest()
    path = os.path.join(CACHE, key)
    if not REFRESH and os.path.exists(path):
        with open(path, encoding='utf-8') as f:
            return f.read()
    for attempt in range(4):
        res = subprocess.run(
            ['curl', '-sSL', '--max-time', '90', '-A', 'Mozilla/5.0 (site-migration)', url],
            capture_output=True,
        )
        if res.returncode == 0:
            text = res.stdout.decode('utf-8', 'replace')
            with open(path, 'w', encoding='utf-8') as f:
                f.write(text)
            return text
    raise RuntimeError(f'failed to fetch {url}: {res.stderr.decode()}')


def api(path: str):
    out = []
    page = 1
    while True:
        sep = '&' if '?' in path else '?'
        data = json.loads(fetch(f'{SITE}/wp-json/{path}{sep}per_page=100&page={page}'))
        if not isinstance(data, list) or not data:
            break
        out += data
        if len(data) < 100:
            break
        page += 1
    return out


def soup(html: str) -> BeautifulSoup:
    return BeautifulSoup(html, 'lxml')


# --------------------------------------------------------------------------- helpers

def text(el) -> str:
    if el is None:
        return ''
    return re.sub(r'\s+', ' ', el.get_text()).strip()


def copy(el: Tag) -> Tag:
    """Detached copy of an element (so it can be trimmed without touching the page)."""
    return soup(str(el)).body.find(True)


def clean_text(s: str) -> str:
    return re.sub(r'\s+', ' ', htmllib.unescape(s or '')).strip()


def local_url(href: str | None) -> str:
    """Make links to the old site relative; keep tel:, mailto:, anchors and external URLs."""
    if not href:
        return ''
    href = href.strip()
    if href.startswith(('tel:', 'mailto:', '#')):
        return href.replace(' ', '')
    m = re.match(r'^https?://(www\.)?jdickinson\.co\.uk(/.*)?$', href, re.I)
    if m:
        href = m.group(2) or '/'
    if href.startswith('/') and not href.startswith('/wp-content/'):
        # strip trailing slash (except root) so links match the new routes
        path, _, rest = href.partition('#')
        path, _, query = path.partition('?')
        if len(path) > 1:
            path = path.rstrip('/')
        href = path + (f'?{query}' if query else '') + (f'#{rest}' if rest else '')
    return href


def media_url(url: str | None) -> str | None:
    """Normalise theme image URLs: lazy-load attributes, webp-express copies, relative URLs."""
    if not url or url.startswith('data:'):
        return None
    url = urljoin(SITE + '/', url.strip())
    url = re.sub(r'^http://', 'https://', url)
    url = url.replace('://jdickinson.co.uk', '://www.jdickinson.co.uk')
    m = re.match(r'^(https://www\.jdickinson\.co\.uk/wp-content/)webp-express/webp-images/(?:doc-root/wp-content/)?(uploads/.+)\.webp$', url)
    if m:
        url = m.group(1) + m.group(2)
    return url


def img_src(img: Tag | None) -> str | None:
    if img is None:
        return None
    if img.name == 'image':
        return media_url(img.get('xlink:href') or img.get('href'))
    return media_url(img.get('data-src') or img.get('src'))


def media(img: Tag | None, alt: str | None = None):
    url = img_src(img)
    if not url:
        return None
    a = alt if alt is not None else (img.get('alt') or img.get('title') or '')
    return {'$media': url, 'alt': clean_text(a)}


def strip_comments(el: Tag):
    for c in el.find_all(string=lambda s: isinstance(s, Comment)):
        c.extract()


def is_button(a: Tag) -> bool:
    cls = a.get('class', [])
    return a.name in ('a', 'button') and ('rollover' in cls or 'button' in cls)


def appearance(a: Tag) -> str:
    cls = ' '.join(a.get('class', []))
    if 'button--white' in cls or re.search(r'(^| )bg-white( |$)', cls):
        return 'white'
    if re.search(r'(^| )bg-primary( |$)', cls) or 'button--secondary' in cls:
        return 'red'
    return 'yellow'


def button(a: Tag) -> dict:
    return {
        'link': {
            'type': 'custom',
            'url': local_url(a.get('href')),
            'label': text(a),
            'newTab': a.get('target') == '_blank',
            'appearance': appearance(a),
        }
    }


def buttons(el: Tag | None) -> list:
    if el is None:
        return []
    return [button(a) for a in el.find_all('a') if is_button(a) and a.get('href')]


def subheading(el: Tag | None) -> str | None:
    if el is None:
        return None
    p = el.find('p', class_='subheading')
    return text(p) or None


ALLOWED_ATTRS = {'href', 'src', 'alt', 'colspan', 'rowspan', 'target'}


def rich_html(el: Tag | None, drop_headings=False) -> str:
    """Inner HTML of a content area without theme chrome (subheadings, buttons, scripts)."""
    if el is None:
        return ''
    el = copy(el)
    strip_comments(el)
    for x in el.find_all(['script', 'style', 'svg', 'form', 'iframe', 'noscript', 'button']):
        if x.name == 'iframe' and 'youtube' in (x.get('src') or ''):
            continue
        x.decompose()
    for x in el.find_all('p', class_='subheading'):
        x.decompose()
    for a in el.find_all('a'):
        if is_button(a):
            a.decompose()
    for img in el.find_all('img'):
        src = img_src(img)
        if src:
            img.attrs = {'src': src, 'alt': img.get('alt', '')}
        else:
            img.decompose()
    for a in el.find_all('a'):
        a['href'] = local_url(a.get('href'))
    # unwrap presentational wrappers
    for t in el.find_all(['span', 'div', 'font', 'section', 'article']):
        t.unwrap()
    for t in el.find_all(True):
        t.attrs = {k: v for k, v in t.attrs.items() if k in ALLOWED_ATTRS}
    for t in el.find_all(['p', 'h2', 'h3', 'h4', 'li']):
        if not t.get_text(strip=True) and not t.find('img'):
            t.decompose()
    out = ''.join(str(c) for c in el.contents).strip()
    return out


def icon_name(el: Tag | None) -> str | None:
    if el is None:
        return None
    svg = el if el.name == 'svg' else el.find('svg', id=True)
    if svg is not None and svg.get('id') in ICONS:
        return svg.get('id')
    return None


# --------------------------------------------------------------------------- icons

ICONS: dict[str, dict] = {}


def collect_icons(s: BeautifulSoup):
    """The theme inlines Font Awesome / Ionicons SVGs with an id; keep them as an icon library."""
    for svg in s.find_all('svg', id=True):
        name = svg.get('id')
        if name in ICONS or name in ('close',) or not svg.get('viewbox'):
            continue
        paths = ''.join(str(p) for p in svg.find_all(['path', 'circle', 'rect', 'polygon', 'g'], recursive=False))
        if not paths:
            continue
        ICONS[name] = {'viewBox': svg.get('viewbox'), 'body': re.sub(r'\s(fill|class|data-name|id)="[^"]*"', '', paths)}


# --------------------------------------------------------------------------- section parsers

def parse_breadcrumbs(el: Tag) -> bool:
    return el.find(id='breadcrumbs') is not None


def p_home_hero(sec: Tag):
    slides = []
    for sl in sec.select('.swiper-slide'):
        h1 = sl.find(['h1', 'h2'])
        hl = h1.find('span') if h1 else None
        highlight = text(hl) if hl else None
        if hl:
            hl.extract()
        heading = text(h1)
        usps = [{'icon': icon_name(li), 'text': text(li)} for li in sl.select('ul li')]
        intro = None
        for p in sl.find_all('p'):
            if 'subheading' in p.get('class', []) or p.find_parent('form') or 'message-box' in p.get('class', []):
                continue
            intro = text(p)
            break
        slides.append({
            'image': media(sl.find('img', recursive=False) or sl.find('img')),
            'eyebrow': subheading(sl),
            'heading': heading,
            'highlight': highlight,
            'text': intro,
            'usps': usps,
            'showBookingForm': sl.find('form', class_='banner-form') is not None,
        })
    return {'blockType': 'homeHero', 'slides': slides, 'showGoogleBadge': True}


def p_booking_hero(sec: Tag):
    cont = sec.find('div', class_='container')
    return {
        'blockType': 'homeHero',
        'slides': [{
            'image': media(sec.find('img', recursive=False) or sec.find('img')),
            'eyebrow': None,
            'heading': text(cont.find('h1')),
            'highlight': None,
            'text': None,
            'usps': [{'icon': icon_name(li), 'text': text(li)} for li in cont.select('ul li')],
            'showBookingForm': cont.find('form') is not None,
        }],
        'showGoogleBadge': False,
        'size': 'compact',
    }


def p_inner_hero(sec: Tag):
    inner = sec.find('div', class_='container')
    left = inner.find('div', class_='lg:w-6/12') if inner else None
    heading_wrap = left.find('div', class_='mb-8') if left else None
    h1 = left.find('h1') if left else None
    intro = ''
    if heading_wrap:
        hw = soup(str(heading_wrap)).div
        if hw.h1:
            hw.h1.decompose()
        intro = rich_html(hw)
    usp_li = (left.select('ul li') if left else [])
    right_ul = None
    style = 'split'
    bg_img = inner.find('img', recursive=False) if inner else None
    svg_img = sec.select_one('svg[preserveaspectratio] image')
    side = inner.select_one('div.lg\\:w-7\\/12 ul') if inner else None
    if bg_img is not None and 'lg:hidden' not in bg_img.get('class', []):
        style = 'background'
        image = media(bg_img)
        if side is not None:
            right_ul = side
    else:
        image = media(svg_img) if svg_img is not None else media(bg_img)
    usps = [{'icon': icon_name(li), 'text': text(li)} for li in (right_ul.find_all('li') if right_ul else usp_li)]
    strip = 'none'
    strip_heading = None
    form_strip = sec.select_one('.hero--inner--form')
    booking_strip = sec.find('form', class_='site-form')
    if form_strip is not None:
        strip = 'callback'
        strip_heading = text(form_strip.find('p'))
    elif booking_strip is not None:
        strip = 'booking'
        p = booking_strip.find_parent('div').find('p') if booking_strip.find_parent('div') else None
        strip_heading = text(p) or None
    return {
        'blockType': 'pageHero',
        'style': style,
        'showBreadcrumbs': parse_breadcrumbs(sec),
        'heading': text(h1),
        'content_html': intro,
        'usps': usps,
        'links': buttons(left),
        'image': image,
        'strip': strip,
        'stripHeading': strip_heading,
        'showGoogleBadge': True,
    }


def p_contact_hero(sec: Tag):
    cont = sec.find('div', class_='container')
    left = cont.find('div', class_='xl:w-7/12')
    right = cont.find('div', class_='xl:w-5/12')
    l2 = soup(str(left)).div
    h1 = l2.find('h1')
    heading = text(h1)
    h1.decompose()
    usps = []
    for li in right.select('ul li'):
        a = li.find('a')
        usps.append({'icon': icon_name(li), 'text': text(li), 'url': local_url(a.get('href')) if a else None})
    return {
        'blockType': 'pageHero',
        'style': 'background',
        'showBreadcrumbs': False,
        'heading': heading,
        'content_html': rich_html(l2),
        'usps': usps,
        'links': buttons(right),
        'image': media(sec.find('img', recursive=False) or sec.find_all('img')[-1]),
        'strip': 'none',
        'showGoogleBadge': False,
    }


def p_post_header(sec: Tag):
    return None  # posts/vacancies render their own header


def p_stats_strip(sec: Tag):
    cont = sec.find('div', class_='container')
    left = cont.find('div', recursive=False)
    ps = left.find_all('p')
    stats = []
    for item in cont.select('div.flex.items-center'):
        nums = item.find_all('p')
        value = text(nums[0])
        suffix = text(nums[1]) if len(nums) > 2 else None
        label = text(nums[-1])
        stats.append({'value': value, 'suffix': suffix, 'label': label})
    return {'blockType': 'statsStrip', 'heading': text(ps[0]), 'text': text(ps[1]) if len(ps) > 1 else None, 'stats': stats}


def p_text_media(sec: Tag, wide=False):
    wrap = sec.find('div', recursive=False)
    cols = wrap.find_all('div', recursive=False)
    text_col = next((c for c in cols if 'lg:w-7/12' in c.get('class', []) or 'order-last' in c.get('class', [])), cols[0])
    media_col = next((c for c in cols if c is not text_col), None)
    image_left = 'order-last' in text_col.get('class', [])
    inner = text_col
    if wide:
        d = text_col.find('div')
        if d is not None:
            inner = d
    mtype = 'none'
    image = None
    if media_col is not None:
        hex_img = media_col.select_one('svg image')
        img = media_col.find('img')
        if hex_img is not None:
            mtype, image = 'hexagon', media(hex_img)
        elif img is not None:
            mtype, image = 'image', media(img)
        vid = media_col.find(attrs={'data-src': re.compile('youtu')})
        if vid is not None:
            mtype = 'video'
    return {
        'blockType': 'textMedia',
        'eyebrow': subheading(inner),
        'content_html': rich_html(inner),
        'links': buttons(inner),
        'mediaType': mtype,
        'image': image,
        'imagePosition': 'left' if image_left else 'right',
        'width': 'wide' if wide else 'container',
    }


def p_icon_cards(sec: Tag):
    head = sec.find('div', recursive=False)
    cards = []
    for card in sec.select('div.grid > div'):
        circle = card.find('div', class_='rounded-full')
        stat = None
        icon = icon_name(circle)
        if icon is None and circle is not None:
            stat = text(circle)
        body = card.find('div', class_='ml-6') or card.find_all('div', recursive=False)[-1]
        ps = body.find_all('p')
        cards.append({
            'icon': icon,
            'statText': stat,
            'title': text(ps[0]) if ps else None,
            'text': ' '.join(text(p) for p in ps[1:]) or None,
        })
    h = head.find(['h2', 'h3']) if head else None
    intro = soup(str(head)).div if head else None
    if intro is not None and intro.find(['h2', 'h3']):
        intro.find(['h2', 'h3']).decompose()
    return {'blockType': 'iconCards', 'heading': text(h) or None, 'intro_html': rich_html(intro), 'cards': cards}


def p_feature_grid(sec: Tag):
    cont = sec.find('div', class_='container')
    left = cont.find('div', recursive=False)
    l2 = soup(str(left)).div
    h = l2.find(['h2', 'h3'])
    heading = text(h)
    if h:
        h.decompose()
    items = []
    for it in sec.select('.benefits--item'):
        ps = it.find_all('p', recursive=False)
        items.append({'icon': icon_name(it), 'title': text(ps[0]) if ps else None, 'text': text(ps[1]) if len(ps) > 1 else None})
    return {'blockType': 'featureGrid', 'heading': heading, 'content_html': rich_html(l2), 'links': buttons(left), 'items': items}


def p_faq(sec: Tag):
    cont = sec.find('div', class_='container')
    left = cont.find('div', recursive=False)
    l2 = soup(str(left)).div
    h = l2.find(['h2', 'h3'])
    heading = text(h)
    if h:
        h.decompose()
    items = []
    for it in sec.select('.accordion__item'):
        q = it.find('h3')
        a = it.find('div', class_='toggle-container')
        items.append({'question': text(q), 'answer_html': rich_html(a.find('div') if a and a.find('div') else a)})
    return {'blockType': 'faq', 'eyebrow': subheading(left), 'heading': heading, 'intro_html': rich_html(l2), 'links': buttons(left), 'items': items}


def p_areas(sec: Tag):
    cont = sec.find('div', class_='container')
    head = cont.find('div', recursive=False)
    intro_col = head.find('div', recursive=False)
    i2 = soup(str(intro_col)).div
    h = i2.find(['h2', 'h3'])
    heading = text(h)
    if h:
        h.decompose()
    areas = []
    for card in cont.select('div.grid > div'):
        a = card.find('a')
        name_p = card.find('p', class_='areas-heading')
        rest = [text(p) for p in card.find_all('p') if p is not name_p]
        areas.append({'name': text(name_p), 'text': ' '.join(rest) or None, 'url': local_url(a.get('href')) if a else None})
    map_img = cont.select_one('div.xl\\:w-3\\/12 img')
    return {
        'blockType': 'areas',
        'eyebrow': subheading(intro_col),
        'heading': heading,
        'intro_html': rich_html(i2),
        'links': buttons(head),
        'map': media(map_img),
        'areas': areas,
    }


def p_product_cards(sec: Tag):
    cont = sec.find('div', class_='container')
    head = cont.find('div', class_='text-center') if cont else None
    h2 = soup(str(head)).div if head else None
    heading = None
    if h2 is not None:
        h = h2.find(['h2', 'h3'])
        heading = text(h)
        if h:
            h.decompose()
    cards = []
    for card in sec.select('div.grid > div'):
        a = card.find('a')
        c2 = copy(a or card)
        img = c2.find('img')
        image = media(img)
        if img:
            img.decompose()
        t = c2.find('h3')
        title = text(t)
        if t:
            t.decompose()
        btn = c2.find('button') or c2.find(class_='rollover')
        label = text(btn) if btn else None
        cards.append({'image': image, 'title': title, 'content_html': rich_html(c2), 'buttonLabel': label, 'url': local_url(a.get('href')) if a else None})
    return {'blockType': 'productCards', 'heading': heading, 'intro_html': rich_html(h2), 'cards': cards}


def cta(sec: Tag, style: str, box: Tag | None, img: Tag | None, background: str):
    return {
        'blockType': 'ctaPanel',
        'style': style,
        'background': background,
        'eyebrow': subheading(box),
        'content_html': rich_html(box),
        'links': buttons(box),
        'image': media(img),
    }


def bg_of(el: Tag | None, default='yellow'):
    cls = ' '.join(el.get('class', [])) if el is not None else ''
    if 'bg-primary' in cls:
        return 'red'
    if 'bg-tertiary' in cls:
        return 'dark'
    if 'bg-secondary' in cls:
        return 'yellow'
    return default


def p_large_cta(sec: Tag):
    box = sec.select_one('div.container > div')
    return cta(sec, 'boxOverImage', box, sec.find('img', recursive=False), bg_of(box))


def p_red_box(sec: Tag):
    box = sec.select_one('div.container div.p-6') or sec.select_one('div.container')
    return cta(sec, 'boxOverImage', box, sec.find('img', recursive=False), bg_of(box, 'red'))


def p_overlay(sec: Tag):
    box = sec.select_one('div.relative > div')
    return cta(sec, 'overlay', box, sec.find('img', recursive=False), 'red')


def p_split_red(sec: Tag):
    cont = sec.find('div', class_='container')
    img = cont.find('img')
    box = cont.find('div', class_='bg-primary')
    return cta(sec, 'splitImage', box, img, 'red')


def p_two_col(sec: Tag):
    box = sec.select_one('.two-col-fullwidth__content') or sec.find('div')
    return cta(sec, 'fullWidth', box, sec.find('img'), bg_of(sec))


def p_skewed(sec: Tag):
    box = sec.select_one('div.skewed')
    return cta(sec, 'skewed', box, sec.find('img'), 'dark')


def p_reviews(sec: Tag):
    h = sec.find(['h2', 'h3'])
    reviews = []
    for bq in sec.select('blockquote'):
        name = bq.find('p', class_='text-2xl')
        body = bq.find('p', class_='text-lg')
        t = text(body).strip('"“”').strip()
        reviews.append({'name': text(name), 'content': t, 'rating': 5})
    return {'blockType': 'reviews', 'heading': text(h), 'showTrustLogo': sec.find('img', alt=re.compile('google', re.I)) is not None, '$reviews': reviews}


def p_services(sec: Tag):
    cont = sec.find('div', class_='container')
    h = cont.find(['h2', 'h3'])
    intro = None
    head = cont.find('div', recursive=False)
    cards = []
    for slide in sec.select('.swiper-slide'):
        a = slide.find('a')
        img = slide.find('img')
        ps = [p for p in slide.find_all('p')]
        title = text(ps[0]) if ps else None
        body = ' '.join(text(p) for p in ps[1:]) or None
        lab = slide.find('span', class_='arrow-after')
        cards.append({
            'icon': media(img),
            'title': title,
            'text': body,
            'linkLabel': text(lab) or None,
            'url': local_url(a.get('href')) if a else None,
        })
    # optional intro paragraph under the heading
    for p in cont.find_all('p', recursive=False):
        intro = text(p)
    if intro is None:
        p = head.find('p') if head else None
        intro = text(p) or None
    return {'blockType': 'servicesCarousel', 'heading': text(h), 'intro': intro, 'cards': cards}


def p_product_tabs(sec: Tag):
    cont = sec.find('div', class_='container')
    h = cont.find(['h2', 'h3'])
    labels = [text(li) for li in sec.select('ul.tabs li')]
    tabs = []
    for i, item in enumerate(sec.select('div.tab-item')):
        items = []
        for slide in item.select('.swiper-slide'):
            a = slide.find('a')
            top = slide.find('div', class_='bg-tertiary')
            title = slide.find('p', class_='text-2xl')
            lab = slide.find('span', class_='arrow-after')
            items.append({
                'label': text(top) or None,
                'image': media(slide.find('img')),
                'title': text(title),
                'linkLabel': text(lab) or None,
                'url': local_url(a.get('href')) if a else None,
            })
        tabs.append({'label': labels[i] if i < len(labels) else f'Tab {i + 1}', 'items': items})
    return {'blockType': 'productTabs', 'heading': text(h), 'tabs': tabs}


def p_link_tiles(sec: Tag):
    tiles = []
    for it in sec.select('.masonry-block-item'):
        a = it.find('a')
        imgs = it.find_all('img')
        h = it.find(['h3', 'h2'])
        body = it.find('div', class_='relative')
        b2 = soup(str(body)).div if body else None
        if b2 is not None and b2.find(['h3', 'h2']):
            b2.find(['h3', 'h2']).decompose()
        tiles.append({
            'title': text(h),
            'text': text(b2) if b2 is not None else None,
            'url': local_url(a.get('href')) if a else None,
            'image': media(imgs[0]) if imgs else None,
            'hoverImage': media(imgs[1]) if len(imgs) > 1 else None,
            'colour': 'red' if 'bg-primary' in it.get('class', []) else 'dark',
        })
    return {'blockType': 'linkTiles', 'tiles': tiles}


def p_content_cards(sec: Tag):
    cards = [{'content_html': rich_html(c)} for c in sec.select('.masonry > div')]
    return {'blockType': 'contentCards', 'cards': cards}


def p_usps(sec: Tag):
    left = sec.find('div', recursive=False)
    l2 = soup(str(left)).div
    h = l2.find(['h2', 'h3'])
    heading = text(h)
    if h:
        h.decompose()
    items = []
    for li in sec.select('ul.usps li'):
        items.append({'image': media(li.find('img')), 'label': text(li)})
    return {'blockType': 'usps', 'heading': heading, 'content_html': rich_html(l2), 'links': buttons(left), 'items': items}


def p_image_links(sec: Tag):
    cont = sec.find('div', class_='container')
    h = cont.find('h2', recursive=False)
    items = []
    for box in cont.select('div.box-border'):
        a = box.find('a')
        lab = box.find('span', class_='tertiary-link')
        items.append({
            'image': media(box.find('img')),
            'title': text(box.find('h3')),
            'linkLabel': text(lab) or None,
            'url': local_url(a.get('href')) if a else None,
        })
    return {'blockType': 'imageLinks', 'heading': text(h) or None, 'items': items}


def p_link_cards(sec: Tag):
    cards = []
    for li in sec.select('ul.grid > li'):
        ps = li.find_all('p', recursive=False)
        a = li.find('a')
        cards.append({
            'icon': icon_name(li),
            'title': text(ps[0]) if ps else None,
            'text': text(ps[1]) if len(ps) > 1 else None,
            'linkLabel': text(a) if a else None,
            'url': local_url(a.get('href')) if a else None,
        })
    return {'blockType': 'linkCards', 'cards': cards}


def form_key(el: Tag | None, default='enquiry'):
    if el is None:
        return default
    w = el.select_one('div.gform_wrapper') if el.name != 'div' or 'gform_wrapper' not in el.get('class', []) else el
    fid = (w.get('id') or '').split('_')[-1] if w is not None else ''
    return GF_KEYS.get(fid, default)


def p_form_section(sec: Tag):
    h = sec.find(['h2', 'h3'])
    return {
        'blockType': 'formSection',
        'eyebrow': subheading(sec),
        'heading': text(h) or None,
        'anchor': h.get('id') if h is not None else None,
        'form': {'$form': form_key(sec)},
    }


def p_contact_split(el: Tag):
    box = el.find('div', class_='job-enquiry')
    b2 = soup(str(box)).div
    h = b2.find(['h2', 'h3'])
    heading = text(h)
    for w in b2.select('.gform_wrapper'):
        w.decompose()
    if h:
        h.decompose()
    return {
        'blockType': 'contactSplit',
        'heading': heading,
        'text': text(b2) or None,
        'form': {'$form': form_key(box)},
        'mapEmbedUrl': 'https://maps.google.com/maps?q=J%20Dickinson%20%26%20Sons%2C%20Rivington%20View%20Business%20Park%2C%20Station%20Road%2C%20Blackrod%2C%20Bolton%20BL6%205BN&t=&z=14&ie=UTF8&iwloc=&output=embed',
    }


def p_timeline(sec: Tag):
    cont = sec.find('div', class_='container')
    left = cont.find('div', recursive=False)
    items = []
    for li in sec.select('ul.list-style-none > li'):
        card = li.select_one('div.rounded-lg')
        if card is None:
            continue
        h = card.find(['h3', 'h2', 'p'], class_=re.compile('text-'))
        title_el = card.find(['h3', 'h2'])
        year_el = card.find(class_='bg-secondary')
        img = card.find('img')
        body = soup(str(card)).div
        for x in body.find_all(['h3', 'h2', 'img']):
            x.decompose()
        y = body.find(class_='bg-secondary')
        if y:
            y.decompose()
        items.append({'title': text(title_el or h), 'year': text(year_el) or None, 'text': text(body) or None, 'image': media(img)})
    return {'blockType': 'timeline', 'content_html': rich_html(left), 'links': buttons(left), 'items': items}


def p_video(sec: Tag):
    hs = [h for h in sec.find_all('h2') if text(h)]
    v = sec.find(attrs={'data-src': re.compile('youtu')})
    return {
        'blockType': 'video',
        'heading': text(hs[0]) if hs else None,
        'url': v.get('data-src') if v is not None else None,
        'poster': media(v.find('img')) if v is not None else None,
    }


def p_alternating(sec: Tag):
    rows = []
    for art in sec.find_all('article'):
        divs = art.find_all('div', recursive=False)
        img_col = next((d for d in divs if 'lg:w-1/3' in d.get('class', [])), None)
        txt_col = next((d for d in divs if 'lg:w-2/3' in d.get('class', [])), None)
        inner = txt_col.find('div') if txt_col else None
        logo = inner.find('img') if inner else None
        i2 = soup(str(inner)).div if inner else None
        if i2 is not None and i2.find('img'):
            i2.find('img').decompose()
        rows.append({
            'image': media(img_col.find('img')) if img_col else None,
            'logo': media(logo),
            'content_html': rich_html(i2),
            'imagePosition': 'left' if divs and divs[0] is img_col else 'right',
        })
    return {'blockType': 'alternatingRows', 'rows': rows}


def p_content(sec: Tag):
    inner = sec.find('div', class_='container-sm') or sec
    if inner.find(class_='wsp-container'):
        return {'blockType': 'sitemap'}
    links = inner.select('ul.list-style-none > li > a[href*="/wp-content/uploads/"]')
    if links and len(links) == len(inner.select('ul.list-style-none > li')):
        return {
            'blockType': 'downloads',
            'items': [{'label': text(a), 'file': {'$media': media_url(a.get('href')), 'alt': text(a)}} for a in links],
        }
    return {'blockType': 'content', 'content_html': rich_html(inner), 'links': buttons(inner)}


def p_section_container(sec: Tag):
    if sec.select_one('div.box-border'):
        return p_image_links(sec)
    if sec.select_one('ul.grid > li'):
        return p_link_cards(sec)
    return {'blockType': 'content', 'content_html': rich_html(sec.find('div', class_='container')), 'links': buttons(sec)}


def classify(sec: Tag):
    """Map one theme section onto a parser."""
    cls = sec.get('class', [])
    c = ' '.join(cls)
    first = sec.find(True)
    fc = ' '.join(first.get('class', [])) if first is not None else ''
    if 'hero--home' in cls:
        return p_home_hero
    if 'hero--inner' in cls:
        return p_inner_hero
    if 'booking-section' in cls:
        return p_booking_hero
    if 'footer-form' in cls:
        return None  # global contact section
    if 'stat-blocks' in cls:
        return p_icon_cards
    if 'accordion' in cls:
        return p_faq
    if 'areas-we-cover' in cls:
        return p_areas
    if 'product-list' in cls:
        return p_product_cards
    if 'large-cta' in cls:
        return p_large_cta
    if 'two-col-fullwidth' in cls:
        return p_two_col
    if 'contact-form' in cls:
        return p_form_section
    if 'timeline' in cls:
        return p_timeline
    if 'masonry-block' in cls:
        return p_link_tiles
    if 'masonry-content' in cls:
        return p_content_cards
    if 'container-md' in cls and sec.find(id='lightgalleryvideo'):
        return p_video
    if 'bg-primary' in cls and 'text-white' in cls and sec.select_one('.benefits'):
        return p_feature_grid
    if 'bg-tertiary' in cls and sec.select_one('.reviews'):
        return p_reviews
    if 'overflow-x-hidden' in cls and sec.select_one('.tabs-wrapper'):
        return p_product_tabs
    if 'overflow-x-hidden' in cls and sec.select_one('.services'):
        return p_services
    if 'py-48' in cls:
        return p_red_box
    if 'rounded-xl' in cls and 'after:bg-primary' in c:
        return p_overlay
    if 'lg:after:bg-primary' in c:
        return p_split_red
    if 'lg:min-h-[550px]' in cls:
        return p_skewed
    if 'container' in cls and 'lg:flex' in cls and sec.select_one('ul.usps'):
        return p_usps
    if 'py-[50px]' in c and sec.find('h1'):
        return p_contact_hero
    if sec.find('article', recursive=True) and 'bg-opacity-5' in cls:
        return p_alternating
    if cls == ['section'] or cls == ['section', 'container']:
        if first is not None and 'lg:flex' in fc and 'lg:items-center' in fc:
            return (lambda s: p_text_media(s, wide=False)) if 'container' in fc else (lambda s: p_text_media(s, wide=True))
        if first is not None and 'container-sm' in fc:
            return p_content
        if first is not None and 'container' in fc.split():
            return p_section_container
    if 'py-10' in cls and 'lg:py-20' in cls and sec.find('h1'):
        return p_post_header
    return None


def flatten_sections(container: Tag) -> list[Tag]:
    """Sections in document order. Broken theme markup nests later sections inside
    earlier ones, so nested sections are detached and treated as siblings."""
    out = []
    for sec in container.find_all('section'):
        if sec.find_parent('footer') or sec.find_parent('header') or 'footer-form' in sec.get('class', []):
            continue
        out.append(sec)
    detached = []
    for sec in out:
        copy = soup(str(sec)).section
        for nested in copy.find_all('section'):
            nested.decompose()
        detached.append(copy)
    return detached


def page_layout(html_text: str, path: str) -> list:
    s = soup(html_text)
    collect_icons(s)
    body = s.body
    header = body.find('header')
    blocks = []
    # pre-main stats strip ("Who are we?") on the homepage
    candidates = []
    if header is not None:
        for sib in header.find_next_siblings():
            if sib.name == 'footer':
                break
            candidates.append(sib)
    secs = []
    for el in candidates:
        if el.name == 'section':
            secs.append(el)
        elif el.name == 'div' and 'bg-tertiary' in el.get('class', []) and 'min-h-[185px]' in el.get('class', []):
            secs.append(el)
        elif el.name == 'div' and el.select_one('.job-enquiry'):
            secs.append(el)
        elif el.name == 'main':
            secs.append(el)
    for el in secs:
        if el.name == 'div' and 'min-h-[185px]' in el.get('class', []):
            blocks.append(p_stats_strip(el))
            continue
        if el.name == 'div' and el.select_one('.job-enquiry'):
            blocks.append(p_contact_split(el))
            continue
        group = flatten_sections(el) if el.name == 'main' else [soup(str(el)).section] + [
            n for n in flatten_sections(el)[1:]
        ]
        if el.name == 'main' and 'careers' in path:
            continue
        for sec in group:
            fn = classify(sec)
            if fn is None:
                cls = '.'.join(sec.get('class', []))
                if 'footer-form' not in cls and not sec.find_parent('footer'):
                    t = text(sec)[:60]
                    if t:
                        warn(f'{path}: unhandled section .{cls[:60]} "{t}"')
                continue
            try:
                b = fn(sec)
            except Exception as e:  # keep going; report
                warn(f'{path}: failed to parse .{".".join(sec.get("class", []))[:50]}: {e}')
                continue
            if b:
                blocks.append(tidy(b, path))
    return blocks


# required sub-fields per block array (rows without them are dropped)
REQUIRED = {'areas': ('areas', 'name'), 'faq': ('items', 'question'), 'featureGrid': ('items', 'title'),
            'productCards': ('cards', 'title'), 'servicesCarousel': ('cards', 'title'), 'imageLinks': ('items', 'title'),
            'linkCards': ('cards', 'title'), 'usps': ('items', 'label'), 'timeline': ('items', 'title'),
            'linkTiles': ('tiles', 'title'), 'downloads': ('items', 'label')}


def tidy(b: dict, path: str) -> dict:
    req = REQUIRED.get(b.get('blockType'))
    if req and isinstance(b.get(req[0]), list):
        before = len(b[req[0]])
        b[req[0]] = [r for r in b[req[0]] if r.get(req[1])]
        if len(b[req[0]]) != before:
            warn(f'{path}: dropped {before - len(b[req[0]])} empty {b["blockType"]} row(s)')
    if b.get('blockType') == 'productTabs':
        for t in b.get('tabs', []):
            t['items'] = [i for i in t.get('items', []) if i.get('title')]
    return b


# --------------------------------------------------------------------------- forms

GF_KEYS = {'2': 'quote', '3': 'enquiry', '4': 'enquiry', '5': 'callback', '6': 'trade'}


def parse_forms(pages_html: list[str]):
    """Gravity Forms definitions -> form-builder fields."""
    forms = {}
    for h in pages_html:
        s = soup(h)
        for w in s.select('div.gform_wrapper'):
            fid = w.get('id', '').split('_')[-1]
            key = GF_KEYS.get(fid)
            if not key or key in forms:
                continue
            fields = []
            for g in w.select('.gfield'):
                typ = next((c[13:] for c in g.get('class', []) if c.startswith('gfield--type-')), '')
                if typ in ('hidden', 'submit', 'honeypot', ''):
                    continue
                lab = g.select_one('.gfield_label, legend')
                label = re.sub(r'\s*\*\s*$', '', text(lab)) if lab else ''
                inp = g.select_one('input:not([type=hidden]), textarea, select')
                ph = inp.get('placeholder') if inp is not None else None
                req = 'gfield_contains_required' in g.get('class', [])
                width = 50 if 'gfield--width-half' in g.get('class', []) else (33 if 'gfield--width-third' in g.get('class', []) else 100)
                name = re.sub(r'[^a-z0-9]+', '_', label.lower().replace('your ', '')).strip('_') or typ
                if typ == 'consent':
                    desc = g.select_one('.ginput_container_consent label')
                    fields.append({'blockType': 'checkbox', 'name': 'consent', 'label': text(desc).rstrip('*').strip(), 'required': True})
                elif typ == 'checkbox':
                    opts = [text(l) for l in g.select('.gchoice label')]
                    fields.append({'blockType': 'checkboxes', 'name': name, 'label': label, 'required': req, 'options': [{'label': o, 'value': o} for o in opts]})
                elif typ == 'textarea':
                    fields.append({'blockType': 'textarea', 'name': name, 'label': label, 'required': req, 'placeholder': ph})
                elif typ == 'email':
                    fields.append({'blockType': 'email', 'name': 'email', 'label': label, 'required': req, 'width': width, 'placeholder': ph})
                else:
                    if typ == 'phone':
                        name = 'phone'
                    fields.append({'blockType': 'text', 'name': name, 'label': label, 'required': req, 'width': width, 'placeholder': ph, 'hideLabel': 'hidden_label' in g.get('class', [])})
            btn = w.select_one('[type=submit]')
            forms[key] = {'fields': fields, 'submitButtonLabel': btn.get('value') if btn is not None else 'Submit'}
    return forms


# --------------------------------------------------------------------------- header / footer / settings

def menu_tree(ul: Tag) -> list:
    out = []
    for li in ul.find_all('li', recursive=False):
        a = li.find('a', recursive=False)
        href = a.get('href') if a else None
        item = {'label': clean_text(a.get_text(' ', strip=True)), 'url': None if not href or href == '#' else local_url(href)}
        if 'mega-menu' in li.get('class', []):
            item['mega'] = True
        sub = li.find('ul', recursive=False)
        if sub:
            item['children'] = menu_tree(sub)
        out.append(item)
    return out


def parse_globals(home_html: str, about_html: str):
    s = soup(home_html)
    collect_icons(s)
    hdr = s.find('header')
    strip = hdr.select_one('section.cta-banner')
    strip_a = strip.find('a') if strip else None
    logo = hdr.select_one('img.logo')
    hours = hdr.find('p', string=re.compile('Office Hours'))
    hours_val = hours.find_next_sibling('p') if hours else None
    call = hdr.find('p', string=re.compile('Call us on'))
    call_val = call.find_next_sibling('p') if call else None
    book = hdr.select_one('a.button--primary')
    login = hdr.find('a', attrs={'aria-label': 'Customer login'})
    trust = hdr.select_one('img[alt="google reviews"]')
    side = s.select_one('div.side-link a')
    banner = s.select_one('#footer-banner a')
    fly = s.select_one('div.flyout-menu')
    nav = menu_tree(hdr.select_one('#menu-primary-menu'))

    header = {
        'topBar': {
            'enabled': strip is not None,
            'text': clean_text(text(strip)).replace('⚠️', '').strip(),
            'url': local_url(strip_a.get('href')) if strip_a else None,
        },
        'trustText': text(hdr.find('p', string=re.compile('Highly rated'))) or 'Highly rated by our clients',
        'trustLogo': media(trust),
        'hoursLabel': text(hours) or 'Office Hours:',
        'hours': text(hours_val),
        'callLabel': text(call) or 'Call us on',
        'bookButton': {'type': 'custom', 'url': local_url(book.get('href')), 'label': text(book)} if book else None,
        'loginUrl': login.get('href') if login else None,
        'navItems': nav,
    }

    # footer
    a = soup(about_html)
    collect_icons(a)
    f = a.find('footer')
    cols = f.select('ul.accordiontwo > li')
    find_us = cols[0]
    addr_p = find_us.select_one('div.mt-5 p')
    map_a = addr_p.find('a') if addr_p else None
    if map_a:
        map_a.extract()
    address = '\n'.join(x.strip() for x in addr_p.get_text('\n').split('\n') if x.strip()) if addr_p else ''
    menus = []
    for col in cols[1:]:
        title = col.find('p')
        ul = col.find('ul', class_='panel')
        if not title or not ul:
            continue
        menus.append({
            'title': text(title),
            'links': [{'label': text(x), 'url': local_url(x.get('href'))} for x in ul.find_all('a')],
        })
    doc_link = f.select_one('a.footer-documents-link--desktop')
    near = []
    for i, tl in enumerate(f.select('.top-level-link')):
        box = f.select_one(f'#category{i}')
        near.append({
            'title': text(tl.find('span')),
            'links': [{'label': text(x), 'url': local_url(x.get('href'))} for x in (box.find_all('a') if box else [])],
        })
    logos = [media(i) for i in f.select('ul.flex.items-center.flex-wrap img')]
    copyright_el = f.find(string=re.compile('©'))
    credit = f.find('a', attrs={'aria-label': re.compile('Own Your Space')})

    contact = a.select_one('section.footer-form')
    c_left = contact.find('div', class_='xl:w-5/12')
    c2 = soup(str(c_left)).div
    h = c2.find('h2')
    for ul in c2.find_all('ul'):
        ul.decompose()
    c_heading = text(h)
    h.decompose()
    socials = []
    for s_a in contact.select('ul.social-icons a'):
        href = s_a.get('href', '')
        platform = 'facebook' if 'facebook' in href else 'x' if ('twitter' in href or 'x.com' in href) else 'linkedin' if 'linkedin' in href else 'instagram' if 'instagram' in href else 'youtube'
        socials.append({'platform': platform, 'url': href})
    phone_a = contact.find('a', href=re.compile('^tel:'))
    email_a = contact.find('a', href=re.compile('^mailto:'))
    c_btn = contact.find('a', class_='rollover')

    footer = {
        'findUsTitle': text(find_us.find('p')),
        'address': address,
        'mapLabel': text(map_a) if map_a else 'View on a map',
        'mapUrl': map_a.get('href') if map_a else None,
        'paymentText': text(find_us.find('p', class_='text-sm')),
        'menus': menus,
        'documentsLink': {'label': text(doc_link), 'url': local_url(doc_link.get('href'))} if doc_link else None,
        'nearMe': near,
        'accreditations': [x for x in logos if x],
        'copyright': clean_text(str(copyright_el)).replace('© 2026', '©').strip() if copyright_el else '© J Dickinson & Sons',
        'creditText': 'Website by',
        'creditLabel': 'Own Your Space',
        'creditUrl': credit.get('href') if credit else 'https://www.ownyourspace.com/',
        'contactSection': {
            'heading': c_heading,
            'text_html': rich_html(c2),
            'button': {'type': 'custom', 'url': local_url(c_btn.get('href')), 'label': text(c_btn)} if c_btn else None,
            'form': {'$form': 'enquiry'},
        },
    }

    # flyout ("chat" button) panel
    fly_links = []
    for li in fly.select('li.link a') if fly else []:
        fly_links.append({'label': text(li), 'url': local_url(li.get('href')), 'icon': media(li.find('img'))})
    fly_contacts = fly.select('.contacts p.text-secondary') if fly else []
    flyout = {
        'enabled': fly is not None,
        'heading': text(fly.find('h3')) if fly else None,
        'links': fly_links,
        'formHeading': text(fly.select_one('.flyout-menu--form h3, .flyout-menu--form p')) if fly else None,
        'emailLabel': text(fly_contacts[0]) if len(fly_contacts) > 0 else 'Send us an email',
        'phoneLabel': text(fly_contacts[1]) if len(fly_contacts) > 1 else 'Give us a call',
        'form': {'$form': 'enquiry'},
    }
    fh = fly.select_one('.flyout-menu--form') if fly else None
    if fh is not None:
        intro = fh.find(['h3', 'h2', 'p'])
        flyout['formHeading'] = text(intro)

    settings = {
        'siteName': 'J Dickinson & Sons',
        'phone': text(phone_a) if phone_a else '01204 696446',
        'email': email_a.get('href')[7:] if email_a else 'sales@jdickinson.co.uk',
        'address': address,
        'mapUrl': map_a.get('href') if map_a else None,
        'logo': media(logo),
        'socials': socials,
        'sideLink': {'enabled': side is not None, 'label': text(side), 'url': local_url(side.get('href')) if side else None},
        'footerBanner': {'enabled': banner is not None, 'text': text(banner), 'url': local_url(banner.get('href')) if banner else None},
        'flyout': flyout,
    }
    return header, footer, settings


# --------------------------------------------------------------------------- meta

def yoast_meta(item: dict):
    y = item.get('yoast_head_json') or {}
    img = (y.get('og_image') or [{}])[0].get('url') if y.get('og_image') else None
    robots = y.get('robots') or {}
    return {
        'title': clean_text(y.get('title') or ''),
        'description': clean_text(y.get('description') or y.get('og_description') or ''),
        'image': {'$media': media_url(img), 'alt': ''} if img else None,
        'noIndex': robots.get('index') == 'noindex',
    }


# --------------------------------------------------------------------------- main

SKIP_PAGES = {'/blog', '/cart', '/shop', '/my-account', '/checkout', '/order-failed', '/thanks-for-your-order'}


def path_of(link: str) -> str:
    p = urlparse(link).path
    return '/' if p in ('', '/') else p.rstrip('/')


def main():
    pages = api('wp/v2/pages?_fields=id,slug,link,parent,title,content,yoast_head_json,menu_order,template,date,modified')
    posts = api('wp/v2/posts?_fields=id,slug,link,title,content,excerpt,date,categories,featured_media,yoast_head_json')
    cats = {c['id']: c for c in api('wp/v2/categories?_fields=id,name,slug')}
    print(f'pages {len(pages)}, posts {len(posts)}')

    by_id = {p['id']: p for p in pages}
    out_pages = []
    htmls = []
    for p in sorted(pages, key=lambda x: path_of(x['link']).count('/')):
        path = path_of(p['link'])
        if path in SKIP_PAGES:
            continue
        h = fetch(p['link'])
        htmls.append(h)
        layout = page_layout(h, path)
        if not layout and clean_text(re.sub('<[^>]+>', ' ', p['content']['rendered'])):
            layout = [{'blockType': 'content', 'content_html': p['content']['rendered']}]
        parent = by_id.get(p['parent'])
        out_pages.append({
            'wpId': p['id'],
            'title': clean_text(p['title']['rendered']),
            'slug': 'home' if path == '/' else p['slug'],
            'path': path,
            'parentPath': path_of(parent['link']) if parent else None,
            'layout': layout,
            # the contact page has its own form, so the theme hid the global one there
            'hideContactSection': 'footer-form bg-tertiary' not in h or any(b['blockType'] == 'contactSplit' for b in layout),
            'meta': yoast_meta(p),
        })
        print('page', path, len(layout))

    # Careers (custom post type, not in the REST API): index + job pages from the sitemap
    careers_html = fetch(f'{SITE}/careers/')
    vacancies = []
    job_urls = re.findall(r'<loc>([^<]+/careers/[^<]+/)</loc>', fetch(f'{SITE}/careers-sitemap.xml'))
    for url in job_urls:
        h = fetch(url)
        s = soup(h)
        collect_icons(s)
        main_el = s.find('main')
        title = text(s.find('h1'))
        body = soup(str(main_el.find('div', class_='container-sm'))).div if main_el else None
        if body is not None:
            first_h2 = body.find('h2')
            if first_h2 and text(first_h2) == title:
                first_h2.decompose()
        date_el = s.select_one('section p.flex span')
        try:
            published = datetime.strptime(text(date_el), '%d %B %Y').strftime('%Y-%m-%dT09:00:00.000Z')
        except ValueError:
            published = None
        desc = s.find('meta', attrs={'name': 'description'})
        vacancies.append({
            'title': title,
            'slug': urlparse(url).path.rstrip('/').split('/')[-1],
            'summary': None,
            'publishedAt': published,
            'content_html': rich_html(body),
            'meta': {'title': text(s.find('title')), 'description': desc.get('content') if desc else ''},
        })
    cs = soup(careers_html)
    for art in cs.select('main article'):
        a = art.find('a')
        slug = urlparse(a.get('href')).path.rstrip('/').split('/')[-1]
        summ = text(art.find_all('p')[-1]) if art.find_all('p') else None
        for v in vacancies:
            if v['slug'] == slug:
                v['summary'] = re.sub(r'\s*\[…\]$', '…', summ or '')
    careers_title = cs.find('title')
    out_pages.append({
        'title': 'Careers',
        'slug': 'careers',
        'path': '/careers',
        'parentPath': None,
        'layout': [
            {
                'blockType': 'pageHero', 'style': 'split', 'showBreadcrumbs': True, 'heading': 'Careers',
                'content_html': '<p>We are proud to be a family-owned business who provide a professional and accessible service to our customers. If you want to be part of our friendly team, check out our current vacancies.</p>',
                'usps': [], 'links': [], 'image': {'$media': f'{SITE}/wp-content/uploads/2023/01/JD_team.jpg', 'alt': 'J Dickinson team'},
                'strip': 'none', 'showGoogleBadge': True,
            },
            {'blockType': 'vacancyList', 'buttonLabel': 'Apply now', 'emptyText': 'There are no vacancies at the moment. Please check back soon.'},
        ],
        'hideContactSection': False,
        'meta': {'title': text(careers_title) or 'Careers | J Dickinson & Sons', 'description': 'Current vacancies at J Dickinson & Sons, the family-run waste management company in Bolton.'},
    })

    # /checkout was the WooCommerce checkout; it becomes a booking request page
    out_pages.append({
        'title': 'Book A Skip',
        'slug': 'checkout',
        'path': '/checkout',
        'parentPath': None,
        'layout': [
            {
                'blockType': 'bookingRequest',
                'heading': 'Book your skip',
                'intro': 'Choose your skip and tell us where and when you need it. We will call you to confirm the price for your postcode and take payment.',
                'form': {'$form': 'booking'},
            },
        ],
        'hideContactSection': True,
        'meta': {'title': 'Book A Skip | J Dickinson & Sons', 'description': 'Book a skip online with J Dickinson & Sons. Next-day delivery across Bolton and Greater Manchester.', 'noIndex': True},
    })

    out_posts = []
    for p in posts:
        out_posts.append({
            'title': clean_text(p['title']['rendered']),
            'slug': p['slug'],
            'publishedAt': p['date'],
            'excerpt': clean_text(re.sub('<[^>]+>', ' ', p['excerpt']['rendered'])).replace(' [&hellip;]', '…').replace('[…]', '…'),
            'content_html': p['content']['rendered'],
            'categories': [{'title': clean_text(cats[c]['name']), 'slug': cats[c]['slug']} for c in p['categories'] if c in cats],
            'meta': yoast_meta(p),
        })

    # WooCommerce booking products (skips, permits, extras) via the public Store API
    products = []
    for pr in json.loads(fetch(f'{SITE}/wp-json/wc/store/v1/products?per_page=100')):
        cat = (pr.get('categories') or [{}])[0].get('name', '')
        kind = 'permit' if cat == 'Permits' else 'extra' if cat == 'Optional' else 'skip'
        products.append({
            'title': clean_text(pr['name']),
            'slug': pr['slug'],
            'kind': kind,
            'wasteType': cat if kind == 'skip' else None,
            'price': int(pr['prices']['price']) / (10 ** pr['prices']['currency_minor_unit']),
            'image': {'$media': media_url(pr['images'][0]['src']), 'alt': clean_text(pr['name'])} if pr.get('images') else None,
        })

    home = fetch(f'{SITE}/')
    about = fetch(f'{SITE}/about/')
    header, footer, settings = parse_globals(home, about)
    forms = parse_forms([home, about] + htmls)

    # reviews: dedupe across pages, reference by key
    reviews = {}
    for pg in out_pages:
        for b in pg['layout']:
            if b.get('blockType') == 'reviews':
                keys = []
                for r in b.pop('$reviews', []):
                    k = hashlib.sha1((r['name'] + r['content']).encode()).hexdigest()[:10]
                    reviews.setdefault(k, {**r, 'key': k})
                    keys.append(k)
                b['$reviews'] = keys

    # Redirects: old WordPress URLs that have no page of their own here
    redirects = [
        ['/cart', '/checkout'],
        ['/shop', '/booking'],
        ['/my-account', 'https://jdickinsons.myyard.co.uk/'],
        ['/order-failed', '/checkout'],
        ['/thanks-for-your-order', '/skip-hire-thank-you'],
        ['/careers/feed', '/careers'],
        ['/feed', '/blog'],
        ['/category/news', '/blog'],
        ['/category/uncategorised', '/blog'],
        ['/category/uncategorized', '/blog'],
    ]
    for pr in products:
        redirects.append([f'/product/{pr["slug"]}', '/checkout'])
    for c in cats.values():
        redirects.append([f'/category/{c["slug"]}', f'/blog?category={c["slug"]}'])
    for p in posts:
        redirects.append([f'/?p={p["id"]}', f'/blog/{p["slug"]}'])
    for pg in out_pages:
        if pg.get('wpId'):
            redirects.append([f'/?page_id={pg["wpId"]}', pg['path']])
    # Mirrors of the WordPress Redirection plugin where we can discover them cheaply
    seen = set()
    redirects = [r for r in redirects if not (r[0] in seen or seen.add(r[0]))]

    data = {
        'pages': out_pages,
        'posts': out_posts,
        'vacancies': vacancies,
        'products': products,
        'reviews': list(reviews.values()),
        'forms': forms,
        'header': header,
        'footer': footer,
        'settings': settings,
        'redirects': redirects,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
    with open(ICONS_OUT, 'w', encoding='utf-8') as f:
        json.dump(dict(sorted(ICONS.items())), f, ensure_ascii=False, indent=1)
    print(f'wrote {OUT}: {len(out_pages)} pages, {len(out_posts)} posts, {len(vacancies)} vacancies, '
          f'{len(products)} products, {len(reviews)} reviews, {len(forms)} forms, {len(redirects)} redirects, {len(ICONS)} icons')
    if warnings:
        print(f'{len(warnings)} warnings')


if __name__ == '__main__':
    main()
