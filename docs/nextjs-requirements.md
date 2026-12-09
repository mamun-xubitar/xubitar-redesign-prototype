# Xubitar website: requirements for the Next.js build and the admin panel

This document lists what the HTML prototype (`index.html`, built from `_src/`) already shows, and what must be built in
Next.js when it becomes the real site. It is written for the developers who will implement the functions, so they know
what to change, what comes from the admin panel, and how each piece must behave.

Where the prototype and this document differ, **the prototype wins for design, this document wins for behaviour.**
Placeholders in the prototype (numbers, quotes, names, prices, legal text) are not final content.

---

## 1. Golden rules (must)

1. **Match the design exactly.** The Next.js site must look like the prototype: same layout, spacing, type, colours,
   components, animations and responsive behaviour. The admin panel only fills content into the existing design.
2. **Content from the admin panel must never break the design.** Every editable field needs:
   - a fixed place in the template (no free-form layout editing),
   - a maximum length (and a live character counter in the admin form),
   - a fixed image ratio and size (crop or reject on upload, show a preview),
   - a defined empty state: the section or element hides cleanly, with no gap, no "undefined", no empty box.
3. **Only content that changes goes into the admin panel.** Static text (for example section eyebrows, button labels
   that never change, the "How it works" steps) stays in code. Do not turn every sentence into a field.
4. **The admin panel is organised by page, then by section**, following the page order below. Content shared across
   pages (reviews, FAQs, projects, counters) is entered once in a shared library and picked on each page.
5. **Every list has insert, edit, delete and reorder** (drag and drop). Publish / draft state on anything that appears
   publicly. Changes go live without a code deploy (revalidate the affected pages on publish).

## 2. Technical notes

- Next.js (App Router), TypeScript. Server-render all pages for SEO; client components only where needed (carousels,
  menus, modals, chat, forms).
- Routes mirror the prototype (hash routes become real paths):

| Prototype | Next.js route |
|---|---|
| `#/` | `/` |
| `#/services`, `#/services/<slug>` | `/services`, `/services/[slug]` |
| `#/case-studies`, `#/case-studies/<slug>` | `/case-studies`, `/case-studies/[slug]` |
| `#/products`, `#/products/<slug>` | `/products`, `/products/[slug]` |
| `#/blog`, `#/blog/<slug>` | `/blog`, `/blog/[slug]` |
| `#/about`, `#/agencies` | `/about`, `/agencies` |
| `#/careers`, `#/careers/<slug>` | `/careers`, `/careers/[slug]` |
| `#/contact` | `/contact` |
| `#/privacy`, `#/terms`, `#/cookies` | `/privacy`, `/terms`, `/cookies` |
| anything else | `not-found` page (the 404 in the prototype) |

- Per-page SEO fields (title, description, social image) editable in the admin panel; sensible defaults in code.
- Old `#/work/<id>` style links are not needed in production.
- Images: upload to storage, serve through `next/image`, WebP/AVIF. Videos: a YouTube id per video (embedded with
  `youtube-nocookie`, only on click).
- Admin access: email + password with roles (admin, editor). Audit trail on publish is a nice-to-have.
- Database + CMS choice is open (for example Postgres with Prisma, or a headless CMS). The content model in section 4
  is written to be implementable in either.

## 3. Site chrome (every page)

### 3.1 Navigation (desktop)

Order, left to right: **Services, Case studies, Our Products, Blog, Reviews, About**, then Contact (outline button) and
"Book a free call" on the right. **About is last.**

- Services, Case studies and Our Products open hover mega menus; clicking the label still opens the page.
- Services menu: Shopify (App, Store, Theme, Migration, Maintenance & Support), AI agents & automation, Behind the
  scenes. The AI overview page exists but is not listed in the menu. Right column: one featured case study card and
  "All services".
- Case studies menu: the **first four** case studies (in the admin order) plus "All case studies" on one row.
- Our Products menu: a card with a screenshot for each product, then "All products".
- "Reviews" scrolls to the reviews section on the home page. It is hidden at 1180px and below on desktop and kept
  in the mobile menu.
- Mobile menu order: Services groups, All services, Case studies, Our Products, Blog, Reviews, About, For agencies,
  Careers, Contact.
- Menu entries come from the services, case studies and products collections, so a new item appears automatically.

