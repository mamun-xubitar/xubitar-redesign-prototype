# Xubitar Website Redesign: Project Brief

**4 Dec 2026.** Based on the redesign discussion with the client and the business team (`files/discussion.md`). Section 2 maps every point of the discussion to a decision in this brief.

**Tags used in this brief**
- **[REAL]** comes from our projects or a live page.
- **[DECIDED]** was decided in the discussion or by the owner.
- **[PROPOSED]** is our recommendation. It needs approval (see section 19).
- **[DUMMY]** is a placeholder. Never publish a [DUMMY] item as fact. Replace it with confirmed data before launch.

---

## 1. Goal

Design and build a new, professional Xubitar website. It is made for one business purpose: turn Shopify merchants (and later other businesses) into enquiries.

The site must:

1. **Say in five seconds what we do.** We build Shopify apps and custom Shopify solutions, and we add AI to stores and businesses.
2. **Show it, not tell it.** Visuals and real work (portfolio) carry the message. Long text does not.
3. **Make contact effortless.** Every page offers a 15-minute call, WhatsApp, live chat and email.
4. **Stay fast and clean.** Minimal, professional and quick to load. Our own site must pass the standard we sell.

The current website was made only so that "we have a website". It was not built to convert. **Nothing from it is reused except the logo and the favicon** (`files/assets/xubitar-logo.png`, `files/assets/favicon.ico`) [DECIDED].

---

## 2. Requirements from the discussion (traceability)

| # | Requirement (discussion) | Decision in this brief | Section |
|---|---|---|---|
| 1 | Services discussed: custom Shopify dev, custom software, performance optimisation, internationalisation, app & API integration, analytics & reporting | Kept as the service list, minus internationalisation | 5 |
| 2 | Internationalisation not needed as a separate service (easy in Shopify) | Listed as a capability inside Shopify development (Shopify Markets setup) | 5, 9.1 |
| 3 | Main focus: Shopify apps and AI integration | Two pillars lead the hero, the nav order and the homepage | 5, 7 |
| 4 | AI types: AI bot, in-store AI agent, AI call agent | Three named AI offers on the AI page and the homepage | 9.2 |
| 5 | AI beyond Shopify: n8n automation, RAG chatbots, other sectors | The AI page has two tracks: "For Shopify stores" and "For any business" | 9.2 |
| 6 | Reach Shopify clients first (they have budget); keep many services so clients don't leave | Narrow front door (Shopify), wide back room (all services) | 3 |
| 7 | Narrow niche converts better; after outreach the visitor must not lose context or get confused | Outreach landing pages that repeat the outreach message, plus UTM tracking | 3.2, 18 |
| 8 | Brand colour targets Shopify on the hero and interface, even though the logo has no colour; AI must also be visible | Commerce green + AI blue colour system; AI shown through product visuals | 6.2 |
| 9 | Minimal, professional, visual. No long text, no heavy pages | One idea per section, text limits | 6.1 |
| 10 | Simple, classic animation; no heavy effects; must not look over-engineered | Animation rules and performance budget | 6.4, 6.5 |
| 11 | Fresh redesign, no old layout, scrolls or buttons; start with placeholders | Fresh design; build with clearly marked placeholders first | 1, 18 |
| 12 | Careers moves down | Careers in the footer only (URL `/career` stays) | 7.2 |
| 13 | Footer: social links and blog (blog can sit in the footer even before it exists) | Footer layout | 7.2 |
| 14 | Clean navbar; service sub-pages with details and relevant images | Simple nav; service page template with images | 7.1, 8.1 |
| 15 | Mega menu vs links under services / case study links | No mega menu. A simple Services dropdown. Case study links at the bottom of each service page and in the footer. | 7.1, 7.2 |
| 16 | "How it works" steps 1–2 were unclear; research and suggest | New 4-step process with what the client does and gets at each step | 11 |
| 17 | Portfolio = delivered work; case study = problem → solution. Portfolio is more useful. | Portfolio near the top and in the nav; one case study per service lower down | 10 |
| 18 | Portfolio images: some raw, some designed (device mockups) | Image rules for portfolio items | 10.3 |
| 19 | Easy contact: WhatsApp (also on the contact page), live chat (tawk.to), email | Contact channels | 12 |
| 20 | "Book a demo" / "Book a call" button; Calendly or a 15-minute scheduling tool | "Book a 15-min call" as the main CTA, Calendly popup | 12 |
| 21 | Competitor research (sites and marketplace profiles) | Shortlist and output format | 16.1 |
| 22 | AIO (AI engine optimisation): is a blog enough? Research the strategy | AIO research plan and starting hypotheses | 16.2 |
| 23 | Social: LinkedIn, Facebook, Instagram, X | Footer icons, `sameAs` structured data | 16.3 |

---

## 3. Business context and niche strategy

### 3.1 Narrow front door, wide back room

- **Who we chase first:** Shopify merchants. Many businesses with a real budget sell on Shopify, so this is where we look for clients first [DECIDED].
- **What we lead with:** Shopify apps and custom Shopify work, plus AI for the store (chat bot, shopping agent, call agent).
- **What sits behind it:** integrations, performance, analytics, custom software and AI automation for any business. A client who comes for one thing can stay for the rest, so they don't need to go elsewhere [DECIDED].

On the site this means:
- The **homepage, hero and first nav items speak to Shopify merchants only.** One audience and one clear promise.
- Supporting services appear as a compact row on the homepage and in full on `/services`. They never compete with the two pillars for attention.
- Non-Shopify AI work (n8n, RAG chatbots) lives on the AI page under "For any business", so other sectors have a place without blurring the homepage.

