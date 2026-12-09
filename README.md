# Xubitar website redesign: design prototype (round 3)

A self-contained HTML prototype of the new xubitar.com, for client review. It follows
`dicussion/website-brief-v4.md` and the client feedback calls on 5 Dec and 8 Dec 2026
(`dicussion/discussion-update-design.md`). Shopify apps and AI agents lead, green is Shopify’s
own green for Shopify / commerce, and blue appears only where AI is shown.

## What changed in round 5 (client notes, 9 Dec)

- Menu: **About** is now the last item (desktop and mobile).
- Home: the reviews section now comes right after Selected work. The "XPreOrder · Shopify App Store" badge beside the review arrows is removed.
- The blinking dot on the Live chat icon is red with a white ring, so it shows on the green icon (chat menu and contact page).
- Case studies menu shows four cards plus "All case studies" on one row.
- New counter **"Merchants we helped"** (100+, placeholder, `content.json` → `stats.merchants`) replaces "People on the team" (About) and "products we run" (Home, Case studies).
- Contact: reply time is "Within a few hours"; hours are **Monday–Friday** shown in the visitor's own time zone with the zone named (`localHours()` in `_src/js/04-shared.js`). The office address is commented out (here, on About and in the footer) to add back later.
- **Cookie consent bar** at the bottom (in the prototype it shows on every load so it can always be reviewed; the chat button is hidden while it is open): Accept all / Necessary only / Customise, nothing optional pre-ticked. The choice is kept in `localStorage` (`xb-consent`) and shared with the Cookie settings page.
- The old v1 prototype and the GitHub Pages live link are removed.
- New `docs/nextjs-requirements.md`: requirements for the Next.js build and the admin panel, page by page.

## What changed after round 4

- **Single product pages** for XPreOrder and XocialAI (`#/products/xpreorder`, `#/products/xocialai`). The Our Products menu,
  home "Learn more" buttons, About page and the products overview ("View product") now open them directly instead of
  scrolling the overview. Each page has: hero, numbers, who it's for, features, how it works, screens (new storefront and
  post-editor mock-ups), use cases, works with, pricing link, user quotes, FAQ, the other product and a call to action.
  Text lives in `content.json` → `productPages`; the template is `pageProduct()` in `_src/js/10-company.js`.
  Quotes and numbers are placeholders until confirmed; prices are not repeated (they link to the App Store / xocialai.com).
- Contact and job application forms now have placeholders in the Name and Email fields.

## What changed in round 4 (client feedback, 9 Dec)

- Services menu: Shopify order is App, Store, Theme, Migration, Maintenance & Support; the AI overview item is no longer
  listed (the page stays); the right column keeps the case study card and "All services" only.
- New **Our Products** hover menu, like Case studies: a card with a screenshot for each product, then "All products".
- Home order: hero, Built on Shopify, What we do, numbers band, Selected work, then the rest as before.
- Shopify Store Development: a click on the hero plays a client video review; "See our work" has the small play button.
- Every review section is titled "What merchants say about our work."
- Contact: Company, Website and WhatsApp number fields removed; "Email" instead of "Work email"; "Service needed" is
  full width and opens a panel below with a search box and the list.
- Case studies: the big picture at the top of each case study is now one image (laptop, screen and backdrop together,
  `assets/case-<slug>.webp`), not built from page elements. Client feedback at the end is a carousel that slides on its
  own when a case has two or more quotes, and a single static quote when it has one. Quotes are in `CASES[].quotes` in `_src/js/08-cases.js`.
- Chat: the avatar tab is exactly as wide as the Chat button; the blinking dot sits on the corner of the Live chat icon
  (chat menu and contact page).

## What changed in round 3 (client feedback, 8 Dec)

- "Book a 15-min call" is now **"Book a free call"** everywhere, including the booking pop-up and how-it-works step 1.
- Menu: Shopify App Development first, then Maintenance & Support; XocialAI card beside XPreOrder; a "Reviews" link
  that scrolls to the home reviews (hidden at 1180 px and below, kept in the mobile menu).
- Home: the "undefined" text is fixed; an animated numbers band; the video teaser is a client video review;
  a Trustpilot rating slot in the hero; stars on video reviews.
- Service pages: related projects and reviews sit under the hero; related projects hide when there are none;
  monthly plans only on Maintenance & Support, with "Talk to us" buttons; App and Store Development heroes play a video.