### 3.2 Footer

Columns: Shopify, AI agents, More services, Company, Contact. Contact column: email, WhatsApp, Book a free call.
**The office address line is hidden for now** (kept in code as a comment; the owner will ask for it later).
Social links (LinkedIn, Facebook, Instagram, X, YouTube) come from the admin panel; an empty one is not shown.
Legal links: Privacy, Terms, Cookie settings.

### 3.3 Chat button and contact channels

- **WhatsApp:** a click opens `https://wa.me/<number>?text=<prefilled message>` in a **new tab/window**
  (`target="_blank" rel="noopener"`). The number is set in the admin panel (digits only, with country code). The
  same link is used in the chat menu, the CTA band, the footer and the contact page.
- **Email:** a `mailto:` link that opens the visitor's mail client (as in the prototype). Address from the admin panel.
- **Live chat:** integrate **tawk.to**. The widget script loads on the first click on "Live chat" (not on page load),
  then opens the chat window. The prototype's mock chat window stands in for it. The blinking dot on the Live chat
  icon is **red** (with a white ring); the online dot on the main Chat button stays green.
- The support agents' portraits above the Chat button and their names come from the admin panel (name, role, photo).
- **Book a free call:** opens the Calendly popup, loaded only on click.

### 3.4 Cookie consent bar (shown first)

- On the first visit, a bar appears at the bottom after about half a second: short text, links to Cookie settings and
  the Privacy policy, and **three equally prominent buttons: Necessary only, Customise, Accept all.**
  Nothing optional is pre-selected. This is the recommended GDPR / ePrivacy pattern: no dark patterns, rejecting is as
  easy as accepting.
- "Customise" opens a toggle for each category (Necessary is locked on; Analytics, Chat & scheduling, Marketing are off
  by default) and a "Save my choices" button.
- The choice is stored (`localStorage` key `xb-consent`, plus a first-party cookie if the server needs it) with a
  timestamp. The bar never shows again until the choice is cleared. The Cookie settings page and the footer link let
  the visitor change it, and the page's toggles always show the stored choice.
- **Scripts follow consent:** Google Analytics 4 loads only after Analytics is on; tawk.to and Calendly load only on
  click and only after "Chat & scheduling" is allowed (or ask at the moment of click); no marketing tags until
  Marketing is on. Use Google Consent Mode v2 with all non-essential signals defaulting to *denied*.
- The bar spans the site container with its buttons flush right. The chat button is hidden while the bar is open and
  returns when it closes (on phones the bar is a full-width bottom sheet). (The prototype shows the bar on every load for review;
  the real site must show it only when no choice is stored.)
- Admin panel: banner text and the cookie categories (name, description, locked yes/no) are editable.

### 3.5 Time zone and hours

Office hours are **Monday to Friday, 10:00-19:00 Dhaka time (GMT+6)**. Everywhere hours are shown (contact page,
About page) they are converted in the browser to the **visitor's own time zone**, and the time zone is named, for
example "Monday-Friday, 05:00-14:00" with "Shown in your time zone: Europe/London (GMT+1)". If the converted window
runs past midnight it shows "(next day)". If the browser cannot supply a time zone, show the Dhaka hours with
"GMT+6". Reference implementation: `localHours()` in `_src/js/04-shared.js`. The base hours and days are editable in
the admin panel (Contact settings). Use `Intl.DateTimeFormat`, no extra library.

The chat menu says "Usually replies within a few minutes, Mon-Fri."

## 4. Admin panel structure

### 4.1 Shared libraries (entered once, picked on many pages)

| Library | Fields | Used on |
|---|---|---|
| **Client reviews** | type (text or video), quote, name, role/company, source, initials or photo, video (YouTube id, duration), service group (Shopify / AI / More), star count, active | Home carousel, every service page, case study pages, product pages. **One shared set** for all of them; a service page can filter by group |
| **FAQs** | question, answer, page(s) it belongs to, order | Service pages, product pages, For agencies, Contact if needed |
| **Projects** | title, summary, tags, cover/mock-up image, link to its case study (if any), service group | Selected work (home), related projects on service pages, case study lists |
| **Counters** | label, value (number with optional `+`), where it appears | Home numbers band, About, Case studies. Counted up on scroll. Includes: projects shipped, working since, **merchants we helped**, XPreOrder rating |
| **Videos** | key, title, subtitle, YouTube id, duration | Hero, "See our work", What we do review, service page heroes |
| **Social links** | network, URL | Footer |
| **Contact settings** | email, WhatsApp number, hours (days, start, end, base time zone), reply-time text ("Within a few hours"), office address (hidden for now) | Contact, About, footer, chat menu |
| **Support agents** | name, role, photo | Chat button, chat window |