### 3.2 Outreach must land in context

When we contact a prospect (email, LinkedIn, Upwork, WhatsApp), the page they open must continue the same conversation:
- Every outreach campaign links to a **matching page**: the right service page, or a short landing page made for that campaign (for example `/lp/shopify-ai-chat`).
- The landing page repeats the outreach promise in its headline, shows one or two relevant portfolio items, and has **one CTA** (book a 15-minute call). Navigation is reduced to the logo and the CTA.
- Every link carries UTM parameters, so each enquiry is tracked back to its campaign (section 13).

### 3.3 Market notes (internal, keep off the public site)

- Agencies that only sell "coding" are under pressure. Clients buy results: more sales, less manual work, fewer broken things.
- Shopify keeps moving custom logic to apps, Functions and extensions (section 9.1). That creates steady app work.
- Shopify now offers merchants a no-code AI chat (the **Inbox agent** in Shopify Inbox) [REAL, see sources]. Our AI offer must therefore be **custom**: connected to the store's own data and systems, able to take actions, on more channels (WhatsApp, phone), and with human handoff. A basic FAQ bot alone is not a strong offer.

---

## 4. Target audience

| Persona | What they need | What makes them choose us |
|---|---|---|
| **Shopify store owner / ecommerce manager** (primary) | A feature no app provides, apps and systems that work together, a faster store, help with customer questions | Real Shopify work they can see (portfolio, XPreOrder), a clear scope and price, a fast reply |
| **Growing Shopify brand / high-end merchant** | Custom apps, ERP/3PL integrations, AI support and shopping assistants, reporting | Proof with similar stores, reliability, one responsible owner |
| **Business outside Shopify** (secondary) | Automate repetitive work, a chatbot trained on their documents, an AI phone receptionist | Clear examples, a short demo, predictable cost |
| **Agency** (later) | A dependable white-label Shopify and AI partner | Clean handoffs, NDA. Parked for now (section 19). |

**Good-fit signs** (for the enquiry form and the first call): live store or business, a specific problem, access to the decision-maker, willingness to discuss budget and timing.

---

## 5. Positioning and services

**Main message [PROPOSED]:**
> We build custom Shopify apps and add AI that sells, supports and answers calls for your store.

### 5.1 Service structure

**Pillar 1: Shopify App & Store Development** (lead)
Custom and public Shopify apps, Functions and checkout extensions, custom theme work, store features, internationalisation through Shopify Markets (as a capability, not a separate service), ongoing support plans.

**Pillar 2: AI Agents & Automation** (lead)
- **AI support bot:** answers questions about products, orders and policies, around the clock, and hands off to a person.
- **In-store AI shopping agent:** helps shoppers find products, compare them and add them to the cart.
- **AI call agent:** answers incoming phone calls (order status, opening hours, FAQs) and forwards to a person when needed.
- **For any business:** n8n workflow automation, RAG chatbots trained on company documents, AI steps in existing processes.

**Supporting services** (compact on the homepage, full pages under `/services`)
3. **App & API Integrations:** ERP, CRM, 3PL, payment and marketplace connections, webhooks, GraphQL.
4. **Performance Optimisation:** store speed, Core Web Vitals, app and script clean-up.
5. **Analytics & Reporting:** GA4 and server-side tracking, dashboards, automated reports.
6. **Custom Software:** web apps, internal tools, admin dashboards, MVPs.

**Removed or parked**
- **Internationalisation:** removed as a separate service [DECIDED]. It is mentioned inside pillar 1.
- **SEO & AI Search Visibility:** not part of the service list. Parked until the owner confirms (section 19). AIO stays as research for **our own** site (section 16.2).
- **Shopify Technical Support & Maintenance:** offered as "Ongoing support" plans on the Shopify page, not a separate nav item [PROPOSED].
- **For agencies page:** parked for launch [PROPOSED].

### 5.2 Hero copy (draft) [PROPOSED]

- **Headline:** *Shopify apps and AI agents, built for your store.*
- **Sub-headline:** *We build custom Shopify apps and integrations, and add AI that answers shoppers, picks up calls and takes busywork off your team.*
- **Buttons:** **Book a 15-min call** (primary) · **See our work** (secondary)
- Alternative headline to test: *Custom Shopify apps. AI that sells and supports.*

---

## 6. Design direction

### 6.1 Principles

- **Fresh and professional.** Designed from scratch to a professional agency standard. Only the logo and favicon come from the current site [DECIDED].
- **Visual first.** Each section is one idea: a short headline, one or two lines of text, and a visual (product UI, portfolio image, diagram). Details go on inner pages.
- **Text limits (guideline):** hero sub-headline ≤ 25 words; section intro ≤ 30 words; card text ≤ 20 words.
- **The visitor should understand what we do from the visuals alone,** even without reading.
- **Not "made by AI".** No swoosh lines under headlines, gradient blobs, glowing orbs, sparkles, robot heads or "AI brain" stock art. Show AI through **real interfaces** instead: a chat window answering a shopper, a call card showing "AI answered · order status sent", a workflow line between tools.
- **Accessible:** WCAG 2.2 AA.

### 6.2 Colour [PROPOSED, to be approved]

The logo stays black. The site carries the colour [DECIDED]. The colour system has two meanings, one per pillar:

| Token | Value | Use | Contrast on white |
|---|---|---|---|
| Ink | `#0B0C0F` | Text, logo, dark sections | 19:1 |
| Paper | `#FFFFFF` | Background | |
| Surface | `#F5F7F4` | Alternate sections, cards | |
| **Commerce green** (primary) | `#0D6B4F` | Main CTAs, links, Shopify elements, hero accents | ~6.5:1 |
| Green tint | `#E7F3EE` | Badges, highlighted cards | |
| **AI blue** (secondary) | `#2950FF` | AI elements only: chat bubbles, agent indicators, AI section accents | ~5.7:1 |
| Blue tint | `#EBEFFF` | AI card backgrounds | |

Rules:
- Green signals Shopify and commerce. It is **our own green**, not Shopify's brand green (`#95BF47`) or its admin green (`#008060`). The site must not look like a Shopify page or suggest a partnership we don't have. Use a Shopify logo only in line with Shopify's brand guidelines.
- Blue appears **only** where AI is shown, so visitors learn "blue = AI" without being told.
- No gradients as decoration. At most one accent colour per section.

### 6.3 Typography

- **Geist** (already in the stack) for headings and body, with Inter / system fonts as fallback. Self-hosted through `next/font`.
- Large, confident headings with tight leading. Body at 16–18 px.

### 6.4 Animation (simple and classic)

Allowed:
- Fade and rise on scroll (the existing `fadeUp` and `stagger` presets in `lib/motion/presets.ts`), once per element.
- Hover states on cards, buttons and portfolio images (slight lift or zoom, ≤ 200 ms).
- **One** signature motion in the hero: chat messages and a call card appearing in sequence on the store mockup (CSS / Motion, no video).
- A thin animated line on the "How it works" steps.

Not allowed: 3D or WebGL, particles, cursor-following effects, scroll-jacking, word-by-word headline reveals, auto-playing heavy video, Lottie files over 50 KB, anything over 600 ms.

Rules: animate only `transform` and `opacity`; respect `prefers-reduced-motion` (all motion off); content is readable before any animation runs. Keep Lenis smooth scrolling only if it doesn't hurt INP; otherwise remove it.

### 6.5 Performance budget (mobile, 75th percentile)

- LCP < 2.5 s, INP < 200 ms, CLS < 0.1 (Core Web Vitals).
- Homepage JavaScript ≤ 150 KB gzipped **before** third-party widgets.
- Images: `next/image`, AVIF/WebP, explicit sizes. The hero image or visual must not be lazy-loaded.
- **Third-party scripts (tawk.to, Calendly, analytics) load only after user interaction or when the browser is idle** (section 12.3). They must never block the first render.

---

## 7. Site structure

### 7.1 Navigation (clean, no mega menu) [PROPOSED]

```
[Logo]   Services ▾   AI Agents   Work   Our Apps   About        [Book a 15-min call]
```

- **Services ▾:** a simple dropdown list (no images, no columns): Shopify App & Store Development · AI Agents & Automation · App & API Integrations · Performance Optimisation · Analytics & Reporting · Custom Software · All services.
- **AI Agents:** a direct link to the AI pillar page, so AI is visible in the nav.
- **Work:** the portfolio (and case studies).
- **Our Apps:** XPreOrder and XocialAI.
- **Contact** is reached through the CTA button, the footer and the floating chat / WhatsApp buttons.
- Mobile: a full-screen menu with the same items and the CTA pinned at the bottom.

### 7.2 Footer

| Column | Links |
|---|---|
| Services | All six services |
| Case studies | One link per service (section 10.4) |
| Company | About · Careers · Blog (shown once the blog has posts) · Contact |
| Contact | Email · WhatsApp · Book a call · Office address |
| Legal | Privacy policy · Terms · Cookie settings |

Bottom row: logo, short tagline, social icons (LinkedIn, Facebook, Instagram, X) and ©.

### 7.3 Sitemap

| Page | URL | Launch |
|---|---|---|
| Home | `/` | Yes |
| Services overview | `/services` | Yes |
| Service pages (×6) | `/services/<slug>` | Yes |
| AI Agents (pillar page) | `/services/ai-agents-automation`, with `/ai` redirecting to it | Yes |
| Work: portfolio and case studies | `/work` | Yes |
| Portfolio item / case study detail | `/work/<slug>` | Yes |
| Our Apps | `/apps` | Yes |
| About | `/about` | Yes |
| Contact | `/contact` | Yes (already exists) |
| Careers | `/career` (keep the current URL) | Yes (already exists; footer only) |
| Privacy, Terms | `/privacy`, `/terms` | Yes |
| Outreach landing pages | `/lp/<campaign>` | After launch |
| Blog | `/blog` | Phase 2 (section 15) |
| For agencies | `/agencies` | Parked |

### 7.4 Homepage section order (each section short)

1. **Hero:** headline, sub-headline, two buttons. Visual: a simple store mockup with an AI chat answering a shopper and an "incoming call answered by AI" card (section 6.4).
2. **Proof strip:** one line. Platforms we build on, XPreOrder's App Store rating, 2–3 verified numbers (only once they are confirmed).
3. **Selected work:** 6 portfolio tiles (image + one line + service tag) → "See all work". Placed high on purpose [DECIDED].
4. **What we do:** two large pillar cards (Shopify apps & development · AI agents & automation) and one row of four small supporting-service links.
5. **AI in action:** three tabs (Support bot · Shopping agent · Call agent). Each tab has one simple looping visual and three short bullets.
6. **How it works:** 4 steps (section 11).
7. **Built by Xubitar:** XPreOrder and XocialAI as proof that we build and run our own products.
8. **What clients say:** 2–3 real quotes. Hide the section until real quotes exist.
9. **Final CTA:** "Tell us what your store needs." Book a 15-min call · WhatsApp · Email.

---

## 8. Templates

