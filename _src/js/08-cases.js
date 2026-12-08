/* ---------------------------------------------------------------- extra mock-ups for case studies */
const mkCost=()=>mk(adm("Product Studio",`
  <div class="m-t">AI spend &amp; approvals <span class="m-chip">This month</span></div>
  <div class="m-kpis" style="margin-top:.7em">${kpi("Images generated","1,840")}${kpi("Copy rewritten","612")}${kpi("Approved first pass","94%")}</div>
  <div class="m-card"><div style="font-size:.62em;color:#6B7077">Daily AI spend</div><div class="m-bars">${[38,52,46,70,58,82,64,90,72,55,66,84,60,76].map(h=>`<i style="height:${h}%;background:#2950FF"></i>`).join("")}</div></div>`,"PS"));
const mkOrders=()=>mk(adm("Order Hub",`
  <div class="m-t">Today’s orders <span class="m-btn">Export</span></div>
  <div class="m-card">${tbl("1fr 1.4fr 1.4fr 1.3fr",["Order","Store","Stage","Shopify"],[
    ["<b>#1042</b>","Store A",'<i class="bdg n">Picking</i>','<i class="bdg n">Pending</i>'],
    ["<b>#1043</b>","Store C",'<i class="bdg a">Decorating</i>','<i class="bdg n">Pending</i>'],
    ["<b>#1038</b>","Store B",'<i class="bdg">Packed</i>','<i class="bdg n">Pending</i>'],
    ["<b>#1031</b>","Store D",'<i class="bdg">Shipped</i>','<i class="bdg">Synced</i>'],
    ["<b>#1029</b>","Store A",'<i class="bdg">Shipped</i>','<i class="bdg">Synced</i>']])}</div>`,"OH"));
const mkMapping=()=>mk(adm("Catalogue Sync",`
  <div class="m-t">Map supplier fields <span class="m-btn g">Save mapping</span></div>
  <div class="m-card">${tbl("1.4fr .3fr 1.5fr 1fr",["Supplier field","","Shopify field","Status"],[
    ["<b>item_desc</b>","→","Title",'<i class="bdg">Mapped</i>'],
    ["<b>rrp_price</b>","→","Variant price",'<i class="bdg">Mapped</i>'],
    ["<b>colour_code</b>","→","Option 1 · Colour",'<i class="bdg">Mapped</i>'],
    ["<b>size_range</b>","→","Option 2 · Size",'<i class="bdg a">Review</i>'],
    ["<b>img_urls</b>","→","Product media",'<i class="bdg">Mapped</i>']])}</div>`,"PS"));