- Case studies: only case studies (5), with big numbers on top; each has challenge, approach, what we built,
  results and client feedback. The separate project pages are gone.
- About: "Working since 2021", a new **Mission & Vision** section, team section removed.
- New **For agencies** page (white-label), linked from the footer and mobile menu.
- Contact: searchable "Service needed" list ending in "Others", WhatsApp number and email shown, columns level.
- Chat: a wave on the online dot and a blinking dot on "Live chat".

## What changed in round 2 (client feedback, 5 Dec)

- Wider content area on large screens (1216 → 1312 px container), so 1920 px screens have less empty space at the sides.
- Hero: four cap colour thumbnails that swap the main product image; "Reply within one business day" removed;
  the cursor becomes a play button and a click anywhere outside the buttons opens the video;
  "See our work" has its own small play button (video) while the rest of the button goes to the work page.
- Chat button: support agents’ portraits peek out above it, with "+2" (hover shows the name; they aren’t clickable);
  "Live chat" opens a tawk.to-style window above the page; WhatsApp, tawk.to and email use their real logos.
- Laptop mock-up redrawn (bezel, camera, aluminium deck, thumb scoop, floor shadow).
- Reviews: a slow auto-moving carousel that pauses on hover and can be dragged or moved with arrows, with
  text and video reviews.
- How it works: four full-width steps (1–4) on one line, each with timing, You / We and You get.
- Navigation: hover mega menus (Services: Shopify · AI agents & automation · Behind the scenes, and
  Case studies with project cards), after DigitalSuits. Clicking Services or Case studies opens that page.
  "Our Apps" is now "Our Products"; Blog comes before About.
- Work and Case studies merged into one page: case studies first, then every project with filters.
  Projects without a case study open a short project page.
- Real XPreOrder and XocialAI icons (from the Shopify App Store listing and xocialai.com).
- Smooth motion: FAQ answers, the AI-in-action tabs and panels animate instead of jumping; the video player
  always fits inside the screen, including small phones in landscape.
- Every page now exists (see below). Content lives in `_src/content.json`, standing in for the admin panel.

## Pages

| Page | Link |
|---|---|
| Home | `#/` |
| Services overview | `#/services` |
| Shopify: store development, app development, theme development, migration, maintenance & support (with monthly plans) | `#/services/<slug>` |
| AI: AI agents overview, support bot, shopping agent, call agent, workflow automation (n8n), RAG chatbots | `#/services/<slug>` |
| More: App & API integrations, performance, analytics, custom software | `#/services/<slug>` |
| Case studies | `#/case-studies` |
| Case study (×5) | `#/case-studies/<slug>` (old `#/work/<id>` links redirect) |
| Our Products | `#/products` |
| Product page (×2) | `#/products/xpreorder`, `#/products/xocialai` |
| About | `#/about` |
| For agencies | `#/agencies` |
| Blog (featured post, categories, pagination), article | `#/blog`, `#/blog/<slug>` |
| Careers, job | `#/careers`, `#/careers/<slug>` |
| Contact (one short form) | `#/contact` |
| Privacy, Terms, Cookie settings | `#/privacy`, `#/terms`, `#/cookies` |
| 404 | any unknown link |

"Book a free call" opens a stand-in for the Calendly popup. Videos are a stand-in player until real
videos exist; set a YouTube id in `content.json` → `videos.<key>.yt` and the modal embeds it instead.
Mock-ups are CSS, not screenshots. Numbers, quotes, people, prices and legal text are placeholders
until confirmed (brief §17, §19). Still needed: the WhatsApp number (`contact.whatsapp`), the Trustpilot score
and link (`rating`), real review videos, the design-centre case study text, agency partnership terms, and
sign-off on the Mission & Vision wording.

## Project structure

```
index.html          # the built prototype (one file: CSS, JS, content, images inlined)
_src/shell.html     # HTML shell
_src/styles.css     # design tokens, components, responsive rules
_src/content.json   # site content (services, plans, reviews, team, posts, jobs, legal)
_src/js/*.js        # joined in filename order: core, brand icons, mock-ups, data, shared UI,
                    # home, pillar pages, service template, case studies, chrome, company pages, router
_src/build.py       # bundles _src/ + assets/ into index.html
assets/             # logo, favicon, XPreOrder and XocialAI icons
docs/               # nextjs-requirements.md: what the Next.js build and admin panel must do
```

Rebuild after editing anything in `_src/`:

```bash
python3 -I _src/build.py
```