### 8.1 Service page

1. **Hero:** who it is for, the result, one relevant image (project screenshot or mockup), CTA.
2. **Problems we solve:** 3–4 short situations the visitor recognises.
3. **What we build:** 4–8 offers as cards with icons. No long text.
4. **Work:** 2–3 portfolio items from this service (images).
5. **Case study:** **one** case study for this service (section 10.4), shown as a short problem → solution → result block linking to the full case study.
6. **How it works** (the shared 4 steps) + the reliability practices for this service.
7. **Tools and platforms** (logo row).
8. **FAQs:** 4–6 questions, written for visitors and AI answers.
9. **CTA:** book a call, WhatsApp.

### 8.2 Portfolio item

- Cover image (device mockup) + 2–4 raw screenshots, or a short muted video loop
- Client type (name only with permission), industry, country
- Service tags
- One-line summary of what was delivered
- Live link (store, app listing) if allowed
- Link to the full case study if there is one

### 8.3 Case study

- Client (name and logo only with permission; otherwise for example "Australian headwear brand")
- Industry and service
- The problem (in the client's words)
- What we built and which tools we used
- Timeline
- Results (verified numbers only)
- Client quote
- Related service + CTA

---

## 9. Services content

### 9.1 Shopify App & Store Development (pillar 1)

**Intro:** When Shopify and existing apps can't do what your business needs, we build it: custom apps, checkout logic, integrations and store features, made to keep working through Shopify's updates.

**What we build**
- Custom (private) and public Shopify apps (we build and run our own: XPreOrder)
- Shopify Functions and Checkout / Customer Account extensions (discounts, shipping and payment rules, bundles)
- Theme app extensions and custom Online Store 2.0 theme work
- Preorder, bundle, subscription and B2B features
- International selling setup with Shopify Markets (currencies, languages, domains): a capability, not a separate service
- Migration of logic lost in Shopify's 2026 cut-offs (Scripts, checkout.liquid, Additional Scripts) to Functions and extensions
- **Ongoing support plans:** monthly hours, bug fixes, API version upgrades, app maintenance [PROPOSED; plan names and prices: section 19]

**Why now (short trend notes for the page)**
- Shopify Scripts stopped running on 30 June 2026, and checkout.liquid and Additional Scripts ended by 26 August 2026. Custom logic now lives in Functions and extensions.
- The Admin API is GraphQL-first: REST has been legacy since October 2024, and new public apps must use GraphQL (since April 2025).
- Shopify releases a new API version every quarter and supports each one for at least 12 months, so custom apps need regular upkeep.

**Proof:** XPreOrder (public App Store app, rating), the bundles app case study (Appendix A.4).

**CTA:** Book a 15-min call about your store.

### 9.2 AI Agents & Automation (pillar 2)

**Intro:** We add AI that does real work for your business: it answers customers, helps shoppers buy and picks up the phone, connected to your own data and with a person in control.

**For Shopify stores**
| Offer | What it does | Connected to |
|---|---|---|
| **AI support bot** | Answers questions about products, shipping, returns and order status, 24/7. Hands off to a person when needed. | Store catalogue, policies, order data, helpdesk |
| **In-store AI shopping agent** | Helps shoppers find and compare products, answers sizing and fit questions, adds items to the cart | Shopify's agent tools (Storefront Catalog, Cart and Checkout MCP / UCP), the store's own data |
| **AI call agent** | Answers incoming calls: order status, opening hours, FAQs. Takes messages and forwards to a person. | Phone number, order data, team calendar or inbox |

**For any business**
- n8n workflow automation (leads, CRM, email, reports), built on the client's own n8n by default
- RAG chatbots: an assistant trained on your documents, help centre or policies
- AI steps added to existing processes (sorting emails, drafting replies, extracting data) with human approval

**Why custom (versus built-in tools):** Shopify already offers a no-code chat agent in Shopify Inbox. We build when a store needs more: its own data sources (ERP, helpdesk, PDFs), real actions, WhatsApp and phone channels, its brand voice, reporting and human handoff.

**How we keep it safe and reliable**
- The bot always **says it is an AI** and offers a person (EU AI Act Article 50 transparency rules).
- Answers come from approved sources. Prices, discounts and promises follow fixed rules (businesses can be held to what their bot says, for example Moffatt v Air Canada, 2024).
- Call agent: says it is an AI at the start of the call and follows the call-recording consent rules of the client's country or state. **Outbound** AI calls in the US need the called person's prior express consent under the TCPA (FCC ruling 24-17, February 2024). At launch we offer **inbound** call agents only [PROPOSED].
- Logs, monitoring, failure alerts, testing with real data, documentation. Client data is not used to train AI models.

**Proof needed:** we have a real AI content project (Appendix A.3) but no published chat, shopping or call agent yet. **Build a demo agent on a development store** and show it on this page (section 19, Q8).

**CTA:** Book a 15-min AI demo.

### 9.3 App & API Integrations
Connect Shopify and business systems so data moves without copy-paste: ERP, CRM, 3PL / fulfilment, accounting, marketplaces, payment providers; webhooks and GraphQL; multi-store sync. Proof: Appendix A.2.

### 9.4 Performance Optimisation
Faster stores that convert better: Core Web Vitals audit, theme and app-script clean-up, image and font optimisation, removal of unused apps, before/after speed report. Proof: **no case study yet** [DUMMY; section 19].

### 9.5 Analytics & Reporting
Know what works: GA4 and Shopify analytics setup, server-side / pixel tracking that survives checkout changes, dashboards (Looker Studio or custom) and automated weekly reports. Proof: **no case study yet** [DUMMY; section 19].

### 9.6 Custom Software
Web apps and internal tools built around how your team works: operations dashboards, order and catalogue systems, customer portals, MVPs. Proof: Appendix A.1.

---

## 10. Portfolio and case studies

### 10.1 The difference [DECIDED]
- **Portfolio** = work we delivered, shown visually. It decides whether a visitor stays, so it comes **first**: high on the homepage and in the nav ("Work").
- **Case study** = the client's problem, our solution and the result. **One per service** is enough. Shown lower on service pages and in the footer.

### 10.2 Portfolio list (launch)
| Item | Service tags | Images available |
|---|---|---|
| XPreOrder (our app) | Shopify App | App Store listing, admin and storefront screenshots [REAL] |
| XocialAI (our product) | AI | Product UI [REAL] |
| Bundles & quantity-break app (A.4) | Shopify App | Admin and storefront screenshots (permission needed) |
| AI product image and copy studio (A.3) | AI, Shopify | Before/after product pages (permission needed) |
| Multi-store order hub (A.1) | Custom Software, Integrations | Dashboard screenshots (anonymise) |
| Supplier catalogue importer (A.2) | Integrations | Admin screenshots (anonymise) |
| Custom apparel design centre (A.5) | Custom Software | Wizard and editor screenshots |
| Email campaign manager (A.6) | Custom Software | Only after the consent check |
| Demo AI store agent (to build) | AI | Demo store recording |

The lead research pipeline (A.7) is **not** shown in the portfolio until the legal review is done.

### 10.3 Portfolio image rules
- **Two kinds per item** [DECIDED]: one **designed cover** (laptop / phone device mockup with the same angle, background and shadow for every item) and **2–4 raw screenshots** (real UI, cropped to what matters).
- Same aspect ratio for all cards (16:10 for covers). Consistent background tone (Surface `#F5F7F4`).
- Short muted loops (MP4/WebM, ≤ 2 MB, with a poster image) for interactive work such as agents, wizards and bundles.
- **Hide client and customer data** (names, emails, order numbers) before publishing. Get client permission for named work.
- Make our own device frames in Figma, or check the licence of any mockup kit before using it.
- AVIF/WebP through `next/image`, alt text on every image.

### 10.4 One case study per service
| Service | Case study | Status |
|---|---|---|
| Shopify App & Store Development | A.4 Bundles & quantity-break app | Draft; results [DUMMY] |
| AI Agents & Automation | A.3 AI product images and SEO copy (until an agent case exists) | Draft; results [DUMMY] |
| App & API Integrations | A.2 Supplier catalogue upload | Draft; results [DUMMY] |
| Performance Optimisation | None yet | **Missing** |
| Analytics & Reporting | None yet | **Missing** |
| Custom Software | A.1 Multi-store order hub | Draft; results [DUMMY] |

---

## 11. How it works

Each step says **what you do → what we do → what you get**, and the first two steps are concrete and low-commitment [PROPOSED]:

| Step | You | We | You get |
|---|---|---|---|
| **1. 15-minute call** | Tell us what's slowing your store or team down | Ask questions, check fit | A straight answer on whether we can help |
| **2. Plan & fixed quote** | Review the plan | Write the scope, timeline and price | A written plan and fixed quote within 2 business days [DUMMY timing] |
| **3. Build & weekly demos** | Give feedback each week | Build, test with real data, show progress | Working software you see every week |
| **4. Launch & support** | Go live | Monitor, fix, document, train | A handover, documentation and an optional support plan |

Design: four steps in a row (a vertical list on mobile), connected by a thin line that draws once on scroll. No sticky or parallax effects.

---

## 12. Contact, booking and chat

### 12.1 Channels (on every page) [DECIDED]
- **Book a 15-min call** (main CTA): opens a **Calendly** popup with a 15-minute "Intro call" event. A short question on the booking form asks "What do you need help with?"
- **WhatsApp:** a floating button and a link on the contact page (`wa.me/<number>` with a prefilled message). It's just a link, so it adds no script.
- **Live chat:** **tawk.to** widget (free, human agents, mobile app for the team).
- **Email:** support@xubitar.com [REAL].
- **Contact form:** the existing `/api/contact` pipeline (Zod → Turnstile → SES), extended with the fields in section 13.

### 12.2 Contact page layout
Left: the form. Right: a "Book a call" card, a WhatsApp button, email, office address and the team's working hours (Sunday–Thursday, 10:00–19:00 Dhaka time [DUMMY]). Under that: "We reply within one business day" [DUMMY until confirmed].

### 12.3 Keeping widgets fast
- tawk.to and Calendly scripts **do not load on page load.** Show a lightweight placeholder button; load the real script on first click (or after the browser is idle, for chat).
- WhatsApp is a plain link.
- Only one floating element on mobile: a single "Chat" button that opens a small menu (Live chat · WhatsApp), so it doesn't cover content.

### 12.4 Our own AI bot (later)
Our own AI bot (Toki) is the best live demo of our "AI support bot" service. Plan [PROPOSED]: launch with tawk.to; then add our own AI bot with human handoff once the demo agent is built. Its rules: it says it is an AI, gives only approved price wording, never commits to prices, deadlines or discounts, and chat transcripts are covered in the privacy policy.

---

## 13. Enquiry form and lead tracking

Short, two steps:
1. Name, work email, company, website / Shopify store URL
2. Service needed (the six services + "Not sure"), what you need (free text), budget range, timing; optional WhatsApp number

After submitting: a confirmation message, what happens next, and a "Book a 15-min call now" button.

Track the source of every enquiry: UTM campaign (outreach), page, channel (form, chat, WhatsApp, call booking, email). Store the source with the submission so we know which outreach and which pages bring real clients.

---

## 14. Our apps (proof)

### XPreOrder ([apps.shopify.com/xpreorder](https://apps.shopify.com/xpreorder)) [REAL]
A public Shopify app for preorders (deposits, partial payments, countdowns, email updates, multi-language). On `/apps`: screenshots or a short demo, the live App Store rating (5.0 from 2 reviews on 26 Nov 2026), "Install on Shopify" and a link to the listing for current prices. **This is the strongest proof for pillar 1:** "we build and run our own public Shopify app." Don't show a "Built for Shopify" badge until the app has earned it.

### XocialAI ([xocialai.com](https://xocialai.com/)) [REAL]
An AI social media manager that writes, designs and schedules posts on all major networks, with an optional approval step. Proof for pillar 2: "we run our own AI product." Link to xocialai.com for prices.

---

## 15. Blog and admin panel (phase 2)

The blog is not part of the launch:
- **Launch:** no blog in the nav. The footer "Blog" link appears once the first 3 posts are published [PROPOSED].
- **Build:** fully custom inside this Next.js app and the existing `/admin` (no third-party CMS) [DECIDED 27 Nov 2026]: posts, revisions, categories, tags, authors, media, redirects, roles (Admin / Editor / Author), statuses (Draft, In review, Scheduled, Published, Archived), SEO fields, scheduled publishing (needs a job runner), on-demand revalidation, images in S3-compatible storage, `sitemap.xml`, RSS, Article and Breadcrumb JSON-LD, 301 redirects when a URL changes.
- **Starting categories:** Shopify Apps · AI Agents & Automation · Integrations · Performance & Analytics · Company news.
- **Phase 2+:** the same admin also manages portfolio items, case studies and reviews, so new work can be added without a developer.

---

## 16. Research

### 16.1 Competitor review (before hi-fi design)
Review 8 sites from `files/competitor-list.md` and their marketplace profiles (Upwork, Clutch, Shopify Partner Directory):
- **Shopify agencies:** Swanky, Eastside Co, Charle, Praella
- **Local Shopify:** SolverCircle, ZAAG Systems
- **AI / automation:** Makeitfuture, Orix Automation
- **Portfolio presentation:** Mass Creations ("Our work"), Liquify Design

For each one, note: hero message, nav items, how the portfolio and case studies are shown, CTA wording and booking tool, contact channels, page length, colour and animation use, and what they win on marketplaces (services, prices, reviews).
**Output:** one comparison table + "use / avoid" list, added to `files/` as `competitor-review.md`.

### 16.2 AIO (AI engine optimisation): research plan
Question from the discussion: is a blog enough to show up in AI search (ChatGPT, Perplexity, Gemini, Google AI Overviews)? **Working answer: no.** A blog helps, but AI answers also rely on clear facts about the company and on what other sites say about it.

Starting hypotheses (to verify, not promises):
1. **Clear, quotable service pages:** who it is for, what we build, typical timeline, "from" pricing if approved, FAQs. AI tools quote specific facts more readily than slogans.
2. **Consistent company facts everywhere:** the same name, description, services and location on the site, LinkedIn, Clutch, GoodFirms, Upwork and the Shopify App Store partner page.
3. **Third-party proof:** reviews on Clutch / Google / Upwork, mentions in directories and articles, App Store reviews for XPreOrder.
4. **Structured data:** `Organization` (with `sameAs` to social profiles), `Service`, `SoftwareApplication` (our apps), `BreadcrumbList`, `Article` (blog).
5. **Crawlability:** server-rendered pages, `sitemap.xml`, and a decision on AI crawlers in `robots.txt` (allow search crawlers such as OAI-SearchBot and PerplexityBot).
6. **Google:** Google says AI Overviews and AI Mode need no special optimisation and no llms.txt. Sound SEO is the base.

**Measurement:** each month, ask ChatGPT, Perplexity and Gemini 10 fixed prompts (for example "Shopify app development agency Bangladesh", "custom AI shopping assistant for Shopify") and record whether Xubitar appears. Track referral traffic from chatgpt.com, perplexity.ai and gemini.google.com in analytics.
**Output:** `files/aio-strategy.md` with findings and a 90-day action list.

### 16.3 Social media [DECIDED]
LinkedIn (main B2B channel), Facebook, Instagram, X. Icons in the footer, `sameAs` in structured data, a branded Open Graph image for every page. Profile URLs [DUMMY].

---

## 17. Proof and content rules

- Get client permission before showing names, logos, screenshots or results.
- Use verified numbers only. Never invent or round up results.
- No badges we don't hold (we have a Shopify Partner account; we are not a listed Shopify Partner, Plus Partner or n8n partner) [REAL, confirm].
- Testimonials must be real and permitted (FTC fake-review rule, UK DMCC Act).
- Plain language, short sentences, no jargon without explanation.
- Privacy policy covers forms, chat transcripts, call recordings (AI call agent demo) and analytics; a cookie banner with "reject non-essential" as an equal choice.
- Data handling note: a Data Processing Agreement for clients whose customer data passes through our automations, a sub-processor list, and "client data is not used to train AI models".

---

## 18. Work plan

| Phase | What | Output | Depends on |
|---|---|---|---|
| **0. Decisions & research** (week 1) | Answer the open questions (section 19); competitor review (16.1); AIO research (16.2); collect portfolio assets and permissions | Approved decisions, `competitor-review.md`, `aio-strategy.md`, asset folder | Owner, team |
| **1. Design system & wireframes** (week 1–2) | Colour, type, spacing tokens; components (nav, buttons, cards, portfolio tile, step list, CTA band, footer); low-fi wireframes: home, service page, AI page, work, contact | Style guide, wireframes for review | Phase 0 colour decision |
| **2. Hi-fi design + build with placeholders** (week 2–4) | Build directly in this Next.js repo following `ARCHITECTURE.md`. Clearly marked placeholders (text, images, numbers). | Working pages on a preview URL | Phase 1 |
| **3. Integrations** (week 4) | Calendly popup, tawk.to (lazy), WhatsApp link, contact form fields + source tracking, analytics with consent, JSON-LD, sitemap, OG images | Everything clickable end to end | Accounts (Q6, Q7) |
| **4. Content & proof** (week 4–5) | Replace placeholders with approved copy, mockups and screenshots; demo AI agent recording | No [DUMMY] left on public pages | Permissions, demo agent |
| **5. QA & launch** (week 5–6) | Core Web Vitals on mobile, WCAG 2.2 AA check, cross-browser and device testing, redirects for removed URLs, Search Console | Launch | |
| **6. After launch** | Outreach landing pages (`/lp/*`), blog + admin, own AI chat bot, missing case studies, monthly AIO checks | | |

**Build notes for phase 2** (follow `ARCHITECTURE.md`):
- New feature folders: `features/portfolio`, `features/case-studies`, `features/process`, `features/ai-showcase`, `features/testimonials`, `features/cta`, each with `components/` and a `<name>.data.ts`. Replace the current `hero`, `services`, `products`, `about`, `navigation` and `footer` content and design (nothing visual carries over).
- Service pages: `app/(marketing)/services/[slug]/page.tsx`, fed from `services.data.ts`, with `generateStaticParams` and per-page `Metadata`.
- Work: `app/(marketing)/work/page.tsx` + `work/[slug]/page.tsx`.
- Keep the existing `career`, `contact`, `login` and `(admin)` routes working.
- Read the Next.js 16 docs in `node_modules/next/dist/docs/` before writing route or metadata code.
- Mark placeholders in data files with a `placeholder: true` flag, so a check can block launch while any are left.

---

## 19. Open questions (decisions needed)

| # | Question | Recommendation |
|---|---|---|
| Q1 | Keep **SEO & AI Search** as a service? It wasn't in the discussion's list. | Park it; use AIO for our own site only. |
| Q2 | Shopify **support & maintenance** as plans on the Shopify page (not its own nav item)? | Yes. Confirm plan names, hours and prices [DUMMY]. |
| Q3 | Does "focus on Shopify apps" mean building apps for clients, selling our own apps, or both? | Both: the service is app development, and XPreOrder is the proof. |
| Q4 | **For agencies** page at launch? | Park it; add it later as a landing page. |
| Q5 | Live chat: **tawk.to** at launch, our own AI bot later? | Yes. |
| Q6 | Calendly account owner, event name and availability (15 minutes) | Owner to set up; we need the link. |
| Q7 | WhatsApp business number | Needed before phase 3. |
| Q8 | Build a **demo AI agent** (support bot + shopping agent, and if possible a call agent) on a development store as proof? | Yes, within the first 3 weeks; it's the main proof for pillar 2. |
| Q9 | Case studies for **Performance** and **Analytics** | Pick a past project or run a small audit project to document. |
| Q10 | Client permissions for portfolio images and names (A.1–A.6) | Ask now; publish anonymised until approved. |
| Q11 | Approve the **colour system** (commerce green + AI blue) | Review in phase 1 with two variants. |
| Q12 | Show **"from" prices** on the site? | Not at launch; discuss on the call. Revisit after 3 months. |
| Q13 | Company numbers (years, projects, clients, countries, team size) | All still [DUMMY]. Hide the stats until verified. |
| Q14 | Social profile URLs and office address/phone | Needed before launch. |
| Q15 | Inbound-only call agent at launch (no outbound AI calls) | Yes (TCPA consent rules for outbound). |

---

## 20. Sources

- Shopify agentic commerce and Storefront MCP migration (Storefront MCP's catalog and cart tools removed; use Shop MCP or UCP; Inbox agent for no-code chat): https://shopify.dev/docs/apps/build/storefront-mcp/build-storefront-ai-agent and https://shopify.dev/docs/agents
- Shopify Storefront Catalog MCP: https://shopify.dev/docs/agents/catalog/storefront-catalog
- FCC ruling on AI-generated voices under the TCPA (FCC 24-17, February 2024): https://www.fcc.gov/document/fcc-makes-ai-generated-voices-robocalls-illegal and https://www.wiley.law/alert-FCC-Extends-Regulatory-Reach-Over-AI-Announces-TCPA-Restrictions-Cover-AI-Generated-Voices-in-Outbound-Calls
- Shopify checkout.liquid and Thank you page dates: https://shopify.dev/docs/storefronts/themes/architecture/layouts/checkout-liquid
- Shopify REST legacy / GraphQL requirement: https://shopify.dev/docs/api/admin-rest and https://shopify.dev/changelog/starting-april-2025-new-public-apps-submitted-to-shopify-app-store-must-use-graphql
- Google AI features guidance: https://developers.google.com/search/docs/appearance/ai-features
- EU AI Act after the Digital Omnibus: https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/
- n8n licence FAQ: https://support.n8n.io/article/can-i-use-your-license-for-my-use-case
- XPreOrder listing: https://apps.shopify.com/xpreorder · XocialAI: https://xocialai.com/

Shopify's agent tools changed during 2026 (Storefront MCP was replaced). Re-check shopify.dev before writing final AI page copy.

---

## Appendix A. Draft case studies

Seven real projects in the section 8.3 template. Client names stay hidden until each client agrees. The work and tools are [REAL]. Every timeline, result and quote is [DUMMY] until confirmed with the client and backed by data. The "Service" line shows where each one is used on the site.

### A.1 One order queue for a supplier selling through several Shopify stores
- **Service:** Custom Software (case study) · also Integrations
- **Client:** Australian headwear and apparel decoration supplier
- **Problem:** "Orders arrive in several stores, and we copy them into spreadsheets to decide what to pick, print and ship."
- **What we built:** an operations system that publishes one hub catalogue to the partner Shopify stores and pulls all their orders into a single queue; the fulfilment flow (allocate stock, pick, decorate, pack, confirm fulfilment back to Shopify, track delivery); seven roles, each seeing only its part of the work.
- **Tools:** Next.js, PostgreSQL with Prisma, Shopify Admin GraphQL API and webhooks, background workers
- **Timeline [DUMMY]:** 14 weeks · **Results [DUMMY]:** ~12 hours of manual order handling saved per week; no orders missed between stores
- **Quote [DUMMY]:** "Every order from every store is in one place, and the team knows exactly what to do next."

### A.2 Supplier catalogues uploaded to several Shopify stores automatically
- **Service:** App & API Integrations (case study)
- **Client:** Promotional products and apparel retailer
- **Problem:** "Every supplier sends product data in a different format, and updating three stores by hand takes days."
- **What we built:** an admin app that imports supplier catalogues from files and APIs into one product format, uploads to several Shopify stores at once, with a background job worker for long imports.
- **Tools:** Next.js, PostgreSQL with Prisma, Shopify Admin GraphQL API, background job queue
- **Timeline [DUMMY]:** 10 weeks · **Results [DUMMY]:** a 3-day catalogue update now takes under an hour
- **Quote [DUMMY]:** "Adding a new supplier is now a setting, not a project."

### A.3 AI product images and SEO copy for an Australian headwear brand
- **Service:** AI Agents & Automation (case study until an agent case exists)
- **Client:** Australian headwear brand (name pending permission)
- **Problem:** "Hundreds of products had thin descriptions and plain photos, and writing them by hand would take months."
- **What we built:** an internal AI studio that syncs products from the brand's Shopify stores and generates studio and moodboard images plus SEO titles, descriptions and product copy; a review step where the team approves results before they go back to Shopify; a cost dashboard for AI spend.
- **Tools:** Next.js, OpenAI image and text models, Shopify Admin GraphQL API, background workers
- **Timeline [DUMMY]:** 8 weeks · **Results [DUMMY]:** copy and SEO fields rewritten for the full active catalogue (a before/after export exists, so this can be confirmed)
- **Quote [DUMMY]:** "We review and approve; the studio does the heavy lifting."

### A.4 Quantity breaks and mix-and-match bundles as a Shopify app
- **Service:** Shopify App & Store Development (case study)
- **Client:** Shopify merchants (built as an app; may become a Xubitar product)
- **Problem:** "We want 'buy more, save more' and mix-and-match bundles without slow theme hacks or fragile scripts."
- **What we built:** an embedded Shopify admin app to create and style bundles with analytics; a Shopify Function that applies the discounts at checkout; a theme app extension that shows the offer on the product page.
- **Tools:** React Router (Shopify app template), Shopify Functions, Theme App Extensions, MySQL
- **Timeline [DUMMY]:** 12 weeks · **Results [DUMMY]:** average order value up 18% on stores using bundles
- **Quote [DUMMY]:** "Bundles set up in minutes, and checkout just works."

### A.5 A custom apparel design centre
- **Service:** Custom Software (portfolio)
- **Client:** Custom t-shirt and apparel printer
- **Problem:** "Customers email us sketches and we go back and forth for days before we can quote."
- **What we built:** a step-by-step design wizard with an artwork editor and email verification; an admin dashboard for design requests; live product images from the catalogue.
- **Tools:** Next.js, PostgreSQL with Prisma, Auth.js, rate-limited file uploads
- **Timeline [DUMMY]:** 12 weeks · **Results [DUMMY]:** quote turnaround from 3 days to the same day
- **Quote [DUMMY]:** "Requests arrive complete, so we can quote straight away."

### A.6 A self-hosted email campaign manager
- **Service:** Custom Software (portfolio)
- **Client:** Marketing team that wanted to own its email data
- **Problem:** "Our email tool's price kept rising with our list, and we wanted our data on our own servers."
- **What we built:** a self-hosted campaign manager with contact validation and batched sending; separate sending workers; a desktop app build.
- **Tools:** Next.js, PostgreSQL with Prisma, Node.js workers, Electron
- **Timeline [DUMMY]:** 10 weeks · **Results [DUMMY]:** a monthly tool bill replaced by a fixed hosting cost
- **Note:** publish only after the client confirms consent-based sending (opt-in lists, unsubscribe links).

### A.7 A B2B lead research and data enrichment pipeline
- **Service:** not shown at launch
- **Client:** Internal Xubitar project
- **What we built:** a self-hosted system that turns structured search filters into a clean prospect list; a database-backed job queue with worker and scheduler; pacing, quotas, active hours and a circuit breaker.
- **Tools:** Next.js, PostgreSQL with Prisma, Playwright, PM2
- **Before publishing:** legal review required. Don't name the source platform; present it as lead research from sources the client may use, with GDPR-compliant handling.