### 4.2 Videos: only when a video exists

A play affordance must appear **only if a video is set in the admin panel; otherwise nothing is shown or clickable.**

- Home hero: the whole hero is click-to-play (play cursor) when a video is set. No video: normal cursor, nothing opens.
- Home "See our work": the small play button beside it shows only when its video exists. The rest of the button still
  goes to the work page.
- Home "What we do" client video review card: hidden when no video.
- Shopify Store Development hero (and App Development hero): click to play when set; the "See our work" small play
  button the same.
- Video reviews in the carousel: only reviews with a video show the play button and the YouTube chip.
- Shopify Store Development / service page "What merchants say" and the home page use the same review library.

### 4.3 Page by page

**Home** (`/`)
- Hero: title, lead, rating line (Trustpilot score + link, or the App Store rating), hero video. The store mock-up is
  static. The chat/AI demo cards are static.
- "Built on Shopify" strip: static.
- What we do: two pillar cards (text static), client video review card (video library), support-service cards from
  the services collection.
- Numbers band: counters from the Counters library (projects shipped, working since, merchants we helped, rating).
- Selected work: pick 3 projects/case studies and their order.
- **Reviews: sits directly after Selected work.** Carousel from the Client reviews library, titled
  "What merchants say about our work." Arrows only; **no XPreOrder / App Store badge beside the arrows.** Moves
  slowly when there are 4 or more reviews (pause on hover, drag, arrows), otherwise a still row. The whole section is
  hidden when there are no reviews. Trustpilot-style reviews are entered here too.
- AI in action, How it works: static.
- Our products: two cards from the Products collection.
- CTA band: static text, contact channels from Contact settings.

**Services overview** (`/services`) and **every service page** (`/services/[slug]`)
All services are added in the admin panel and must render exactly like the existing templates:
Shopify (App Development, Store Development, Theme Development, Migration, Maintenance & Support), AI (AI agents &
automation overview, Support bot, Shopping agent, Call agent, Workflow automation (n8n), RAG chatbots), and the
"Behind the scenes" services (App & API integrations, Performance, Analytics, Custom software).
- Per service: name, slug, group, menu line, page title, subtitle/lead, intro, hero video (optional), icon,
  "what we do" offers (icon, title, text), included lists/chips, process notes where the template has them,
  related projects (pick from Projects; the section hides when none), reviews (filtered from the shared library),
  FAQs (pick from FAQs), SEO fields.
- AI services follow the AI page template (blue accent): title, subtitle, intro, bullet lists, connected systems,
  demo content where the template shows it.
- **Maintenance & Support pricing:** monthly plans (name, hours per month, price, who it's for, feature list,
  highlighted yes/no, button label). Plans are the only pricing on the site and are edited here. "Talk to us" buttons
  open the contact flow.
- Section order within a page is fixed by the template.

**Case studies** (`/case-studies`, `/case-studies/[slug]`) - fully admin-driven
- List page: stats band (counters), cards in the admin order (drag to reorder). The first four also feed the menu.
- Each case study: title, short title, slug, service tag + service link, client, industry, timeline, summary, big
  result number + label, supporting results, challenge text, "what it had to do" list, approach steps (title, text),
  "what we built" parts (icon, title, text), screenshots (image + caption), tools list, timeline phases,
  hero image (one ready-made image: laptop, screen and backdrop together, 1968x996), card cover, client quotes
  (zero, one or many: one shows static, two or more slide automatically with dots), related service text, SEO.
- "Next case study" and "Related service" blocks are automatic.
- Insert a new case study, reorder, unpublish.

**Our Products** (`/products`) - the whole page from the admin panel
- Per product: name, kind (Shopify app / AI product), accent colour, icon, one-line description, long description,
  rating and review count, external URL and button label, mock-up/screenshot, order.
