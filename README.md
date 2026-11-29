# J Dickinson & Sons — Next.js + Payload CMS

A rebuild of [jdickinson.co.uk](https://www.jdickinson.co.uk) (formerly WordPress with the custom `jdickinson` theme, Gravity Forms and WooCommerce) on **Next.js 16** with **Payload CMS 3** as the headless CMS. Payload runs inside the same Next.js app: the admin is at `/admin`, the REST API at `/api` and GraphQL at `/api/graphql`.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, React 19) |
| CMS | Payload 3 (admin, REST and GraphQL, Lexical rich text, drafts, live preview) |
| Database | Postgres (`@payloadcms/db-postgres`) |
| Media | Local disk in dev; Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set |
| Styling | Tailwind CSS v4 with the original theme's colours (red `#b72026`, yellow `#ffce0f`, charcoal `#23282d`), IBM Plex Sans and components |
| Plugins | nested-docs (page hierarchy and URLs), SEO, form builder, redirects |

## Getting started

```bash
cp .env.example .env          # set DATABASE_URI and PAYLOAD_SECRET
npm install
npm run dev                   # http://localhost:3103 — admin at /admin
```

The first visit to `/admin` asks you to create an admin user.

### Importing the content from the live WordPress site

The scraped content is committed to `scripts/import/data/content.json`. To load it into an empty database:

```bash
npm run import:seed
```

The seed downloads every image and PDF into the Media collection and converts the HTML to Lexical rich text. It then creates the forms, reviews, booking products, pages, posts, vacancies, header, footer, settings and redirects. You can run it again safely: existing documents are updated, not duplicated. `SEED_ONLY=globals,redirects npm run import:seed` runs only some steps.

To re-scrape the live site first (needs Python 3 with `beautifulsoup4` and `lxml`):

```bash
npm run import:scrape         # add -- --refresh to ignore the .wp-cache download cache
```

The theme keeps its page sections in ACF flexible content, which the WordPress REST API does not expose, so `scrape.py` reads the rendered HTML and maps each theme section onto a layout block. Posts, page SEO (Yoast), products (WooCommerce Store API) and menus come from the REST API and the rendered header/footer. The scraper also writes `src/lib/icons.json`, the Font Awesome / Ionicons set the theme inlined, which editors pick icons from.

## Content model

**Collections**

- **Pages**: nested via `parent`, so URLs match the old site (for example `/skip-hire/commercial-skips/14-cubic-yard-skip-hire`). Each page is built from layout blocks. A sidebar checkbox hides the "Got a question?" contact section.
- **Posts** (`/blog/[slug]`), **Categories**
- **Vacancies** (`/careers/[slug]`, listed on `/careers`)
- **Reviews**: customer reviews for the reviews carousel
- **Products**: skips (per waste type), council permits and extra items with prices, used by the online booking request
- **Media**, **Users**
- **Forms** and **Form submissions** (form builder), **Redirects**

**Globals**

- **Header**: yellow announcement bar, Google trust logo, office hours, header button, customer login link, menu (4 levels; "mega menu" items open the full-width panel, others a red drop-down)
- **Footer**: "Got a question?" contact section (text, button, form), address and payment icons, link columns, "Near me" link groups, accreditation logos, credit
- **Site settings**: company details and socials, default SEO, callback/enquiry forms, postcode booking form wording and waste types, side tab, bottom banner, chat-button panel, blog/search/404 wording

**Layout blocks.** Each one matches a section type of the old theme:

| Block | Used for |
|---|---|
| Home hero (slider) | Red-tinted image hero with highlighted heading, ticks and the postcode/waste-type form (also the `/booking` hero) |
| Page hero | Dark hero with slanted image or full background image, breadcrumbs, ticks, buttons, optional "Request a callback" or postcode booking strip |
| Stats strip | "Who are we?" figures under the home hero |
| Text & image | Text with a hexagon image, plain image, video or no media |
| Icon / stat cards | "How it works" steps and environmental stats |
| Why choose us (red) | Red feature grid with icons |
| FAQ accordion, Areas we cover, Product cards, Services carousel, Tabbed carousel | |
| Image panel / CTA | Coloured box over an image, red overlay, image + colour panel, full-width slanted image, skewed caption |
| Reviews carousel, Link tiles, Text cards, Text & icon grid, Image links, Link cards | |
| Form, Map & contact form, Text & timeline, Video, Alternating image rows | |
| Rich text, Document downloads, Sitemap (automatic), Vacancy list, Skip booking request | |

## Routes

- `/` and `/[...slug]`: pages by full path. These also serve vacancies (`/careers/[slug]`) and fall back to the Redirects collection.
- `/blog`, `/blog/[slug]`, `/blog?category=…`
- `/booking`: the "Book a skip in 30 seconds" page. The postcode form sends visitors to `/checkout`, a normal CMS page built from the "Skip booking request" block (skip, permit, extras, details). Requests are saved as form submissions.
- `/search`, `/sitemap.xml`, `/robots.txt`
- `/?p=…` and `/?page_id=…` (old WordPress links) are resolved by `src/proxy.ts` through the Redirects collection. Old URLs with a trailing slash redirect to the slash-less path.
- `/next/preview?path=…`: draft preview for logged-in editors. The "Preview" button in the admin uses it.

Pages are statically generated and revalidated hourly. Saving in the CMS revalidates the affected paths straight away.

## Editing content

All visible text, images, links and forms are editable in `/admin`. There are no hardcoded copy strings in the components.

| To change… | Go to |
|---|---|
| A page's sections (add, remove or reorder blocks) | **Pages** → page → *Layout* |
| Menus, announcement bar, office hours, header button | **Header** |
| "Got a question?" section, footer columns, near-me links, badges | **Footer** |
| Phone, email, socials, side tab, bottom banner, chat panel, postcode form wording | **Site settings** |
| Skip, permit and extra prices for online booking | **Products** |
| Customer reviews | **Reviews** |
| Job adverts | **Vacancies** |
| Form fields and where they send people afterwards | **Forms**. Submissions are in **Form submissions**. |
| Old URLs to redirect | **Redirects** |

- **Live preview:** pages, posts and vacancies autosave drafts while you type. The live preview pane updates on each save, and *Publish changes* makes the edits live.
- **Readable names in the admin:** layout blocks are named after their heading, and list rows (menu items, cards, FAQs…) show their title.
- Forms redirect to the old thank-you pages (for example `/got-a-question-thank-you`), which stay editable as pages.

## Deploying (Vercel)

The repo includes `vercel.json` (region `lhr1`), which builds with `scripts/vercel-build.sh`. That script runs migrations, imports content when `SEED_ON_BUILD=1`, then runs `next build`.

1. Connect a **Neon Postgres** database to the project: Vercel → *Storage* → *Create Database* → Neon, in the London region. The app reads `POSTGRES_URL` / `DATABASE_URL` automatically.
2. Connect a **Vercel Blob** store. Media uploads go there via `BLOB_READ_WRITE_TOKEN`.
3. Set `PAYLOAD_SECRET`. `NEXT_PUBLIC_SERVER_URL` is optional: it defaults to the Vercel production or branch URL, so set it when you add a custom domain.
4. For the first deploy only, set `SEED_ON_BUILD=1`, plus `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` to create the first admin. The build then imports all content and media (about 10 minutes). Remove `SEED_ON_BUILD` afterwards.

Schema changes: edit the config, run `npx payload migrate:create <name>` against a database that is up to date, and commit the files in `src/migrations`.

## Not carried over

- **WooCommerce checkout and card payments.** Online booking now records a booking request with the chosen skip, permit, extras and an estimated total; the office confirms the price for the postcode and takes payment by phone. The old postcode coverage check (`get_postcode_price`) is not replicated, so out-of-area postcodes are handled by the office.
- **Form notification emails and the Own Your Space CRM hand-off** (`oys-crm`, Gravity Forms hidden source fields). Add an email adapter (for example `@payloadcms/email-nodemailer` or Resend) in `payload.config.ts`, then set up emails on each form in the admin.
- **Customer account / "My account"**: the header user icon links to the existing MyYard customer portal.
- **MailPoet newsletters, cookie consent banner, analytics/Facebook pixel tags** and the count-up/parallax animations.
- **Accreditation logos** are white artwork that was invisible on the old white footer; here they sit on a charcoal strip.
