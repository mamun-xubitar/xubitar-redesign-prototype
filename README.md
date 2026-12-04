# Xubitar website redesign: design prototype (brief v4)

A self-contained HTML prototype of the new xubitar.com, for client review. It follows
`website-brief-v4.md`: Shopify apps and AI agents lead, green means Shopify / commerce,
blue appears only where AI is shown.

**Live preview:** https://mamun-xubitar.github.io/xubitar-redesign-prototype/

## Pages in this review round

| Page | Link |
|---|---|
| Home (landing page) | `index.html#/` |
| Shopify App & Store Development (service page template) | `index.html#/services/shopify-app-development` |
| AI Agents & Automation | `index.html#/services/ai-agents-automation` |
| Work (portfolio) | `index.html#/work` |
| Case studies (index) | `index.html#/case-studies` |
| Case study: Shopify bundles app | `index.html#/case-studies/bundles-app` |
| Case study: AI product studio | `index.html#/case-studies/ai-product-studio` |
| Case study: Supplier catalogue importer | `index.html#/case-studies/catalogue-importer` |
| Case study: Multi-store order hub | `index.html#/case-studies/order-hub` |

Work is the visual portfolio. Case studies are separate pages that tell one project's
story in depth: problem, what we built, how, results and the client's words (brief §8.3).

Links to pages outside this round (About, Our Apps, other service pages, portfolio item
pages) show a short note instead of navigating. "Book a 15-min call" opens a stand-in for the
Calendly popup. The Chat button shows the live chat / WhatsApp / email menu.

Portfolio images are CSS mock-ups, not real screenshots. Numbers, quotes, support plan
prices and case study results are placeholders until confirmed (brief §17, §19).

## Project structure

```
index.html        # the built prototype (one file: CSS, JS, logo and favicon inlined)
_src/shell.html   # HTML shell
_src/styles.css   # design tokens, components, responsive rules
_src/app.js       # content, mock-ups, pages, hash router, interactions
_src/build.py     # bundles _src/ + assets/ into index.html
assets/           # logo, favicon
v1/               # previous prototype (v1), still viewable at /v1/
```

Rebuild after editing anything in `_src/`:

```bash
python3 -I _src/build.py
```

## Previous version

The first prototype (15 pages, animated) is kept unchanged in `v1/`:
https://mamun-xubitar.github.io/xubitar-redesign-prototype/v1/start-here.html