/* ---------------------------------------------------------------- case study data (brief Appendix A, results are samples) */
const CASES=[
  {slug:"bundles-app",tile:"bundles",short:"Bundles app",svc:"Shopify App Development",svcShort:"Shopify app",tc:"g",acc:"g",svcRoute:"#/services/shopify-app-development",
   svcText:"Custom and public Shopify apps, Functions and checkout extensions.",
   title:"Quantity breaks and mix-and-match bundles, without theme hacks.",
   summary:"An embedded Shopify admin app, a checkout Function and a theme app extension that help merchants sell more in every order.",
   client:"Shopify merchants",industry:"Shopify app",timeline:"12 weeks",
   problem:"We want ‘buy more, save more’ and mix-and-match bundles without slow theme hacks or fragile scripts.",who:"Merchant request · Shopify apparel store",
   built:[["apps","Embedded admin app","Merchants create, style and track bundles inside Shopify admin, with analytics."],["code","Shopify Function","Discounts are applied at checkout by Shopify itself, so they stay fast and reliable."],["layers","Theme app extension","The offer shows on the product page as a block merchants can place and style."]],
   hero:mkBundles,shots:[[mkBundlesAdmin,"The bundle manager in Shopify admin"],[mkBundles,"The offer on the product page"]],
   tools:["React Router","Shopify Functions","Theme app extensions","Shopify Admin GraphQL API","MySQL"],
   phases:[["Discovery and scope","Weeks 1–2"],["Admin app and data model","Weeks 3–6"],["Function and theme extension","Weeks 7–10"],["Testing and launch","Weeks 11–12"]],
   big:["+18%","average order value on stores using bundles"],more:["Merchants build bundles without a developer","Discounts run at checkout, with no theme code to maintain"],
   quote:["Bundles set up in minutes, and checkout just works.","Founder","Shopify apparel brand"]},
  {slug:"ai-product-studio",tile:"ai-studio",short:"AI product studio",svc:"AI Agents & Automation",svcShort:"AI",tc:"b",acc:"b",svcRoute:"#/services/ai-agents-automation",
   svcText:"AI agents and automation that do real work, with a person in control.",
   title:"AI product images and SEO copy for a whole catalogue.",
   summary:"An internal AI studio that syncs products from Shopify, creates images and copy, and lets the team approve every result.",
   client:"Australian headwear brand",industry:"Fashion accessories",timeline:"8 weeks",
   problem:"Hundreds of products had thin descriptions and plain photos, and writing them by hand would take months.",who:"Ecommerce manager · Australian headwear brand",
   built:[["img","Studio and moodboard images","Product images are generated from the brand’s own photos, in the brand’s style."],["file","SEO titles and copy","Titles, descriptions and product copy are written in the brand’s voice."],["user","Human approval","The team reviews each result before it goes back to Shopify. A dashboard tracks AI spend."]],
   hero:mkStudio,shots:[[mkStudio,"Review and approve each result"],[mkCost,"AI spend and approval dashboard"]],
   tools:["Next.js","OpenAI image and text models","Shopify Admin GraphQL API","Background workers"],
   phases:[["Discovery and brand voice","Weeks 1–2"],["Sync and generation","Weeks 3–5"],["Review flow and cost dashboard","Weeks 6–7"],["Launch","Week 8"]],
   big:["Full catalogue","copy and SEO fields rewritten for every active product"],more:["The team approves before anything goes live","AI spend visible in one dashboard"],
   quote:["We review and approve; the studio does the heavy lifting.","Ecommerce manager","Australian headwear brand"]},
  {slug:"catalogue-importer",tile:"importer",short:"Catalogue importer",svc:"App & API Integrations",svcShort:"Integrations",tc:"n",acc:"g",svcRoute:"#/services/integrations",
   svcText:"ERP, CRM, 3PL and marketplace connections that keep data in sync.",
   title:"Supplier catalogues uploaded to several Shopify stores automatically.",
   summary:"An admin app that turns any supplier file or feed into one product format and publishes it to every connected store.",
   client:"Promotional products and apparel retailer",industry:"Promotional products",timeline:"10 weeks",
   problem:"Every supplier sends product data in a different format, and updating three stores by hand takes days.",who:"Operations manager · Promotional products retailer",
   built:[["file","Any supplier format","Files and API feeds are imported and mapped into one clean product format."],["store","Several stores at once","One upload publishes to all connected Shopify stores."],["clock","Background job worker","Long imports run in the background, with progress you can watch."]],
   hero:mkImporter,shots:[[mkImporter,"Supplier imports and progress"],[mkMapping,"Mapping supplier fields to Shopify"]],
   tools:["Next.js","PostgreSQL with Prisma","Shopify Admin GraphQL API","Background job queue"],
   phases:[["Discovery and field audit","Weeks 1–2"],["Import pipeline","Weeks 3–6"],["Multi-store publishing","Weeks 7–9"],["Testing and launch","Week 10"]],
   big:["< 1 hour","for a catalogue update that used to take 3 days"],more:["Adding a supplier is a setting, not a project","The same product format in every store"],
   quote:["Adding a new supplier is now a setting, not a project.","Operations manager","Promotional products retailer"]},
  {slug:"order-hub",tile:"order-hub",short:"Multi-store order hub",svc:"Custom Software",svcShort:"Custom software",tc:"n",acc:"g",svcRoute:"#/services/custom-software",
   svcText:"Web apps, internal tools, dashboards and MVPs built around your team.",
   title:"One order queue for a supplier selling through several Shopify stores.",
   summary:"An operations system that publishes one catalogue to partner stores and pulls every order into a single queue.",
   client:"Australian headwear and apparel decoration supplier",industry:"Apparel supply",timeline:"14 weeks",
   problem:"Orders arrive in several stores, and we copy them into spreadsheets to decide what to pick, print and ship.",who:"Operations lead · Australian apparel supplier",
   built:[["layers","One hub catalogue","Products are published once and pushed to every partner Shopify store."],["box","A single order queue","Orders from all stores land in one place, ready to allocate, pick, decorate and pack."],["users","Seven roles","Each team member sees only their part of the work. Fulfilment is confirmed back to Shopify."]],
   hero:mkOrderHub,shots:[[mkOrderHub,"The order queue, by stage"],[mkOrders,"Orders and Shopify sync status"]],
   tools:["Next.js","PostgreSQL with Prisma","Shopify Admin GraphQL API","Webhooks","Background workers"],
   phases:[["Discovery and scope","Weeks 1–2"],["Catalogue and order sync","Weeks 3–7"],["Fulfilment flow and roles","Weeks 8–12"],["Testing and launch","Weeks 13–14"]],
   big:["~12 hours","of manual order handling saved every week"],more:["No orders missed between stores","Each role sees what to do next"],
   quote:["Every order from every store is in one place, and the team knows exactly what to do next.","Operations lead","Australian apparel supplier"]},
];
const caseOf=id=>CASES.find(c=>c.tile===id);

