# Xubitar website redesign: design prototype (round 2)

A self-contained HTML prototype of the new xubitar.com, for client review. It follows
`dicussion/website-brief-v4.md` and the client feedback call on 5 Dec 2026
(`dicussion/discussion-update-design.md`). Shopify apps and AI agents lead, green is Shopify’s
own green for Shopify / commerce, and blue appears only where AI is shown.

**Live preview:** https://mamun-xubitar.github.io/xubitar-redesign-prototype/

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
| Case studies & work | `#/case-studies` |
| Case study (×4) | `#/case-studies/<slug>` |
| Project page (portfolio item) | `#/work/<id>` |
| Our Products | `#/products` |
| About | `#/about` |
| Blog (featured post, categories, pagination), article | `#/blog`, `#/blog/<slug>` |
| Careers, job | `#/careers`, `#/careers/<slug>` |
| Contact (one short form) | `#/contact` |
| Privacy, Terms, Cookie settings | `#/privacy`, `#/terms`, `#/cookies` |
| 404 | any unknown link |

"Book a 15-min call" opens a stand-in for the Calendly popup. Videos are a stand-in player until real
videos exist; set a YouTube id in `content.json` → `videos.<key>.yt` and the modal embeds it instead.
Mock-ups are CSS, not screenshots. Numbers, quotes, people, prices and legal text are placeholders
until confirmed (brief §17, §19).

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
v1/                 # previous prototype (v1), still viewable at /v1/
```

Rebuild after editing anything in `_src/`:

```bash
python3 -I _src/build.py
```

## Previous version

The first prototype (15 pages, animated) is kept unchanged in `v1/`:
https://mamun-xubitar.github.io/xubitar-redesign-prototype/v1/start-here.html
