import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_home_hero_slides_usps_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum_pages_blocks_home_hero_size" AS ENUM('large', 'compact');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_usps_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_style" AS ENUM('split', 'background');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_strip" AS ENUM('none', 'callback', 'booking');
  CREATE TYPE "public"."enum_pages_blocks_text_media_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_text_media_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_text_media_media_type" AS ENUM('hexagon', 'image', 'video', 'none');
  CREATE TYPE "public"."enum_pages_blocks_text_media_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_pages_blocks_text_media_width" AS ENUM('container', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_icon_cards_cards_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_feature_grid_items_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum_pages_blocks_faq_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_faq_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_areas_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_areas_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_cta_panel_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_panel_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_cta_panel_style" AS ENUM('boxOverImage', 'overlay', 'splitImage', 'fullWidth', 'skewed');
  CREATE TYPE "public"."enum_pages_blocks_cta_panel_background" AS ENUM('yellow', 'red', 'dark');
  CREATE TYPE "public"."enum_pages_blocks_link_tiles_tiles_colour" AS ENUM('dark', 'red');
  CREATE TYPE "public"."enum_pages_blocks_usps_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_usps_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_link_cards_cards_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum_pages_blocks_timeline_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_timeline_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_blocks_alternating_rows_rows_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_content_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_content_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_home_hero_slides_usps_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum__pages_v_blocks_home_hero_size" AS ENUM('large', 'compact');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_usps_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_style" AS ENUM('split', 'background');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_strip" AS ENUM('none', 'callback', 'booking');
  CREATE TYPE "public"."enum__pages_v_blocks_text_media_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_text_media_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_text_media_media_type" AS ENUM('hexagon', 'image', 'video', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_text_media_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_text_media_width" AS ENUM('container', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_icon_cards_cards_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_grid_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_grid_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_grid_items_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_areas_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_areas_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_panel_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_panel_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_panel_style" AS ENUM('boxOverImage', 'overlay', 'splitImage', 'fullWidth', 'skewed');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_panel_background" AS ENUM('yellow', 'red', 'dark');
  CREATE TYPE "public"."enum__pages_v_blocks_link_tiles_tiles_colour" AS ENUM('dark', 'red');
  CREATE TYPE "public"."enum__pages_v_blocks_usps_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_usps_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_link_cards_cards_icon" AS ENUM('address-book', 'award', 'building', 'business-time', 'calendar-alt', 'calendar-check', 'calendar-day', 'cc-mastercard', 'cc-visa', 'certificate', 'chart-area', 'check', 'check-circle', 'check-square', 'city', 'clipboard-check', 'clipboard-list', 'clock', 'diaspora', 'envira', 'facebook', 'globe-africa', 'globe-americas', 'globe-asia', 'globe-europe', 'hands-helping', 'headphones', 'home', 'hotel', 'ion-ios-build', 'ion-ios-business', 'ion-ios-clock', 'ion-ios-construct', 'ion-ios-contacts', 'ion-ios-contract', 'ion-ios-document', 'ion-ios-flower', 'ion-ios-football', 'ion-ios-hand', 'ion-ios-mail', 'ion-ios-paper', 'ion-ios-pricetag', 'ion-ios-pricetags', 'ion-ios-star', 'ion-logo-twitter', 'ion-md-alert', 'ion-md-call', 'linkedin', 'luggage-cart', 'map-pin', 'money-bill-wave-alt', 'money-check', 'mouse', 'people-carry', 'phone', 'phone-alt', 'question-circle', 'quote-left', 'recycle', 'shield-alt', 'stopwatch', 'tools', 'tree', 'truck', 'truck-loading', 'truck-moving', 'user-friends');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_timeline_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_alternating_rows_rows_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_content_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_content_links_link_appearance" AS ENUM('yellow', 'red', 'white');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_vacancies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__vacancies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_products_kind" AS ENUM('skip', 'permit', 'extra');
  CREATE TYPE "public"."enum_products_waste_type" AS ENUM('General Waste', 'Green Waste', 'Inert Waste');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_header_book_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_contact_section_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_settings_socials_platform" AS ENUM('facebook', 'x', 'linkedin', 'instagram', 'youtube', 'tiktok');
  CREATE TABLE "pages_blocks_home_hero_slides_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_home_hero_slides_usps_icon",
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_home_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"highlight" varchar,
  	"text" varchar,
  	"show_booking_form" boolean DEFAULT true
  );
  
  CREATE TABLE "pages_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_google_badge" boolean DEFAULT true,
  	"size" "enum_pages_blocks_home_hero_size" DEFAULT 'large',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_hero_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_page_hero_usps_icon",
  	"text" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_page_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_page_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_page_hero_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_page_hero_style" DEFAULT 'split',
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_google_badge" boolean DEFAULT true,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"strip" "enum_pages_blocks_page_hero_strip" DEFAULT 'none',
  	"strip_heading" varchar,
  	"strip_form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_strip_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"suffix" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_media_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_text_media_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_text_media_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_text_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"content" jsonb,
  	"media_type" "enum_pages_blocks_text_media_media_type" DEFAULT 'hexagon',
  	"image_position" "enum_pages_blocks_text_media_image_position" DEFAULT 'right',
  	"width" "enum_pages_blocks_text_media_width" DEFAULT 'container',
  	"image_id" integer,
  	"video_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_icon_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_icon_cards_cards_icon",
  	"stat_text" varchar,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_grid_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_feature_grid_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_feature_grid_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_feature_grid_items_icon",
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_faq_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_faq_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_areas_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_areas_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_areas_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_areas_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" jsonb,
  	"map_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"button_label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_product_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_panel_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_cta_panel_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_cta_panel_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_cta_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_cta_panel_style" DEFAULT 'boxOverImage',
  	"background" "enum_pages_blocks_cta_panel_background" DEFAULT 'yellow',
  	"eyebrow" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_trust_logo" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_services_carousel_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'Find out more',
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_services_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_product_tabs_tabs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"image_id" integer,
  	"title" varchar,
  	"link_label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_product_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_product_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"colour" "enum_pages_blocks_link_tiles_tiles_colour" DEFAULT 'dark',
  	"text" varchar,
  	"image_id" integer,
  	"hover_image_id" integer
  );
  
  CREATE TABLE "pages_blocks_link_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_content_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb
  );
  
  CREATE TABLE "pages_blocks_content_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_usps_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_usps_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_usps_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_usps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"label" varchar
  );
  
  CREATE TABLE "pages_blocks_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"link_label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_pages_blocks_link_cards_cards_icon",
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"anchor" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"map_embed_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_timeline_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_timeline_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_timeline_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"year" varchar,
  	"text" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"url" varchar,
  	"poster_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_alternating_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"logo_id" integer,
  	"image_position" "enum_pages_blocks_alternating_rows_rows_image_position" DEFAULT 'left',
  	"content" jsonb
  );
  
  CREATE TABLE "pages_blocks_alternating_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_content_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_content_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_content_links_link_appearance" DEFAULT 'yellow'
  );
  
  CREATE TABLE "pages_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_downloads_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"file_id" integer
  );
  
  CREATE TABLE "pages_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sitemap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pages_heading" varchar DEFAULT 'Pages',
  	"posts_heading" varchar DEFAULT 'Posts',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_vacancy_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"button_label" varchar DEFAULT 'Apply now',
  	"empty_text" varchar DEFAULT 'There are no vacancies at the moment.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_booking_request" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"form_id" integer,
  	"labels_postcode" varchar DEFAULT 'Delivery postcode',
  	"labels_waste_type" varchar DEFAULT 'Waste type',
  	"labels_skip" varchar DEFAULT 'Choose your skip',
  	"labels_permit" varchar DEFAULT 'Will the skip go on the road? Add a council permit',
  	"labels_extras" varchar DEFAULT 'Anything extra to collect?',
  	"labels_details" varchar DEFAULT 'Your details',
  	"labels_price_note" varchar DEFAULT 'Prices include VAT, delivery and collection. We confirm the final price by phone.',
  	"labels_no_permit" varchar DEFAULT 'No permit needed (private land)',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"hide_contact_section" boolean DEFAULT false,
  	"path" varchar,
  	"parent_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero_slides_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_home_hero_slides_usps_icon",
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"highlight" varchar,
  	"text" varchar,
  	"show_booking_form" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_google_badge" boolean DEFAULT true,
  	"size" "enum__pages_v_blocks_home_hero_size" DEFAULT 'large',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_page_hero_usps_icon",
  	"text" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_page_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_page_hero_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_page_hero_style" DEFAULT 'split',
  	"show_breadcrumbs" boolean DEFAULT true,
  	"show_google_badge" boolean DEFAULT true,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"strip" "enum__pages_v_blocks_page_hero_strip" DEFAULT 'none',
  	"strip_heading" varchar,
  	"strip_form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_strip_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"suffix" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_media_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_text_media_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_text_media_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"content" jsonb,
  	"media_type" "enum__pages_v_blocks_text_media_media_type" DEFAULT 'hexagon',
  	"image_position" "enum__pages_v_blocks_text_media_image_position" DEFAULT 'right',
  	"width" "enum__pages_v_blocks_text_media_width" DEFAULT 'container',
  	"image_id" integer,
  	"video_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_icon_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_icon_cards_cards_icon",
  	"stat_text" varchar,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_grid_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_feature_grid_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_feature_grid_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_feature_grid_items_icon",
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_faq_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_faq_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_areas_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_areas_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_areas_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_areas_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"intro" jsonb,
  	"map_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"button_label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_panel_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_cta_panel_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_cta_panel_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_panel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_cta_panel_style" DEFAULT 'boxOverImage',
  	"background" "enum__pages_v_blocks_cta_panel_background" DEFAULT 'yellow',
  	"eyebrow" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"show_trust_logo" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services_carousel_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar DEFAULT 'Find out more',
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_services_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_tabs_tabs_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"image_id" integer,
  	"title" varchar,
  	"link_label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_tabs_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_product_tabs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"colour" "enum__pages_v_blocks_link_tiles_tiles_colour" DEFAULT 'dark',
  	"text" varchar,
  	"image_id" integer,
  	"hover_image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_usps_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_usps_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_usps_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_usps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_links_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"title" varchar,
  	"link_label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__pages_v_blocks_link_cards_cards_icon",
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"anchor" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"form_id" integer,
  	"map_embed_url" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_timeline_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_timeline_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"year" varchar,
  	"text" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_timeline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_video" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"url" varchar,
  	"poster_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_alternating_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"logo_id" integer,
  	"image_position" "enum__pages_v_blocks_alternating_rows_rows_image_position" DEFAULT 'left',
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_alternating_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_content_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_content_links_link_appearance" DEFAULT 'yellow',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_downloads_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"file_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_downloads" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sitemap" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"pages_heading" varchar DEFAULT 'Pages',
  	"posts_heading" varchar DEFAULT 'Posts',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_vacancy_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"button_label" varchar DEFAULT 'Apply now',
  	"empty_text" varchar DEFAULT 'There are no vacancies at the moment.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_booking_request" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"form_id" integer,
  	"labels_postcode" varchar DEFAULT 'Delivery postcode',
  	"labels_waste_type" varchar DEFAULT 'Waste type',
  	"labels_skip" varchar DEFAULT 'Choose your skip',
  	"labels_permit" varchar DEFAULT 'Will the skip go on the road? Add a council permit',
  	"labels_extras" varchar DEFAULT 'Anything extra to collect?',
  	"labels_details" varchar DEFAULT 'Your details',
  	"labels_price_note" varchar DEFAULT 'Prices include VAT, delivery and collection. We confirm the final price by phone.',
  	"labels_no_permit" varchar DEFAULT 'No permit needed (private land)',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_version_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_hide_contact_section" boolean DEFAULT false,
  	"version_path" varchar,
  	"version_parent_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"reviews_id" integer
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"featured_image_id" integer,
  	"show_featured_image" boolean DEFAULT false,
  	"excerpt" varchar,
  	"content" jsonb,
  	"slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_featured_image_id" integer,
  	"version_show_featured_image" boolean DEFAULT false,
  	"version_excerpt" varchar,
  	"version_content" jsonb,
  	"version_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"categories_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "vacancies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"content" jsonb,
  	"apply_form_id" integer,
  	"slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_vacancies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_vacancies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_content" jsonb,
  	"version_apply_form_id" integer,
  	"version_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__vacancies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "reviews" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"rating" numeric DEFAULT 5,
  	"content" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"kind" "enum_products_kind" DEFAULT 'skip' NOT NULL,
  	"waste_type" "enum_products_waste_type",
  	"price" numeric,
  	"description" varchar,
  	"image_id" integer,
  	"available" boolean DEFAULT true,
  	"sort_order" numeric DEFAULT 0,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"source_url" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"placeholder" varchar,
  	"hide_label" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"message" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"placeholder" varchar,
  	"hide_label" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"placeholder" varchar,
  	"hide_label" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_checkboxes_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_checkboxes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"submit_button_label" varchar,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"confirmation_message" jsonb,
  	"redirect_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"categories_id" integer,
  	"vacancies_id" integer,
  	"reviews_id" integer,
  	"products_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"redirects_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav_items_children_links_sublinks" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "header_nav_items_children_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "header_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar,
  	"mega" boolean DEFAULT false
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"top_bar_enabled" boolean DEFAULT true,
  	"top_bar_text" varchar,
  	"top_bar_url" varchar,
  	"trust_text" varchar DEFAULT 'Highly rated by our clients',
  	"trust_logo_id" integer,
  	"hours_label" varchar DEFAULT 'Office Hours:',
  	"hours" varchar,
  	"call_label" varchar DEFAULT 'Call us on',
  	"book_button_type" "enum_header_book_button_type" DEFAULT 'custom',
  	"book_button_new_tab" boolean,
  	"book_button_url" varchar,
  	"book_button_label" varchar,
  	"login_url" varchar,
  	"show_search" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "footer_menu_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_menus" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer_near_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_near_me" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_section_enabled" boolean DEFAULT true,
  	"contact_section_heading" varchar,
  	"contact_section_text" jsonb,
  	"contact_section_show_phone" boolean DEFAULT true,
  	"contact_section_show_email" boolean DEFAULT true,
  	"contact_section_show_socials" boolean DEFAULT true,
  	"contact_section_button_type" "enum_footer_contact_section_button_type" DEFAULT 'custom',
  	"contact_section_button_new_tab" boolean,
  	"contact_section_button_url" varchar,
  	"contact_section_button_label" varchar,
  	"contact_section_form_id" integer,
  	"find_us_title" varchar DEFAULT 'Find us',
  	"map_label" varchar DEFAULT 'View on a map',
  	"map_url" varchar,
  	"address" varchar,
  	"payment_text" varchar DEFAULT 'We accept the following payment methods',
  	"documents_link_label" varchar,
  	"documents_link_url" varchar,
  	"copyright" varchar,
  	"credit_text" varchar DEFAULT 'Website by',
  	"credit_label" varchar,
  	"credit_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"media_id" integer
  );
  
  CREATE TABLE "settings_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_settings_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "settings_postcode_form_waste_types" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "settings_flyout_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL,
  	"icon_id" integer
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'J Dickinson & Sons',
  	"phone" varchar DEFAULT '01204 696446',
  	"email" varchar DEFAULT 'sales@jdickinson.co.uk',
  	"address" varchar,
  	"map_url" varchar,
  	"logo_id" integer,
  	"title_suffix" varchar DEFAULT ' | J Dickinson & Sons',
  	"default_meta_description" varchar DEFAULT 'Skip hire, commercial bin collections and waste management across Bolton, Greater Manchester and Lancashire. Family run since 1939.',
  	"default_meta_image_id" integer,
  	"callback_form_id" integer,
  	"enquiry_form_id" integer,
  	"postcode_form_postcode_label" varchar DEFAULT 'Delivery Postcode:*',
  	"postcode_form_postcode_placeholder" varchar DEFAULT 'Postcode',
  	"postcode_form_error" varchar DEFAULT 'Please enter a valid UK postcode',
  	"postcode_form_waste_type_label" varchar DEFAULT 'Waste Type*',
  	"postcode_form_waste_type_placeholder" varchar DEFAULT 'Choose waste type',
  	"postcode_form_button_label" varchar DEFAULT 'Get a price',
  	"postcode_form_booking_page" varchar DEFAULT '/checkout',
  	"side_link_enabled" boolean DEFAULT true,
  	"side_link_label" varchar,
  	"side_link_url" varchar,
  	"footer_banner_enabled" boolean DEFAULT true,
  	"footer_banner_text" varchar,
  	"footer_banner_url" varchar,
  	"flyout_enabled" boolean DEFAULT true,
  	"flyout_heading" varchar DEFAULT 'What service do you require?',
  	"flyout_form_heading" varchar,
  	"flyout_form_id" integer,
  	"flyout_email_label" varchar DEFAULT 'Send us an email',
  	"flyout_phone_label" varchar DEFAULT 'Give us a call',
  	"blog_index_heading" varchar DEFAULT 'Blog',
  	"blog_reading_time_label" varchar DEFAULT 'Estimated reading time:',
  	"blog_older_label" varchar DEFAULT '« Previous Posts',
  	"blog_newer_label" varchar DEFAULT 'Next Posts »',
  	"blog_index_description" varchar DEFAULT 'Skip hire, recycling and waste management news and advice from J Dickinson & Sons.',
  	"google_badge_url" varchar,
  	"search_placeholder" varchar DEFAULT 'Search the website…',
  	"search_heading" varchar DEFAULT 'Search results',
  	"search_no_results" varchar DEFAULT 'Sorry, nothing matched your search.',
  	"not_found_heading" varchar DEFAULT 'Sorry, we couldn’t find that page',
  	"not_found_text" varchar DEFAULT 'The page may have moved. Try our homepage or search the site.',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_home_hero_slides_usps" ADD CONSTRAINT "pages_blocks_home_hero_slides_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero_slides" ADD CONSTRAINT "pages_blocks_home_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero_slides" ADD CONSTRAINT "pages_blocks_home_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero" ADD CONSTRAINT "pages_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero_usps" ADD CONSTRAINT "pages_blocks_page_hero_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero_links" ADD CONSTRAINT "pages_blocks_page_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_strip_form_id_forms_id_fk" FOREIGN KEY ("strip_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_strip_stats" ADD CONSTRAINT "pages_blocks_stats_strip_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_strip" ADD CONSTRAINT "pages_blocks_stats_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_media_links" ADD CONSTRAINT "pages_blocks_text_media_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_media" ADD CONSTRAINT "pages_blocks_text_media_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_media" ADD CONSTRAINT "pages_blocks_text_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_cards_cards" ADD CONSTRAINT "pages_blocks_icon_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_icon_cards" ADD CONSTRAINT "pages_blocks_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_links" ADD CONSTRAINT "pages_blocks_feature_grid_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid_items" ADD CONSTRAINT "pages_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_grid" ADD CONSTRAINT "pages_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_links" ADD CONSTRAINT "pages_blocks_faq_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas_links" ADD CONSTRAINT "pages_blocks_areas_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas_areas" ADD CONSTRAINT "pages_blocks_areas_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas" ADD CONSTRAINT "pages_blocks_areas_map_id_media_id_fk" FOREIGN KEY ("map_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas" ADD CONSTRAINT "pages_blocks_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_cards_cards" ADD CONSTRAINT "pages_blocks_product_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_cards_cards" ADD CONSTRAINT "pages_blocks_product_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_product_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_cards" ADD CONSTRAINT "pages_blocks_product_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_panel_links" ADD CONSTRAINT "pages_blocks_cta_panel_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_panel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_panel" ADD CONSTRAINT "pages_blocks_cta_panel_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_panel" ADD CONSTRAINT "pages_blocks_cta_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_reviews" ADD CONSTRAINT "pages_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_carousel_cards" ADD CONSTRAINT "pages_blocks_services_carousel_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_carousel_cards" ADD CONSTRAINT "pages_blocks_services_carousel_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_services_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_services_carousel" ADD CONSTRAINT "pages_blocks_services_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_tabs_tabs_items" ADD CONSTRAINT "pages_blocks_product_tabs_tabs_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_tabs_tabs_items" ADD CONSTRAINT "pages_blocks_product_tabs_tabs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_product_tabs_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_tabs_tabs" ADD CONSTRAINT "pages_blocks_product_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_product_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_product_tabs" ADD CONSTRAINT "pages_blocks_product_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_tiles_tiles" ADD CONSTRAINT "pages_blocks_link_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_tiles_tiles" ADD CONSTRAINT "pages_blocks_link_tiles_tiles_hover_image_id_media_id_fk" FOREIGN KEY ("hover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_tiles_tiles" ADD CONSTRAINT "pages_blocks_link_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_tiles" ADD CONSTRAINT "pages_blocks_link_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_cards_cards" ADD CONSTRAINT "pages_blocks_content_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_cards" ADD CONSTRAINT "pages_blocks_content_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_usps_links" ADD CONSTRAINT "pages_blocks_usps_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_usps_items" ADD CONSTRAINT "pages_blocks_usps_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_usps_items" ADD CONSTRAINT "pages_blocks_usps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_usps" ADD CONSTRAINT "pages_blocks_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_links_items" ADD CONSTRAINT "pages_blocks_image_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_links_items" ADD CONSTRAINT "pages_blocks_image_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_image_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_links" ADD CONSTRAINT "pages_blocks_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_cards_cards" ADD CONSTRAINT "pages_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_cards" ADD CONSTRAINT "pages_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_section" ADD CONSTRAINT "pages_blocks_form_section_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_section" ADD CONSTRAINT "pages_blocks_form_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_split" ADD CONSTRAINT "pages_blocks_contact_split_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_split" ADD CONSTRAINT "pages_blocks_contact_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_links" ADD CONSTRAINT "pages_blocks_timeline_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline_items" ADD CONSTRAINT "pages_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_timeline" ADD CONSTRAINT "pages_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_video" ADD CONSTRAINT "pages_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_alternating_rows_rows" ADD CONSTRAINT "pages_blocks_alternating_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_alternating_rows_rows" ADD CONSTRAINT "pages_blocks_alternating_rows_rows_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_alternating_rows_rows" ADD CONSTRAINT "pages_blocks_alternating_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_alternating_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_alternating_rows" ADD CONSTRAINT "pages_blocks_alternating_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_links" ADD CONSTRAINT "pages_blocks_content_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content" ADD CONSTRAINT "pages_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads_items" ADD CONSTRAINT "pages_blocks_downloads_items_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads_items" ADD CONSTRAINT "pages_blocks_downloads_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_downloads" ADD CONSTRAINT "pages_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sitemap" ADD CONSTRAINT "pages_blocks_sitemap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_vacancy_list" ADD CONSTRAINT "pages_blocks_vacancy_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_booking_request" ADD CONSTRAINT "pages_blocks_booking_request_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_booking_request" ADD CONSTRAINT "pages_blocks_booking_request_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_slides_usps" ADD CONSTRAINT "_pages_v_blocks_home_hero_slides_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_hero_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_slides" ADD CONSTRAINT "_pages_v_blocks_home_hero_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_slides" ADD CONSTRAINT "_pages_v_blocks_home_hero_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD CONSTRAINT "_pages_v_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero_usps" ADD CONSTRAINT "_pages_v_blocks_page_hero_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero_links" ADD CONSTRAINT "_pages_v_blocks_page_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_strip_form_id_forms_id_fk" FOREIGN KEY ("strip_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_strip_stats" ADD CONSTRAINT "_pages_v_blocks_stats_strip_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_strip" ADD CONSTRAINT "_pages_v_blocks_stats_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_media_links" ADD CONSTRAINT "_pages_v_blocks_text_media_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_media" ADD CONSTRAINT "_pages_v_blocks_text_media_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_media" ADD CONSTRAINT "_pages_v_blocks_text_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_cards_cards" ADD CONSTRAINT "_pages_v_blocks_icon_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_icon_cards" ADD CONSTRAINT "_pages_v_blocks_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_grid_links" ADD CONSTRAINT "_pages_v_blocks_feature_grid_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_grid_items" ADD CONSTRAINT "_pages_v_blocks_feature_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_grid" ADD CONSTRAINT "_pages_v_blocks_feature_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_links" ADD CONSTRAINT "_pages_v_blocks_faq_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas_links" ADD CONSTRAINT "_pages_v_blocks_areas_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas_areas" ADD CONSTRAINT "_pages_v_blocks_areas_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas" ADD CONSTRAINT "_pages_v_blocks_areas_map_id_media_id_fk" FOREIGN KEY ("map_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas" ADD CONSTRAINT "_pages_v_blocks_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_cards_cards" ADD CONSTRAINT "_pages_v_blocks_product_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_cards_cards" ADD CONSTRAINT "_pages_v_blocks_product_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_product_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_cards" ADD CONSTRAINT "_pages_v_blocks_product_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_panel_links" ADD CONSTRAINT "_pages_v_blocks_cta_panel_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_panel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_panel" ADD CONSTRAINT "_pages_v_blocks_cta_panel_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_panel" ADD CONSTRAINT "_pages_v_blocks_cta_panel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reviews" ADD CONSTRAINT "_pages_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_carousel_cards" ADD CONSTRAINT "_pages_v_blocks_services_carousel_cards_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_carousel_cards" ADD CONSTRAINT "_pages_v_blocks_services_carousel_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_services_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_services_carousel" ADD CONSTRAINT "_pages_v_blocks_services_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_tabs_tabs_items" ADD CONSTRAINT "_pages_v_blocks_product_tabs_tabs_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_tabs_tabs_items" ADD CONSTRAINT "_pages_v_blocks_product_tabs_tabs_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_product_tabs_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_tabs_tabs" ADD CONSTRAINT "_pages_v_blocks_product_tabs_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_product_tabs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_product_tabs" ADD CONSTRAINT "_pages_v_blocks_product_tabs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_tiles_tiles" ADD CONSTRAINT "_pages_v_blocks_link_tiles_tiles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_tiles_tiles" ADD CONSTRAINT "_pages_v_blocks_link_tiles_tiles_hover_image_id_media_id_fk" FOREIGN KEY ("hover_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_tiles_tiles" ADD CONSTRAINT "_pages_v_blocks_link_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_tiles" ADD CONSTRAINT "_pages_v_blocks_link_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_cards_cards" ADD CONSTRAINT "_pages_v_blocks_content_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_cards" ADD CONSTRAINT "_pages_v_blocks_content_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_usps_links" ADD CONSTRAINT "_pages_v_blocks_usps_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_usps_items" ADD CONSTRAINT "_pages_v_blocks_usps_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_usps_items" ADD CONSTRAINT "_pages_v_blocks_usps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_usps" ADD CONSTRAINT "_pages_v_blocks_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_links_items" ADD CONSTRAINT "_pages_v_blocks_image_links_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_links_items" ADD CONSTRAINT "_pages_v_blocks_image_links_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_image_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_links" ADD CONSTRAINT "_pages_v_blocks_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_cards_cards" ADD CONSTRAINT "_pages_v_blocks_link_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_cards" ADD CONSTRAINT "_pages_v_blocks_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_section" ADD CONSTRAINT "_pages_v_blocks_form_section_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_section" ADD CONSTRAINT "_pages_v_blocks_form_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_split" ADD CONSTRAINT "_pages_v_blocks_contact_split_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_split" ADD CONSTRAINT "_pages_v_blocks_contact_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_links" ADD CONSTRAINT "_pages_v_blocks_timeline_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline_items" ADD CONSTRAINT "_pages_v_blocks_timeline_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_timeline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_timeline" ADD CONSTRAINT "_pages_v_blocks_timeline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_video" ADD CONSTRAINT "_pages_v_blocks_video_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_alternating_rows_rows" ADD CONSTRAINT "_pages_v_blocks_alternating_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_alternating_rows_rows" ADD CONSTRAINT "_pages_v_blocks_alternating_rows_rows_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_alternating_rows_rows" ADD CONSTRAINT "_pages_v_blocks_alternating_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_alternating_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_alternating_rows" ADD CONSTRAINT "_pages_v_blocks_alternating_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_links" ADD CONSTRAINT "_pages_v_blocks_content_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content" ADD CONSTRAINT "_pages_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads_items" ADD CONSTRAINT "_pages_v_blocks_downloads_items_file_id_media_id_fk" FOREIGN KEY ("file_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads_items" ADD CONSTRAINT "_pages_v_blocks_downloads_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_downloads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_downloads" ADD CONSTRAINT "_pages_v_blocks_downloads_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sitemap" ADD CONSTRAINT "_pages_v_blocks_sitemap_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_vacancy_list" ADD CONSTRAINT "_pages_v_blocks_vacancy_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_booking_request" ADD CONSTRAINT "_pages_v_blocks_booking_request_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_booking_request" ADD CONSTRAINT "_pages_v_blocks_booking_request_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vacancies" ADD CONSTRAINT "vacancies_apply_form_id_forms_id_fk" FOREIGN KEY ("apply_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vacancies" ADD CONSTRAINT "vacancies_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vacancies_v" ADD CONSTRAINT "_vacancies_v_parent_id_vacancies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vacancies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vacancies_v" ADD CONSTRAINT "_vacancies_v_version_apply_form_id_forms_id_fk" FOREIGN KEY ("version_apply_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vacancies_v" ADD CONSTRAINT "_vacancies_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "products" ADD CONSTRAINT "products_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkboxes_options" ADD CONSTRAINT "forms_blocks_checkboxes_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_checkboxes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkboxes" ADD CONSTRAINT "forms_blocks_checkboxes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_vacancies_fk" FOREIGN KEY ("vacancies_id") REFERENCES "public"."vacancies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reviews_fk" FOREIGN KEY ("reviews_id") REFERENCES "public"."reviews"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_products_fk" FOREIGN KEY ("products_id") REFERENCES "public"."products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children_links_sublinks" ADD CONSTRAINT "header_nav_items_children_links_sublinks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items_children_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children_links" ADD CONSTRAINT "header_nav_items_children_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_trust_logo_id_media_id_fk" FOREIGN KEY ("trust_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menu_links" ADD CONSTRAINT "footer_menu_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_menus"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menus" ADD CONSTRAINT "footer_menus_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_near_links" ADD CONSTRAINT "footer_near_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_near_me"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_near_me" ADD CONSTRAINT "footer_near_me_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_contact_section_form_id_forms_id_fk" FOREIGN KEY ("contact_section_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_socials" ADD CONSTRAINT "settings_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_postcode_form_waste_types" ADD CONSTRAINT "settings_postcode_form_waste_types_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_flyout_links" ADD CONSTRAINT "settings_flyout_links_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_flyout_links" ADD CONSTRAINT "settings_flyout_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_default_meta_image_id_media_id_fk" FOREIGN KEY ("default_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_callback_form_id_forms_id_fk" FOREIGN KEY ("callback_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_enquiry_form_id_forms_id_fk" FOREIGN KEY ("enquiry_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_flyout_form_id_forms_id_fk" FOREIGN KEY ("flyout_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_home_hero_slides_usps_order_idx" ON "pages_blocks_home_hero_slides_usps" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_slides_usps_parent_id_idx" ON "pages_blocks_home_hero_slides_usps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_slides_order_idx" ON "pages_blocks_home_hero_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_slides_parent_id_idx" ON "pages_blocks_home_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_slides_image_idx" ON "pages_blocks_home_hero_slides" USING btree ("image_id");
  CREATE INDEX "pages_blocks_home_hero_order_idx" ON "pages_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_parent_id_idx" ON "pages_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_path_idx" ON "pages_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_hero_usps_order_idx" ON "pages_blocks_page_hero_usps" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_usps_parent_id_idx" ON "pages_blocks_page_hero_usps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_links_order_idx" ON "pages_blocks_page_hero_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_links_parent_id_idx" ON "pages_blocks_page_hero_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_order_idx" ON "pages_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_parent_id_idx" ON "pages_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_path_idx" ON "pages_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_hero_image_idx" ON "pages_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_page_hero_strip_form_idx" ON "pages_blocks_page_hero" USING btree ("strip_form_id");
  CREATE INDEX "pages_blocks_stats_strip_stats_order_idx" ON "pages_blocks_stats_strip_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_strip_stats_parent_id_idx" ON "pages_blocks_stats_strip_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_strip_order_idx" ON "pages_blocks_stats_strip" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_strip_parent_id_idx" ON "pages_blocks_stats_strip" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_strip_path_idx" ON "pages_blocks_stats_strip" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_media_links_order_idx" ON "pages_blocks_text_media_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_media_links_parent_id_idx" ON "pages_blocks_text_media_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_media_order_idx" ON "pages_blocks_text_media" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_media_parent_id_idx" ON "pages_blocks_text_media" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_media_path_idx" ON "pages_blocks_text_media" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_media_image_idx" ON "pages_blocks_text_media" USING btree ("image_id");
  CREATE INDEX "pages_blocks_icon_cards_cards_order_idx" ON "pages_blocks_icon_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_cards_cards_parent_id_idx" ON "pages_blocks_icon_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_order_idx" ON "pages_blocks_icon_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_icon_cards_parent_id_idx" ON "pages_blocks_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_icon_cards_path_idx" ON "pages_blocks_icon_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_feature_grid_links_order_idx" ON "pages_blocks_feature_grid_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_grid_links_parent_id_idx" ON "pages_blocks_feature_grid_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_items_order_idx" ON "pages_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_grid_items_parent_id_idx" ON "pages_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_order_idx" ON "pages_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_grid_parent_id_idx" ON "pages_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_grid_path_idx" ON "pages_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_links_order_idx" ON "pages_blocks_faq_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_links_parent_id_idx" ON "pages_blocks_faq_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_areas_links_order_idx" ON "pages_blocks_areas_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_areas_links_parent_id_idx" ON "pages_blocks_areas_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_areas_areas_order_idx" ON "pages_blocks_areas_areas" USING btree ("_order");
  CREATE INDEX "pages_blocks_areas_areas_parent_id_idx" ON "pages_blocks_areas_areas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_areas_order_idx" ON "pages_blocks_areas" USING btree ("_order");
  CREATE INDEX "pages_blocks_areas_parent_id_idx" ON "pages_blocks_areas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_areas_path_idx" ON "pages_blocks_areas" USING btree ("_path");
  CREATE INDEX "pages_blocks_areas_map_idx" ON "pages_blocks_areas" USING btree ("map_id");
  CREATE INDEX "pages_blocks_product_cards_cards_order_idx" ON "pages_blocks_product_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_cards_cards_parent_id_idx" ON "pages_blocks_product_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_cards_cards_image_idx" ON "pages_blocks_product_cards_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_product_cards_order_idx" ON "pages_blocks_product_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_cards_parent_id_idx" ON "pages_blocks_product_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_cards_path_idx" ON "pages_blocks_product_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_panel_links_order_idx" ON "pages_blocks_cta_panel_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_panel_links_parent_id_idx" ON "pages_blocks_cta_panel_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_panel_order_idx" ON "pages_blocks_cta_panel" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_panel_parent_id_idx" ON "pages_blocks_cta_panel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_panel_path_idx" ON "pages_blocks_cta_panel" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_panel_image_idx" ON "pages_blocks_cta_panel" USING btree ("image_id");
  CREATE INDEX "pages_blocks_reviews_order_idx" ON "pages_blocks_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_reviews_parent_id_idx" ON "pages_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_reviews_path_idx" ON "pages_blocks_reviews" USING btree ("_path");
  CREATE INDEX "pages_blocks_services_carousel_cards_order_idx" ON "pages_blocks_services_carousel_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_carousel_cards_parent_id_idx" ON "pages_blocks_services_carousel_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_carousel_cards_icon_idx" ON "pages_blocks_services_carousel_cards" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_services_carousel_order_idx" ON "pages_blocks_services_carousel" USING btree ("_order");
  CREATE INDEX "pages_blocks_services_carousel_parent_id_idx" ON "pages_blocks_services_carousel" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_services_carousel_path_idx" ON "pages_blocks_services_carousel" USING btree ("_path");
  CREATE INDEX "pages_blocks_product_tabs_tabs_items_order_idx" ON "pages_blocks_product_tabs_tabs_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_tabs_tabs_items_parent_id_idx" ON "pages_blocks_product_tabs_tabs_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_tabs_tabs_items_image_idx" ON "pages_blocks_product_tabs_tabs_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_product_tabs_tabs_order_idx" ON "pages_blocks_product_tabs_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_tabs_tabs_parent_id_idx" ON "pages_blocks_product_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_tabs_order_idx" ON "pages_blocks_product_tabs" USING btree ("_order");
  CREATE INDEX "pages_blocks_product_tabs_parent_id_idx" ON "pages_blocks_product_tabs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_product_tabs_path_idx" ON "pages_blocks_product_tabs" USING btree ("_path");
  CREATE INDEX "pages_blocks_link_tiles_tiles_order_idx" ON "pages_blocks_link_tiles_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_tiles_tiles_parent_id_idx" ON "pages_blocks_link_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_tiles_tiles_image_idx" ON "pages_blocks_link_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "pages_blocks_link_tiles_tiles_hover_image_idx" ON "pages_blocks_link_tiles_tiles" USING btree ("hover_image_id");
  CREATE INDEX "pages_blocks_link_tiles_order_idx" ON "pages_blocks_link_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_tiles_parent_id_idx" ON "pages_blocks_link_tiles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_tiles_path_idx" ON "pages_blocks_link_tiles" USING btree ("_path");
  CREATE INDEX "pages_blocks_content_cards_cards_order_idx" ON "pages_blocks_content_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_cards_cards_parent_id_idx" ON "pages_blocks_content_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_cards_order_idx" ON "pages_blocks_content_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_cards_parent_id_idx" ON "pages_blocks_content_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_cards_path_idx" ON "pages_blocks_content_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_usps_links_order_idx" ON "pages_blocks_usps_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_usps_links_parent_id_idx" ON "pages_blocks_usps_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_usps_items_order_idx" ON "pages_blocks_usps_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_usps_items_parent_id_idx" ON "pages_blocks_usps_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_usps_items_image_idx" ON "pages_blocks_usps_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_usps_order_idx" ON "pages_blocks_usps" USING btree ("_order");
  CREATE INDEX "pages_blocks_usps_parent_id_idx" ON "pages_blocks_usps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_usps_path_idx" ON "pages_blocks_usps" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_links_items_order_idx" ON "pages_blocks_image_links_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_links_items_parent_id_idx" ON "pages_blocks_image_links_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_links_items_image_idx" ON "pages_blocks_image_links_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_image_links_order_idx" ON "pages_blocks_image_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_links_parent_id_idx" ON "pages_blocks_image_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_links_path_idx" ON "pages_blocks_image_links" USING btree ("_path");
  CREATE INDEX "pages_blocks_link_cards_cards_order_idx" ON "pages_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_cards_cards_parent_id_idx" ON "pages_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_order_idx" ON "pages_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_cards_parent_id_idx" ON "pages_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_cards_path_idx" ON "pages_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_section_order_idx" ON "pages_blocks_form_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_section_parent_id_idx" ON "pages_blocks_form_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_section_path_idx" ON "pages_blocks_form_section" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_section_form_idx" ON "pages_blocks_form_section" USING btree ("form_id");
  CREATE INDEX "pages_blocks_contact_split_order_idx" ON "pages_blocks_contact_split" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_split_parent_id_idx" ON "pages_blocks_contact_split" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_split_path_idx" ON "pages_blocks_contact_split" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_split_form_idx" ON "pages_blocks_contact_split" USING btree ("form_id");
  CREATE INDEX "pages_blocks_timeline_links_order_idx" ON "pages_blocks_timeline_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_links_parent_id_idx" ON "pages_blocks_timeline_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_items_order_idx" ON "pages_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_items_parent_id_idx" ON "pages_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_items_image_idx" ON "pages_blocks_timeline_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_timeline_order_idx" ON "pages_blocks_timeline" USING btree ("_order");
  CREATE INDEX "pages_blocks_timeline_parent_id_idx" ON "pages_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_timeline_path_idx" ON "pages_blocks_timeline" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_order_idx" ON "pages_blocks_video" USING btree ("_order");
  CREATE INDEX "pages_blocks_video_parent_id_idx" ON "pages_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_video_path_idx" ON "pages_blocks_video" USING btree ("_path");
  CREATE INDEX "pages_blocks_video_poster_idx" ON "pages_blocks_video" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_alternating_rows_rows_order_idx" ON "pages_blocks_alternating_rows_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_alternating_rows_rows_parent_id_idx" ON "pages_blocks_alternating_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_alternating_rows_rows_image_idx" ON "pages_blocks_alternating_rows_rows" USING btree ("image_id");
  CREATE INDEX "pages_blocks_alternating_rows_rows_logo_idx" ON "pages_blocks_alternating_rows_rows" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_alternating_rows_order_idx" ON "pages_blocks_alternating_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_alternating_rows_parent_id_idx" ON "pages_blocks_alternating_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_alternating_rows_path_idx" ON "pages_blocks_alternating_rows" USING btree ("_path");
  CREATE INDEX "pages_blocks_content_links_order_idx" ON "pages_blocks_content_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_links_parent_id_idx" ON "pages_blocks_content_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_order_idx" ON "pages_blocks_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_parent_id_idx" ON "pages_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_path_idx" ON "pages_blocks_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_downloads_items_order_idx" ON "pages_blocks_downloads_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_downloads_items_parent_id_idx" ON "pages_blocks_downloads_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_downloads_items_file_idx" ON "pages_blocks_downloads_items" USING btree ("file_id");
  CREATE INDEX "pages_blocks_downloads_order_idx" ON "pages_blocks_downloads" USING btree ("_order");
  CREATE INDEX "pages_blocks_downloads_parent_id_idx" ON "pages_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_downloads_path_idx" ON "pages_blocks_downloads" USING btree ("_path");
  CREATE INDEX "pages_blocks_sitemap_order_idx" ON "pages_blocks_sitemap" USING btree ("_order");
  CREATE INDEX "pages_blocks_sitemap_parent_id_idx" ON "pages_blocks_sitemap" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sitemap_path_idx" ON "pages_blocks_sitemap" USING btree ("_path");
  CREATE INDEX "pages_blocks_vacancy_list_order_idx" ON "pages_blocks_vacancy_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_vacancy_list_parent_id_idx" ON "pages_blocks_vacancy_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_vacancy_list_path_idx" ON "pages_blocks_vacancy_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_booking_request_order_idx" ON "pages_blocks_booking_request" USING btree ("_order");
  CREATE INDEX "pages_blocks_booking_request_parent_id_idx" ON "pages_blocks_booking_request" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_booking_request_path_idx" ON "pages_blocks_booking_request" USING btree ("_path");
  CREATE INDEX "pages_blocks_booking_request_form_idx" ON "pages_blocks_booking_request" USING btree ("form_id");
  CREATE INDEX "pages_breadcrumbs_order_idx" ON "pages_breadcrumbs" USING btree ("_order");
  CREATE INDEX "pages_breadcrumbs_parent_id_idx" ON "pages_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "pages_breadcrumbs_doc_idx" ON "pages_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE UNIQUE INDEX "pages_path_idx" ON "pages" USING btree ("path");
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "pages_rels_reviews_id_idx" ON "pages_rels" USING btree ("reviews_id");
  CREATE INDEX "_pages_v_blocks_home_hero_slides_usps_order_idx" ON "_pages_v_blocks_home_hero_slides_usps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_slides_usps_parent_id_idx" ON "_pages_v_blocks_home_hero_slides_usps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_slides_order_idx" ON "_pages_v_blocks_home_hero_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_slides_parent_id_idx" ON "_pages_v_blocks_home_hero_slides" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_slides_image_idx" ON "_pages_v_blocks_home_hero_slides" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_home_hero_order_idx" ON "_pages_v_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_parent_id_idx" ON "_pages_v_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_path_idx" ON "_pages_v_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_hero_usps_order_idx" ON "_pages_v_blocks_page_hero_usps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_usps_parent_id_idx" ON "_pages_v_blocks_page_hero_usps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_links_order_idx" ON "_pages_v_blocks_page_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_links_parent_id_idx" ON "_pages_v_blocks_page_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_order_idx" ON "_pages_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_parent_id_idx" ON "_pages_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_path_idx" ON "_pages_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_hero_image_idx" ON "_pages_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_page_hero_strip_form_idx" ON "_pages_v_blocks_page_hero" USING btree ("strip_form_id");
  CREATE INDEX "_pages_v_blocks_stats_strip_stats_order_idx" ON "_pages_v_blocks_stats_strip_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_strip_stats_parent_id_idx" ON "_pages_v_blocks_stats_strip_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_strip_order_idx" ON "_pages_v_blocks_stats_strip" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_strip_parent_id_idx" ON "_pages_v_blocks_stats_strip" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_strip_path_idx" ON "_pages_v_blocks_stats_strip" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_media_links_order_idx" ON "_pages_v_blocks_text_media_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_media_links_parent_id_idx" ON "_pages_v_blocks_text_media_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_media_order_idx" ON "_pages_v_blocks_text_media" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_media_parent_id_idx" ON "_pages_v_blocks_text_media" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_media_path_idx" ON "_pages_v_blocks_text_media" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_media_image_idx" ON "_pages_v_blocks_text_media" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_cards_order_idx" ON "_pages_v_blocks_icon_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_cards_cards_parent_id_idx" ON "_pages_v_blocks_icon_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_order_idx" ON "_pages_v_blocks_icon_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_icon_cards_parent_id_idx" ON "_pages_v_blocks_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_icon_cards_path_idx" ON "_pages_v_blocks_icon_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_feature_grid_links_order_idx" ON "_pages_v_blocks_feature_grid_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_grid_links_parent_id_idx" ON "_pages_v_blocks_feature_grid_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_grid_items_order_idx" ON "_pages_v_blocks_feature_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_grid_items_parent_id_idx" ON "_pages_v_blocks_feature_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_grid_order_idx" ON "_pages_v_blocks_feature_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_grid_parent_id_idx" ON "_pages_v_blocks_feature_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_grid_path_idx" ON "_pages_v_blocks_feature_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_links_order_idx" ON "_pages_v_blocks_faq_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_links_parent_id_idx" ON "_pages_v_blocks_faq_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_areas_links_order_idx" ON "_pages_v_blocks_areas_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_areas_links_parent_id_idx" ON "_pages_v_blocks_areas_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_areas_areas_order_idx" ON "_pages_v_blocks_areas_areas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_areas_areas_parent_id_idx" ON "_pages_v_blocks_areas_areas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_areas_order_idx" ON "_pages_v_blocks_areas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_areas_parent_id_idx" ON "_pages_v_blocks_areas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_areas_path_idx" ON "_pages_v_blocks_areas" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_areas_map_idx" ON "_pages_v_blocks_areas" USING btree ("map_id");
  CREATE INDEX "_pages_v_blocks_product_cards_cards_order_idx" ON "_pages_v_blocks_product_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_cards_cards_parent_id_idx" ON "_pages_v_blocks_product_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_cards_cards_image_idx" ON "_pages_v_blocks_product_cards_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_product_cards_order_idx" ON "_pages_v_blocks_product_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_cards_parent_id_idx" ON "_pages_v_blocks_product_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_cards_path_idx" ON "_pages_v_blocks_product_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_panel_links_order_idx" ON "_pages_v_blocks_cta_panel_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_panel_links_parent_id_idx" ON "_pages_v_blocks_cta_panel_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_panel_order_idx" ON "_pages_v_blocks_cta_panel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_panel_parent_id_idx" ON "_pages_v_blocks_cta_panel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_panel_path_idx" ON "_pages_v_blocks_cta_panel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_panel_image_idx" ON "_pages_v_blocks_cta_panel" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_reviews_order_idx" ON "_pages_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_reviews_parent_id_idx" ON "_pages_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_reviews_path_idx" ON "_pages_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_services_carousel_cards_order_idx" ON "_pages_v_blocks_services_carousel_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_carousel_cards_parent_id_idx" ON "_pages_v_blocks_services_carousel_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_carousel_cards_icon_idx" ON "_pages_v_blocks_services_carousel_cards" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_services_carousel_order_idx" ON "_pages_v_blocks_services_carousel" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_services_carousel_parent_id_idx" ON "_pages_v_blocks_services_carousel" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_services_carousel_path_idx" ON "_pages_v_blocks_services_carousel" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_product_tabs_tabs_items_order_idx" ON "_pages_v_blocks_product_tabs_tabs_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_tabs_tabs_items_parent_id_idx" ON "_pages_v_blocks_product_tabs_tabs_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_tabs_tabs_items_image_idx" ON "_pages_v_blocks_product_tabs_tabs_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_product_tabs_tabs_order_idx" ON "_pages_v_blocks_product_tabs_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_tabs_tabs_parent_id_idx" ON "_pages_v_blocks_product_tabs_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_tabs_order_idx" ON "_pages_v_blocks_product_tabs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_product_tabs_parent_id_idx" ON "_pages_v_blocks_product_tabs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_product_tabs_path_idx" ON "_pages_v_blocks_product_tabs" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_link_tiles_tiles_order_idx" ON "_pages_v_blocks_link_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_tiles_tiles_parent_id_idx" ON "_pages_v_blocks_link_tiles_tiles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_tiles_tiles_image_idx" ON "_pages_v_blocks_link_tiles_tiles" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_link_tiles_tiles_hover_image_idx" ON "_pages_v_blocks_link_tiles_tiles" USING btree ("hover_image_id");
  CREATE INDEX "_pages_v_blocks_link_tiles_order_idx" ON "_pages_v_blocks_link_tiles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_tiles_parent_id_idx" ON "_pages_v_blocks_link_tiles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_tiles_path_idx" ON "_pages_v_blocks_link_tiles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_content_cards_cards_order_idx" ON "_pages_v_blocks_content_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_cards_cards_parent_id_idx" ON "_pages_v_blocks_content_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_cards_order_idx" ON "_pages_v_blocks_content_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_cards_parent_id_idx" ON "_pages_v_blocks_content_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_cards_path_idx" ON "_pages_v_blocks_content_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_usps_links_order_idx" ON "_pages_v_blocks_usps_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_usps_links_parent_id_idx" ON "_pages_v_blocks_usps_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_usps_items_order_idx" ON "_pages_v_blocks_usps_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_usps_items_parent_id_idx" ON "_pages_v_blocks_usps_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_usps_items_image_idx" ON "_pages_v_blocks_usps_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_usps_order_idx" ON "_pages_v_blocks_usps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_usps_parent_id_idx" ON "_pages_v_blocks_usps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_usps_path_idx" ON "_pages_v_blocks_usps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_links_items_order_idx" ON "_pages_v_blocks_image_links_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_links_items_parent_id_idx" ON "_pages_v_blocks_image_links_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_links_items_image_idx" ON "_pages_v_blocks_image_links_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_image_links_order_idx" ON "_pages_v_blocks_image_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_links_parent_id_idx" ON "_pages_v_blocks_image_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_links_path_idx" ON "_pages_v_blocks_image_links" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_link_cards_cards_order_idx" ON "_pages_v_blocks_link_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_cards_cards_parent_id_idx" ON "_pages_v_blocks_link_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_order_idx" ON "_pages_v_blocks_link_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_cards_parent_id_idx" ON "_pages_v_blocks_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_cards_path_idx" ON "_pages_v_blocks_link_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_section_order_idx" ON "_pages_v_blocks_form_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_section_parent_id_idx" ON "_pages_v_blocks_form_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_section_path_idx" ON "_pages_v_blocks_form_section" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_section_form_idx" ON "_pages_v_blocks_form_section" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_contact_split_order_idx" ON "_pages_v_blocks_contact_split" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_split_parent_id_idx" ON "_pages_v_blocks_contact_split" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_split_path_idx" ON "_pages_v_blocks_contact_split" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_split_form_idx" ON "_pages_v_blocks_contact_split" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_timeline_links_order_idx" ON "_pages_v_blocks_timeline_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_links_parent_id_idx" ON "_pages_v_blocks_timeline_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_items_order_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_items_parent_id_idx" ON "_pages_v_blocks_timeline_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_items_image_idx" ON "_pages_v_blocks_timeline_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_timeline_order_idx" ON "_pages_v_blocks_timeline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_timeline_parent_id_idx" ON "_pages_v_blocks_timeline" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_timeline_path_idx" ON "_pages_v_blocks_timeline" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_order_idx" ON "_pages_v_blocks_video" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_video_parent_id_idx" ON "_pages_v_blocks_video" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_video_path_idx" ON "_pages_v_blocks_video" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_video_poster_idx" ON "_pages_v_blocks_video" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_alternating_rows_rows_order_idx" ON "_pages_v_blocks_alternating_rows_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_alternating_rows_rows_parent_id_idx" ON "_pages_v_blocks_alternating_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_alternating_rows_rows_image_idx" ON "_pages_v_blocks_alternating_rows_rows" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_alternating_rows_rows_logo_idx" ON "_pages_v_blocks_alternating_rows_rows" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_alternating_rows_order_idx" ON "_pages_v_blocks_alternating_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_alternating_rows_parent_id_idx" ON "_pages_v_blocks_alternating_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_alternating_rows_path_idx" ON "_pages_v_blocks_alternating_rows" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_content_links_order_idx" ON "_pages_v_blocks_content_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_links_parent_id_idx" ON "_pages_v_blocks_content_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_order_idx" ON "_pages_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_parent_id_idx" ON "_pages_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_path_idx" ON "_pages_v_blocks_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_downloads_items_order_idx" ON "_pages_v_blocks_downloads_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_downloads_items_parent_id_idx" ON "_pages_v_blocks_downloads_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_items_file_idx" ON "_pages_v_blocks_downloads_items" USING btree ("file_id");
  CREATE INDEX "_pages_v_blocks_downloads_order_idx" ON "_pages_v_blocks_downloads" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_downloads_parent_id_idx" ON "_pages_v_blocks_downloads" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_downloads_path_idx" ON "_pages_v_blocks_downloads" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_sitemap_order_idx" ON "_pages_v_blocks_sitemap" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sitemap_parent_id_idx" ON "_pages_v_blocks_sitemap" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sitemap_path_idx" ON "_pages_v_blocks_sitemap" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_vacancy_list_order_idx" ON "_pages_v_blocks_vacancy_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_vacancy_list_parent_id_idx" ON "_pages_v_blocks_vacancy_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_vacancy_list_path_idx" ON "_pages_v_blocks_vacancy_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_booking_request_order_idx" ON "_pages_v_blocks_booking_request" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_booking_request_parent_id_idx" ON "_pages_v_blocks_booking_request" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_booking_request_path_idx" ON "_pages_v_blocks_booking_request" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_booking_request_form_idx" ON "_pages_v_blocks_booking_request" USING btree ("form_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_order_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_breadcrumbs_parent_id_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_doc_idx" ON "_pages_v_version_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_rels_reviews_id_idx" ON "_pages_v_rels" USING btree ("reviews_id");
  CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_featured_image_idx" ON "_posts_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "vacancies_apply_form_idx" ON "vacancies" USING btree ("apply_form_id");
  CREATE UNIQUE INDEX "vacancies_slug_idx" ON "vacancies" USING btree ("slug");
  CREATE INDEX "vacancies_meta_meta_image_idx" ON "vacancies" USING btree ("meta_image_id");
  CREATE INDEX "vacancies_updated_at_idx" ON "vacancies" USING btree ("updated_at");
  CREATE INDEX "vacancies_created_at_idx" ON "vacancies" USING btree ("created_at");
  CREATE INDEX "vacancies__status_idx" ON "vacancies" USING btree ("_status");
  CREATE INDEX "_vacancies_v_parent_idx" ON "_vacancies_v" USING btree ("parent_id");
  CREATE INDEX "_vacancies_v_version_version_apply_form_idx" ON "_vacancies_v" USING btree ("version_apply_form_id");
  CREATE INDEX "_vacancies_v_version_version_slug_idx" ON "_vacancies_v" USING btree ("version_slug");
  CREATE INDEX "_vacancies_v_version_meta_version_meta_image_idx" ON "_vacancies_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_vacancies_v_version_version_updated_at_idx" ON "_vacancies_v" USING btree ("version_updated_at");
  CREATE INDEX "_vacancies_v_version_version_created_at_idx" ON "_vacancies_v" USING btree ("version_created_at");
  CREATE INDEX "_vacancies_v_version_version__status_idx" ON "_vacancies_v" USING btree ("version__status");
  CREATE INDEX "_vacancies_v_created_at_idx" ON "_vacancies_v" USING btree ("created_at");
  CREATE INDEX "_vacancies_v_updated_at_idx" ON "_vacancies_v" USING btree ("updated_at");
  CREATE INDEX "_vacancies_v_latest_idx" ON "_vacancies_v" USING btree ("latest");
  CREATE INDEX "_vacancies_v_autosave_idx" ON "_vacancies_v" USING btree ("autosave");
  CREATE INDEX "reviews_updated_at_idx" ON "reviews" USING btree ("updated_at");
  CREATE INDEX "reviews_created_at_idx" ON "reviews" USING btree ("created_at");
  CREATE INDEX "products_image_idx" ON "products" USING btree ("image_id");
  CREATE UNIQUE INDEX "products_slug_idx" ON "products" USING btree ("slug");
  CREATE INDEX "products_updated_at_idx" ON "products" USING btree ("updated_at");
  CREATE INDEX "products_created_at_idx" ON "products" USING btree ("created_at");
  CREATE INDEX "media_source_url_idx" ON "media" USING btree ("source_url");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE INDEX "forms_blocks_checkboxes_options_order_idx" ON "forms_blocks_checkboxes_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkboxes_options_parent_id_idx" ON "forms_blocks_checkboxes_options" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkboxes_order_idx" ON "forms_blocks_checkboxes" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkboxes_parent_id_idx" ON "forms_blocks_checkboxes" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkboxes_path_idx" ON "forms_blocks_checkboxes" USING btree ("_path");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_vacancies_id_idx" ON "payload_locked_documents_rels" USING btree ("vacancies_id");
  CREATE INDEX "payload_locked_documents_rels_reviews_id_idx" ON "payload_locked_documents_rels" USING btree ("reviews_id");
  CREATE INDEX "payload_locked_documents_rels_products_id_idx" ON "payload_locked_documents_rels" USING btree ("products_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_nav_items_children_links_sublinks_order_idx" ON "header_nav_items_children_links_sublinks" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_links_sublinks_parent_id_idx" ON "header_nav_items_children_links_sublinks" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_children_links_order_idx" ON "header_nav_items_children_links" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_links_parent_id_idx" ON "header_nav_items_children_links" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_children_order_idx" ON "header_nav_items_children" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_parent_id_idx" ON "header_nav_items_children" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_trust_logo_idx" ON "header" USING btree ("trust_logo_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_posts_id_idx" ON "header_rels" USING btree ("posts_id");
  CREATE INDEX "footer_menu_links_order_idx" ON "footer_menu_links" USING btree ("_order");
  CREATE INDEX "footer_menu_links_parent_id_idx" ON "footer_menu_links" USING btree ("_parent_id");
  CREATE INDEX "footer_menus_order_idx" ON "footer_menus" USING btree ("_order");
  CREATE INDEX "footer_menus_parent_id_idx" ON "footer_menus" USING btree ("_parent_id");
  CREATE INDEX "footer_near_links_order_idx" ON "footer_near_links" USING btree ("_order");
  CREATE INDEX "footer_near_links_parent_id_idx" ON "footer_near_links" USING btree ("_parent_id");
  CREATE INDEX "footer_near_me_order_idx" ON "footer_near_me" USING btree ("_order");
  CREATE INDEX "footer_near_me_parent_id_idx" ON "footer_near_me" USING btree ("_parent_id");
  CREATE INDEX "footer_contact_section_contact_section_form_idx" ON "footer" USING btree ("contact_section_form_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "footer_rels_posts_id_idx" ON "footer_rels" USING btree ("posts_id");
  CREATE INDEX "footer_rels_media_id_idx" ON "footer_rels" USING btree ("media_id");
  CREATE INDEX "settings_socials_order_idx" ON "settings_socials" USING btree ("_order");
  CREATE INDEX "settings_socials_parent_id_idx" ON "settings_socials" USING btree ("_parent_id");
  CREATE INDEX "settings_postcode_form_waste_types_order_idx" ON "settings_postcode_form_waste_types" USING btree ("_order");
  CREATE INDEX "settings_postcode_form_waste_types_parent_id_idx" ON "settings_postcode_form_waste_types" USING btree ("_parent_id");
  CREATE INDEX "settings_flyout_links_order_idx" ON "settings_flyout_links" USING btree ("_order");
  CREATE INDEX "settings_flyout_links_parent_id_idx" ON "settings_flyout_links" USING btree ("_parent_id");
  CREATE INDEX "settings_flyout_links_icon_idx" ON "settings_flyout_links" USING btree ("icon_id");
  CREATE INDEX "settings_logo_idx" ON "settings" USING btree ("logo_id");
  CREATE INDEX "settings_default_meta_image_idx" ON "settings" USING btree ("default_meta_image_id");
  CREATE INDEX "settings_callback_form_idx" ON "settings" USING btree ("callback_form_id");
  CREATE INDEX "settings_enquiry_form_idx" ON "settings" USING btree ("enquiry_form_id");
  CREATE INDEX "settings_flyout_flyout_form_idx" ON "settings" USING btree ("flyout_form_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_home_hero_slides_usps" CASCADE;
  DROP TABLE "pages_blocks_home_hero_slides" CASCADE;
  DROP TABLE "pages_blocks_home_hero" CASCADE;
  DROP TABLE "pages_blocks_page_hero_usps" CASCADE;
  DROP TABLE "pages_blocks_page_hero_links" CASCADE;
  DROP TABLE "pages_blocks_page_hero" CASCADE;
  DROP TABLE "pages_blocks_stats_strip_stats" CASCADE;
  DROP TABLE "pages_blocks_stats_strip" CASCADE;
  DROP TABLE "pages_blocks_text_media_links" CASCADE;
  DROP TABLE "pages_blocks_text_media" CASCADE;
  DROP TABLE "pages_blocks_icon_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_icon_cards" CASCADE;
  DROP TABLE "pages_blocks_feature_grid_links" CASCADE;
  DROP TABLE "pages_blocks_feature_grid_items" CASCADE;
  DROP TABLE "pages_blocks_feature_grid" CASCADE;
  DROP TABLE "pages_blocks_faq_links" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_areas_links" CASCADE;
  DROP TABLE "pages_blocks_areas_areas" CASCADE;
  DROP TABLE "pages_blocks_areas" CASCADE;
  DROP TABLE "pages_blocks_product_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_product_cards" CASCADE;
  DROP TABLE "pages_blocks_cta_panel_links" CASCADE;
  DROP TABLE "pages_blocks_cta_panel" CASCADE;
  DROP TABLE "pages_blocks_reviews" CASCADE;
  DROP TABLE "pages_blocks_services_carousel_cards" CASCADE;
  DROP TABLE "pages_blocks_services_carousel" CASCADE;
  DROP TABLE "pages_blocks_product_tabs_tabs_items" CASCADE;
  DROP TABLE "pages_blocks_product_tabs_tabs" CASCADE;
  DROP TABLE "pages_blocks_product_tabs" CASCADE;
  DROP TABLE "pages_blocks_link_tiles_tiles" CASCADE;
  DROP TABLE "pages_blocks_link_tiles" CASCADE;
  DROP TABLE "pages_blocks_content_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_content_cards" CASCADE;
  DROP TABLE "pages_blocks_usps_links" CASCADE;
  DROP TABLE "pages_blocks_usps_items" CASCADE;
  DROP TABLE "pages_blocks_usps" CASCADE;
  DROP TABLE "pages_blocks_image_links_items" CASCADE;
  DROP TABLE "pages_blocks_image_links" CASCADE;
  DROP TABLE "pages_blocks_link_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_link_cards" CASCADE;
  DROP TABLE "pages_blocks_form_section" CASCADE;
  DROP TABLE "pages_blocks_contact_split" CASCADE;
  DROP TABLE "pages_blocks_timeline_links" CASCADE;
  DROP TABLE "pages_blocks_timeline_items" CASCADE;
  DROP TABLE "pages_blocks_timeline" CASCADE;
  DROP TABLE "pages_blocks_video" CASCADE;
  DROP TABLE "pages_blocks_alternating_rows_rows" CASCADE;
  DROP TABLE "pages_blocks_alternating_rows" CASCADE;
  DROP TABLE "pages_blocks_content_links" CASCADE;
  DROP TABLE "pages_blocks_content" CASCADE;
  DROP TABLE "pages_blocks_downloads_items" CASCADE;
  DROP TABLE "pages_blocks_downloads" CASCADE;
  DROP TABLE "pages_blocks_sitemap" CASCADE;
  DROP TABLE "pages_blocks_vacancy_list" CASCADE;
  DROP TABLE "pages_blocks_booking_request" CASCADE;
  DROP TABLE "pages_breadcrumbs" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero_slides_usps" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero_usps" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero_links" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_strip_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_strip" CASCADE;
  DROP TABLE "_pages_v_blocks_text_media_links" CASCADE;
  DROP TABLE "_pages_v_blocks_text_media" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_icon_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_grid_links" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_links" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_areas_links" CASCADE;
  DROP TABLE "_pages_v_blocks_areas_areas" CASCADE;
  DROP TABLE "_pages_v_blocks_areas" CASCADE;
  DROP TABLE "_pages_v_blocks_product_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_product_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_panel_links" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_panel" CASCADE;
  DROP TABLE "_pages_v_blocks_reviews" CASCADE;
  DROP TABLE "_pages_v_blocks_services_carousel_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_services_carousel" CASCADE;
  DROP TABLE "_pages_v_blocks_product_tabs_tabs_items" CASCADE;
  DROP TABLE "_pages_v_blocks_product_tabs_tabs" CASCADE;
  DROP TABLE "_pages_v_blocks_product_tabs" CASCADE;
  DROP TABLE "_pages_v_blocks_link_tiles_tiles" CASCADE;
  DROP TABLE "_pages_v_blocks_link_tiles" CASCADE;
  DROP TABLE "_pages_v_blocks_content_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_content_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_usps_links" CASCADE;
  DROP TABLE "_pages_v_blocks_usps_items" CASCADE;
  DROP TABLE "_pages_v_blocks_usps" CASCADE;
  DROP TABLE "_pages_v_blocks_image_links_items" CASCADE;
  DROP TABLE "_pages_v_blocks_image_links" CASCADE;
  DROP TABLE "_pages_v_blocks_link_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_link_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_form_section" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_split" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_links" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline_items" CASCADE;
  DROP TABLE "_pages_v_blocks_timeline" CASCADE;
  DROP TABLE "_pages_v_blocks_video" CASCADE;
  DROP TABLE "_pages_v_blocks_alternating_rows_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_alternating_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_content_links" CASCADE;
  DROP TABLE "_pages_v_blocks_content" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads_items" CASCADE;
  DROP TABLE "_pages_v_blocks_downloads" CASCADE;
  DROP TABLE "_pages_v_blocks_sitemap" CASCADE;
  DROP TABLE "_pages_v_blocks_vacancy_list" CASCADE;
  DROP TABLE "_pages_v_blocks_booking_request" CASCADE;
  DROP TABLE "_pages_v_version_breadcrumbs" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "vacancies" CASCADE;
  DROP TABLE "_vacancies_v" CASCADE;
  DROP TABLE "reviews" CASCADE;
  DROP TABLE "products" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_blocks_checkboxes_options" CASCADE;
  DROP TABLE "forms_blocks_checkboxes" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_nav_items_children_links_sublinks" CASCADE;
  DROP TABLE "header_nav_items_children_links" CASCADE;
  DROP TABLE "header_nav_items_children" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_menu_links" CASCADE;
  DROP TABLE "footer_menus" CASCADE;
  DROP TABLE "footer_near_links" CASCADE;
  DROP TABLE "footer_near_me" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "settings_socials" CASCADE;
  DROP TABLE "settings_postcode_form_waste_types" CASCADE;
  DROP TABLE "settings_flyout_links" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_home_hero_slides_usps_icon";
  DROP TYPE "public"."enum_pages_blocks_home_hero_size";
  DROP TYPE "public"."enum_pages_blocks_page_hero_usps_icon";
  DROP TYPE "public"."enum_pages_blocks_page_hero_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_page_hero_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_page_hero_style";
  DROP TYPE "public"."enum_pages_blocks_page_hero_strip";
  DROP TYPE "public"."enum_pages_blocks_text_media_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_text_media_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_text_media_media_type";
  DROP TYPE "public"."enum_pages_blocks_text_media_image_position";
  DROP TYPE "public"."enum_pages_blocks_text_media_width";
  DROP TYPE "public"."enum_pages_blocks_icon_cards_cards_icon";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_feature_grid_items_icon";
  DROP TYPE "public"."enum_pages_blocks_faq_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_faq_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_areas_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_areas_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_cta_panel_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_panel_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_cta_panel_style";
  DROP TYPE "public"."enum_pages_blocks_cta_panel_background";
  DROP TYPE "public"."enum_pages_blocks_link_tiles_tiles_colour";
  DROP TYPE "public"."enum_pages_blocks_usps_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_usps_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_link_cards_cards_icon";
  DROP TYPE "public"."enum_pages_blocks_timeline_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_timeline_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_alternating_rows_rows_image_position";
  DROP TYPE "public"."enum_pages_blocks_content_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_content_links_link_appearance";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_home_hero_slides_usps_icon";
  DROP TYPE "public"."enum__pages_v_blocks_home_hero_size";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_usps_icon";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_style";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_strip";
  DROP TYPE "public"."enum__pages_v_blocks_text_media_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_media_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_text_media_media_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_media_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_text_media_width";
  DROP TYPE "public"."enum__pages_v_blocks_icon_cards_cards_icon";
  DROP TYPE "public"."enum__pages_v_blocks_feature_grid_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_feature_grid_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_feature_grid_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_faq_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_faq_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_areas_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_areas_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_cta_panel_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_panel_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_cta_panel_style";
  DROP TYPE "public"."enum__pages_v_blocks_cta_panel_background";
  DROP TYPE "public"."enum__pages_v_blocks_link_tiles_tiles_colour";
  DROP TYPE "public"."enum__pages_v_blocks_usps_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_usps_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_link_cards_cards_icon";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_timeline_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_alternating_rows_rows_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_content_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_content_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_vacancies_status";
  DROP TYPE "public"."enum__vacancies_v_version_status";
  DROP TYPE "public"."enum_products_kind";
  DROP TYPE "public"."enum_products_waste_type";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_header_book_button_type";
  DROP TYPE "public"."enum_footer_contact_section_button_type";
  DROP TYPE "public"."enum_settings_socials_platform";`)
}