/* ---------------------------------------------------------------- Case studies & work (merged, client feedback 5 Dec) */
function pageCases(){
  const f=CASES[0], rest=CASES.slice(1);
  const cats=[["all","All projects"],["shopify","Shopify"],["ai","AI"],["integrations","Integrations"],["custom","Custom software"]];
  const count=c=>c==="all"?WORK.length:WORK.filter(w=>w.cat.includes(c)).length;
  const card=(c,i)=>`<a class="csc rv" style="--i:${i}" href="#/case-studies/${c.slug}">
    <div class="cover ${c.acc==="b"?"b":""}">${device(c.hero)}</div>
    <div class="csc-body"><div class="tags"><span class="tg ${c.tc}">${c.svc}</span></div><h3>${c.title}</h3><p>${c.problem}</p>
      <div class="csc-res"><span><b>${c.big[0]}</b>${c.big[1]}</span><span class="go">${ic("arrow")}</span></div></div></a>`;
  return `
${pageHead("Case studies &amp; work","Real projects: the problem, what we built, and what changed.","In-depth case studies first, then every app, AI tool and system we’ve shipped. Client names appear only with permission.",[["Case studies & work"]],{pb:56,extra:`<div class="cs-stats rv" style="--i:3"><span><b>${CASES.length}</b>case studies</span><span><b>${WORK.length}</b>projects</span><span><b>2</b>products we run</span><button class="watch-l" data-video="work">${ic("play")}Watch a 90-sec walk-through</button></div>`})}

<section style="padding-bottom:28px"><div class="wrap">
  <a class="cs csf rv" href="#/case-studies/${f.slug}">
    <div class="cs-vis">${device(f.hero)}</div>
    <div class="cs-body"><span class="label">Featured case study · ${f.svc}</span><h3>${f.title}</h3>
      <dl class="cs-flow"><div><dt>Problem</dt><dd>“${f.problem}”</dd></div><div><dt>Built</dt><dd>${f.summary}</dd></div><div class="res"><dt>Result</dt><dd>${f.big[0]} ${f.big[1]}</dd></div></dl>
      <span class="arrow-link">Read the case study ${ic("arrow")}</span></div>
  </a>
</div></section>

<section class="sec s-sm"><div class="wrap">
  <div class="csc-grid three">${rest.map(card).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: timelines, results and quotes are sample figures until each client confirms them. Performance and Analytics case studies are in planning.</p>
</div></section>

<section class="sec s-md bg-surface" id="all-work"><div class="wrap">
  <div class="sec-row">${secHead("All projects","Everything we’ve shipped.","Projects marked “Case study” have the full story. The rest open a short project page.")}</div>
  <div class="filters rv" role="group" aria-label="Filter projects">${cats.map((c,i)=>`<button aria-pressed="${i===0}" data-f="${c[0]}">${c[1]} <span>${count(c[0])}</span></button>`).join("")}</div>
  <div class="work-grid" id="wg">${WORK.map((w,i)=>tile(w,i)).join("")}</div>
</div></section>

${ctaBand("Have a problem like these?","Tell us about it in a 15-minute call. You’ll know quickly whether we can help.")}`;
}