- **Product page** (`/products/[slug]`) for each product, all admin-driven: hero, numbers, "who it's for", features
  (icon, title, text), how it works steps, screens/images, use cases, "works with", pricing link (not repeated
  prices), user quotes, FAQs, the other product, call to action. Fields mirror `content.json` → `productPages`.

**Blog** (`/blog`, `/blog/[slug]`) - fully in the admin panel
- Posts: title, slug, category, excerpt, rich-text body, cover image, author, date, reading time, featured flag,
  SEO, draft/published. Categories managed in the admin panel. Featured post on top, category filter, pagination.
- Article page: contents sidebar generated from headings, share links, related posts.
- **Newsletter ("Get one useful email a month"):** a working subscribe form on the blog (and wherever the template
  shows it). Needs an email service (for example Resend, Brevo or Mailchimp): store the subscriber, send a
  double opt-in confirmation, unsubscribe link in every email, and a way to send one email per month from the admin
  panel (or a link to the provider's campaign tool). Protected by Cloudflare Turnstile. Consent text links to Privacy.

**About** (`/about`)
- Counters (working since, projects shipped, **merchants we helped** (replaces "people on the team"), rating),
  story and timeline (year, title, text), mission and vision, "how we work" values, products band, where we are.
- **Office address is not shown** for now (kept as a comment). Hours show in the visitor's time zone (section 3.5).
- Anything that repeats or changes (timeline, projects, values, counters) comes from the admin panel; fixed story
  text can stay in code.

**For agencies** (`/agencies`)
- FAQ and the engagement models from the admin panel; other text static.

**Careers** (`/careers`, `/careers/[slug]`)
- Jobs collection: title, slug, team, location, type, summary, responsibilities, requirements, what we offer,
  open/closed, order. Perks list. Team photo strip optional.
- Application form on the job page: name, email, link or CV upload (PDF, size limit), message; validation,
  Turnstile, email to the hiring inbox, and the applications saved/viewable in the admin panel. Auto-reply
  "We reply within a week."

**Contact** (`/contact`)
- One short form: Name, Email (both with placeholders), Service needed (searchable list built from the services
  collection plus "Others"), "What do you need?". Cloudflare Turnstile. On send: store the message, email the team,
  show the thank-you state ("A person will reply within a few hours").
- Side cards: Book a free call (Calendly), WhatsApp (number from settings), Live chat (tawk.to), Email.
- Info card: **Hours** (Monday-Friday in the visitor's time zone with the zone named) and **Reply time**
  ("Within a few hours"). **No office address for now** (commented out in code; add back when confirmed).
- Admin panel: view submitted messages; export.

**Legal** (`/privacy`, `/terms`, `/cookies`)
- Rich-text pages editable in the admin panel (title, last updated, sections). The cookie page uses the categories in
  section 3.4. The "draft for review" notice is removed once a lawyer approves the text.

### 4.4 What stays static (not in the admin panel)

Layout, section order, eyebrows and fixed headings, the store/AI mock-ups on the hero and pillars, the "Built on
Shopify" strip, "AI in action", "How it works", button labels, breadcrumbs, the 404 page.

## 5. Behaviour rules to carry over

- Reviews section hides when empty; related projects hide when empty; client quotes carousel only when 2 or more.
- Counters animate up when they scroll into view (whole numbers, optional `+`; years are not animated).
- Every review heading reads "What merchants say about our work."
- Clicking Services or Case studies in the menu opens the page; the hover shows the menu. On touch screens the first
  tap opens the menu and the second follows the link.
- "Book a free call" is the wording everywhere (not "15-min call").
- Smooth, reduced-motion-friendly animations (FAQ open/close, tabs, carousels); respect `prefers-reduced-motion`.
- Accessibility: keyboard navigation for menus, carousels, combo box and modals; focus management; labelled controls.
- Video modal fits inside the screen on small phones in landscape.

## 6. Open items before launch

WhatsApp number; Trustpilot score and link; real review videos and permitted reviews; the design-centre case study
text; agency partnership terms; Mission & Vision sign-off; office address (to be added later); social profile URLs;
the real "merchants we helped" count (the prototype shows 100+ as a placeholder); legal text review; choice of email
service and the monthly newsletter workflow.