/* ---------------------------------------------------------------- Portfolio item (brief §8.2) */
function pageWorkItem(w){
  const i=WORK.indexOf(w), nx=WORK[(i+1)%WORK.length], b=w.cat.includes("ai")&&!w.cat.includes("shopify")||w.id==="demo-agent";
  return `<div class="csp ${b?"b":""}">
<section class="p-hero cs-hero"><div class="wrap">
  ${crumbs([["Case studies & work","#/case-studies"],[w.t]])}
  <div class="cs-head">
    <div class="tags rv">${w.tags.map(t=>`<span class="tg ${t[1]}">${t[0]}</span>`).join("")}<span class="tg n">Project</span></div>
    <h1 class="h1 rv" style="--i:1">${w.t}</h1>
    <p class="lead rv" style="--i:2">${w.d}</p>
    ${w.link?`<div class="btns rv" style="--i:3;margin-top:28px"><a class="btn ${b?"btn-blue":"btn-primary"}" href="${w.link[1]}" target="_blank" rel="noopener">${w.link[0]} ${ic("ext")}</a></div>`:""}
  </div>
  <dl class="cs-meta rv"><div><dt>Client</dt><dd>${w.client}</dd></div><div><dt>Industry</dt><dd>${w.industry}</dd></div><div><dt>Country</dt><dd>${w.country}</dd></div><div><dt>Year</dt><dd>${w.year}</dd></div></dl>
  <div class="vis-panel ${b?"b":""} cs-cover rv">${device(w.mock)}</div>
</div></section>

<section class="sec s-md"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">What we delivered</span></div>
  <div class="rv" style="--i:1"><ul class="did">${w.did.map(d=>`<li>${ic("check")}${d}</li>`).join("")}</ul>
    <div class="stack" style="margin-top:32px">${w.tools.map(t=>`<span>${t}</span>`).join("")}</div></div>
</div></section>

<section class="sec bg-surface s-md"><div class="wrap">
  <div class="cs-shots">${w.shots.map((s,i)=>`<figure class="cs-shot rv" style="--i:${i}"><div class="browser">${s[0]()}</div><figcaption>${ic("eye")}${s[1]}</figcaption></figure>`).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: screens are CSS mock-ups. Real screenshots replace them, with client and customer data hidden (brief §10.3).</p>
</div></section>

<section class="sec s-md"><div class="wrap">
  <div class="cs-next">
    <a class="nx rv" href="${workHref(nx)}"><small>Next project</small><h3>${nx.t}</h3><span class="arrow-link">View it ${ic("arrow")}</span></a>
    <a class="nx alt rv" style="--i:1" href="#/case-studies"><small>Want the full story?</small><h3>Read our case studies</h3><p>The client’s problem, what we built, and what changed.</p><span class="arrow-link">All case studies ${ic("arrow")}</span></a>
  </div>
</div></section>

${ctaBand("Want something like this?","Tell us about it in a 15-minute call. You’ll know quickly whether we can help.")}
</div>`;
}

/* ---------------------------------------------------------------- Case study detail (brief §8.3) */
function pageCase(c){
  const nx=CASES[(CASES.indexOf(c)+1)%CASES.length];
  const svcLink=`href="${c.svcRoute}"`;
  return `<div class="csp ${c.acc==="b"?"b":""}">
<section class="p-hero cs-hero"><div class="wrap">
  ${crumbs([["Case studies & work","#/case-studies"],[c.short]])}
  <div class="cs-head">
    <div class="tags rv"><span class="tg ${c.tc}">${c.svc}</span><span class="tg n">Case study</span></div>
    <h1 class="h1 rv" style="--i:1">${c.title}</h1>
    <p class="lead rv" style="--i:2">${c.summary}</p>
  </div>
  <dl class="cs-meta rv">
    <div><dt>Client</dt><dd>${c.client}</dd></div>
    <div><dt>Industry</dt><dd>${c.industry}</dd></div>
    <div><dt>Service</dt><dd><a class="ul" ${svcLink}>${c.svc}</a></dd></div>
    <div><dt>Timeline</dt><dd>${c.timeline}</dd></div>
  </dl>
  <div class="vis-panel ${c.acc==="b"?"b":""} cs-cover rv">${device(c.hero)}</div>
</div></section>

<section class="sec s-md"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">The problem</span></div>
  <div class="rv" style="--i:1"><p class="cs-big">${c.problem}</p><p class="cs-attr">${c.who}</p></div>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("What we built","Three parts, one working system.","")}
  <div class="cs-feats">${c.built.map((b,i)=>`<div class="cs-feat rv" style="--i:${i}"><span class="ic">${ic(b[0])}</span><span class="n">0${i+1}</span><h4>${b[1]}</h4><p>${b[2]}</p></div>`).join("")}</div>
  <div class="cs-shots">${c.shots.map((s,i)=>`<figure class="cs-shot rv" style="--i:${i}"><div class="browser">${s[0]()}</div><figcaption>${ic("eye")}${s[1]}</figcaption></figure>`).join("")}</div>
</div></section>

<section class="sec s-md"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">How we built it</span></div>
  <div class="cs-how rv" style="--i:1">
    <div><h4>Built with</h4><div class="stack">${c.tools.map(t=>`<span>${t}</span>`).join("")}</div></div>
    <div><h4>Timeline · ${c.timeline}</h4><div class="phases">${c.phases.map(p=>`<div class="phase"><i></i><b>${p[0]}</b><span>${p[1]}</span></div>`).join("")}</div></div>
  </div>
</div></section>

<section class="sec bg-ink"><div class="wrap">
  <div class="sec-head rv"><span class="eyebrow light">Results</span><h2 class="h2">What changed.</h2></div>
  <div class="res-grid">
    <div class="res-big rv"><b>${c.big[0]}</b><span>${c.big[1]}</span></div>
    <div class="res-list">${c.more.map((m,i)=>`<div class="res-item rv" style="--i:${i+1}"><span class="ic">${ic("check")}</span>${m}</div>`).join("")}</div>
  </div>
  <p class="note-bar rv">${ic("info")}Prototype note: results are sample figures until confirmed with the client and backed by data.</p>
</div></section>

<section class="sec"><div class="wrap"><figure class="cs-quote rv">
  <blockquote>“${c.quote[0]}”</blockquote>
  <figcaption class="who"><i></i><span><b>${c.quote[1]}</b><span>${c.quote[2]}</span></span></figcaption>
</figure></div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  <div class="cs-next">
    <a class="nx rv" href="#/case-studies/${nx.slug}"><small>Next case study</small><h3>${nx.title}</h3><span class="arrow-link">Read it ${ic("arrow")}</span></a>
    <a class="nx alt rv" style="--i:1" ${svcLink}><small>Related service</small><h3>${c.svc}</h3><p>${c.svcText}</p><span class="arrow-link">Explore the service ${ic("arrow")}</span></a>
  </div>
  <p style="margin-top:28px"><a class="arrow-link ink" href="#/case-studies">${ic("chevL")}All case studies</a></p>
</div></section>

${ctaBand("Have a similar problem?","Book a 15-minute call. You’ll get a straight answer on whether we can help.")}
</div>`;
}
