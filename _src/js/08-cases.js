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
   context:"Merchants wanted volume offers on product pages, but the usual ways of building them added scripts to the theme and broke when Shopify changed checkout.",
   goals:["Offers a merchant can set up without a developer","Discounts that apply correctly at checkout","No extra theme code to maintain"],
   approach:[["Start at checkout","We put the discount logic in a Shopify Function first, so the price shoppers see is the price they pay."],["Keep the theme clean","The offer is a theme app block, so installing or removing it leaves no code behind."],["Test with real carts","Mixed carts, variants and other discounts were tested on a development store every week."]],
   problem:"We want ‘buy more, save more’ and mix-and-match bundles without slow theme hacks or fragile scripts.",who:"Merchant request · Shopify apparel store",
   built:[["apps","Embedded admin app","Merchants create, style and track bundles inside Shopify admin, with analytics."],["code","Shopify Function","Discounts are applied at checkout by Shopify itself, so they stay fast and reliable."],["layers","Theme app extension","The offer shows on the product page as a block merchants can place and style."]],
   hero:mkBundles,shots:[[mkBundlesAdmin,"The bundle manager in Shopify admin"],[mkBundles,"The offer on the product page"]],
   tools:["React Router","Shopify Functions","Theme app extensions","Shopify Admin GraphQL API","MySQL"],
   phases:[["Discovery and scope","Weeks 1–2"],["Admin app and data model","Weeks 3–6"],["Function and theme extension","Weeks 7–10"],["Testing and launch","Weeks 11–12"]],
   big:["+18%","average order value on stores using bundles"],more:["Merchants build bundles without a developer","Discounts run at checkout, with no theme code to maintain"],
   quotes:[["Bundles set up in minutes, and checkout just works.","Founder","Shopify apparel brand"],["We stopped worrying about checkout breaking every time Shopify changes something.","Ecommerce manager","Shopify apparel brand"]]},
  {slug:"ai-product-studio",tile:"ai-studio",short:"AI product studio",svc:"AI Agents & Automation",svcShort:"AI",tc:"b",acc:"b",svcRoute:"#/services/ai-agents-automation",
   svcText:"AI agents and automation that do real work, with a person in control.",
   title:"AI product images and SEO copy for a whole catalogue.",
   summary:"An internal AI studio that syncs products from Shopify, creates images and copy, and lets the team approve every result.",
   client:"Australian headwear brand",industry:"Fashion accessories",timeline:"8 weeks",
   context:"A growing headwear range meant new products went live with a supplier photo and a line or two of text, and search traffic suffered.",
   goals:["Consistent images in the brand’s style","Unique SEO titles and descriptions","A person approves everything before it goes live"],
   approach:[["Learn the voice","We collected the brand’s best pages and photos and turned them into clear writing and image rules."],["Generate in batches","Products sync from Shopify and are processed in the background, with spend tracked per batch."],["Review, then publish","The team approves, edits or rejects each result; only approved work is written back to Shopify."]],
   problem:"Hundreds of products had thin descriptions and plain photos, and writing them by hand would take months.",who:"Ecommerce manager · Australian headwear brand",
   built:[["img","Studio and moodboard images","Product images are generated from the brand’s own photos, in the brand’s style."],["file","SEO titles and copy","Titles, descriptions and product copy are written in the brand’s voice."],["user","Human approval","The team reviews each result before it goes back to Shopify. A dashboard tracks AI spend."]],
   hero:mkStudio,shots:[[mkStudio,"Review and approve each result"],[mkCost,"AI spend and approval dashboard"]],
   tools:["Next.js","OpenAI image and text models","Shopify Admin GraphQL API","Background workers"],
   phases:[["Discovery and brand voice","Weeks 1–2"],["Sync and generation","Weeks 3–5"],["Review flow and cost dashboard","Weeks 6–7"],["Launch","Week 8"]],
   big:["Full catalogue","copy and SEO fields rewritten for every active product"],more:["The team approves before anything goes live","AI spend visible in one dashboard"],
   quotes:[["We review and approve; the studio does the heavy lifting.","Ecommerce manager","Australian headwear brand"]]},
  {slug:"catalogue-importer",tile:"importer",short:"Catalogue importer",svc:"App & API Integrations",svcShort:"Integrations",tc:"n",acc:"g",svcRoute:"#/services/integrations",
   svcText:"ERP, CRM, 3PL and marketplace connections that keep data in sync.",
   title:"Supplier catalogues uploaded to several Shopify stores automatically.",
   summary:"An admin app that turns any supplier file or feed into one product format and publishes it to every connected store.",
   client:"Promotional products and apparel retailer",industry:"Promotional products",timeline:"10 weeks",
   context:"Each supplier sent its own spreadsheet or feed, and someone reshaped every file by hand before uploading it to three stores.",
   goals:["One product format for every supplier","One upload for all stores","Clear progress and errors on long imports"],
   approach:[["Audit the files","We mapped the real supplier files first, including the messy ones."],["Map once, reuse","Each supplier gets a saved field mapping, so the next file needs no work."],["Run in the background","Imports run as jobs that can be watched, retried and checked."]],
   problem:"Every supplier sends product data in a different format, and updating three stores by hand takes days.",who:"Operations manager · Promotional products retailer",
   built:[["file","Any supplier format","Files and API feeds are imported and mapped into one clean product format."],["store","Several stores at once","One upload publishes to all connected Shopify stores."],["clock","Background job worker","Long imports run in the background, with progress you can watch."]],
   hero:mkImporter,shots:[[mkImporter,"Supplier imports and progress"],[mkMapping,"Mapping supplier fields to Shopify"]],
   tools:["Next.js","PostgreSQL with Prisma","Shopify Admin GraphQL API","Background job queue"],
   phases:[["Discovery and field audit","Weeks 1–2"],["Import pipeline","Weeks 3–6"],["Multi-store publishing","Weeks 7–9"],["Testing and launch","Week 10"]],
   big:["< 1 hour","for a catalogue update that used to take 3 days"],more:["Adding a supplier is a setting, not a project","The same product format in every store"],
   quotes:[["Adding a new supplier is now a setting, not a project.","Operations manager","Promotional products retailer"]]},
  {slug:"order-hub",tile:"order-hub",short:"Multi-store order hub",svc:"Custom Software",svcShort:"Custom software",tc:"n",acc:"g",svcRoute:"#/services/custom-software",
   svcText:"Web apps, internal tools, dashboards and MVPs built around your team.",
   title:"One order queue for a supplier selling through several Shopify stores.",
   summary:"An operations system that publishes one catalogue to partner stores and pulls every order into a single queue.",
   client:"Australian headwear and apparel decoration supplier",industry:"Apparel supply",timeline:"14 weeks",
   context:"Orders from several partner stores were copied into spreadsheets to plan picking, decorating and shipping, and some were missed.",
   goals:["Every order in one queue","Each role sees only its next step","Fulfilment confirmed back to Shopify"],
   approach:[["Follow the order","We mapped one order from checkout to delivery with the people doing each step."],["Sync both ways","Catalogue goes out to stores; orders and fulfilment status come back through webhooks."],["Roll out by stage","Teams moved to the hub one stage at a time, so work never stopped."]],
   problem:"Orders arrive in several stores, and we copy them into spreadsheets to decide what to pick, print and ship.",who:"Operations lead · Australian apparel supplier",
   built:[["layers","One hub catalogue","Products are published once and pushed to every partner Shopify store."],["box","A single order queue","Orders from all stores land in one place, ready to allocate, pick, decorate and pack."],["users","Seven roles","Each team member sees only their part of the work. Fulfilment is confirmed back to Shopify."]],
   hero:mkOrderHub,shots:[[mkOrderHub,"The order queue, by stage"],[mkOrders,"Orders and Shopify sync status"]],
   tools:["Next.js","PostgreSQL with Prisma","Shopify Admin GraphQL API","Webhooks","Background workers"],
   phases:[["Discovery and scope","Weeks 1–2"],["Catalogue and order sync","Weeks 3–7"],["Fulfilment flow and roles","Weeks 8–12"],["Testing and launch","Weeks 13–14"]],
   big:["~12 hours","of manual order handling saved every week"],more:["No orders missed between stores","Each role sees what to do next"],
   quotes:[["Every order from every store is in one place, and the team knows exactly what to do next.","Operations lead","Australian apparel supplier"],["Nothing gets missed between stores any more, and new partner stores are quick to add.","Operations manager","Australian apparel supplier"]]},
  {slug:"design-centre",tile:"design-centre",short:"Apparel design centre",svc:"Custom Software",svcShort:"Custom software",tc:"n",acc:"g",svcRoute:"#/services/custom-software",
   svcText:"Web apps, internal tools, dashboards and MVPs built around your team.",
   title:"A design centre that turns sketches into complete quote requests.",
   summary:"A five-step design wizard and artwork editor where customers set up their garment and send everything the sales team needs to quote.",
   client:"Australian custom apparel company",industry:"Apparel decoration",timeline:"Timeline to confirm",
   context:"Quote requests arrived as sketches, screenshots and long email threads, and the sales team had to chase the missing details before pricing anything.",
   goals:["Every request complete the first time","Customers see their artwork on the garment","Sizes and quantities in one place"],
   approach:[["Design the questions","We listed what sales needs to quote and made each item a step in the wizard."],["Show, don’t describe","An artwork editor places the design on the front, back or sleeve."],["Send it ready to price","The request reaches the sales team with artwork, sizes and quantities attached."]],
   problem:"Quote requests came in half complete, and we spent days asking for artwork, sizes and placement before we could price them.",who:"Sales team · sample wording until the client confirms",
   built:[["apps","Five-step design wizard","Product, colour, artwork, sizes and review, in order."],["img","Artwork editor","Place artwork on the front, back or sleeve and see it on the garment."],["file","Complete quote requests","Size breakdowns, quantities and files arrive together."]],
   hero:mkDesign,shots:[[mkDesign,"Step 3: artwork and placement"],[mkThemeEditor,"Quote request summary"]],
   tools:["Next.js","Fabric.js","PostgreSQL","S3 storage"],
   phases:[["Discovery and quote form","Phase 1"],["Design wizard","Phase 2"],["Artwork editor","Phase 3"],["Testing and launch","Phase 4"]],
   big:["5 steps","from an idea to a complete quote request"],more:["Artwork, sizes and placement arrive with the request","Sales can price without chasing details"],
   quotes:[]},
];
/* the big picture at the top of each case study is one ready-made image (laptop, screen and backdrop together), saved from the design */
const CASE_IMG={"bundles-app":"__ASSET:case-bundles-app.webp__","ai-product-studio":"__ASSET:case-ai-product-studio.webp__","catalogue-importer":"__ASSET:case-catalogue-importer.webp__","order-hub":"__ASSET:case-order-hub.webp__","design-centre":"__ASSET:case-design-centre.webp__"};
CASES.forEach(c=>c.img=CASE_IMG[c.slug]);
const caseOf=id=>CASES.find(c=>c.tile===id);

/* ---------------------------------------------------------------- Case studies: hero, numbers, then the list.
   The list follows the CASES order, which the admin panel will let the team rearrange. */
function pageCases(){
  const card=(c,i)=>`<a class="csc rv" style="--i:${i%2}" href="#/case-studies/${c.slug}">
    <div class="cover ${c.acc==="b"?"b":""}">${device(c.hero)}</div>
    <div class="csc-body"><div class="tags"><span class="tg ${c.tc}">${c.svc}</span></div><h3>${c.title}</h3><p>${c.problem}</p>
      <div class="csc-res"><span><b>${c.big[0]}</b>${c.big[1]}</span><span class="go">${ic("arrow")}</span></div></div></a>`;
  return `
${pageHead("Case studies","Real projects: the problem, what we built, and what changed.","How we took each one from a merchant’s problem to working software. Client names appear only with permission.",[["Case studies"]],{pb:40})}
${statsBand([[`${C.stats.projects}+`,"projects shipped"],[String(CASES.length),"detailed case studies"],[`${C.stats.merchants}+`,"merchants we helped"],[String(C.stats.since),"working since"]],"lg")}

<section class="sec s-md"><div class="wrap">
  <div class="csc-grid">${CASES.map(card).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: timelines, results and quotes are sample figures until each client confirms them. The order of case studies will be set from the admin panel.</p>
</div></section>

${ctaBand("Have a problem like these?","Tell us about it in a free call. You’ll know quickly whether we can help.")}`;
}

/* ---------------------------------------------------------------- Case study detail (brief §8.3) */
function pageCase(c){
  const nx=CASES[(CASES.indexOf(c)+1)%CASES.length];
  const svcLink=`href="${c.svcRoute}"`;
  return `<div class="csp ${c.acc==="b"?"b":""}">
<section class="p-hero cs-hero"><div class="wrap">
  ${crumbs([["Case studies","#/case-studies"],[c.short]])}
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
  <div class="cs-cover-img rv"><img src="${c.img}" width="1968" height="996" alt="${c.short}: the finished ${c.svcShort.toLowerCase()} shown on a laptop"></div>
</div></section>

<section class="sec s-md"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">The challenge</span></div>
  <div class="rv" style="--i:1"><p class="lead">${c.context}</p><p class="cs-big" style="margin-top:28px">${c.problem}</p><p class="cs-attr">${c.who}</p>
    <h4 class="cs-sub">What it had to do</h4><ul class="did">${c.goals.map(g=>`<li>${ic("check")}${g}</li>`).join("")}</ul></div>
</div></section>

<section class="sec s-md cs-approach"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">Our approach</span></div>
  <ol class="cs-steps rv" style="--i:1">${c.approach.map((a,i)=>`<li><span>0${i+1}</span><div><h4>${a[0]}</h4><p>${a[1]}</p></div></li>`).join("")}</ol>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("What we built","Three parts, one working system.","")}
  <div class="cs-feats">${c.built.map((b,i)=>`<div class="cs-feat rv" style="--i:${i}"><span class="ic">${ic(b[0])}</span><span class="n">0${i+1}</span><h4>${b[1]}</h4><p>${b[2]}</p></div>`).join("")}</div>
  <div class="cs-shots">${c.shots.map((s,i)=>`<figure class="cs-shot rv" style="--i:${i}"><div class="browser">${s[0]()}</div><figcaption>${ic("eye")}${s[1]}</figcaption></figure>`).join("")}</div>
</div></section>

<section class="sec bg-ink"><div class="wrap">
  <div class="sec-head rv"><span class="eyebrow light">Results</span><h2 class="h2">What changed.</h2></div>
  <div class="res-grid">
    <div class="res-big rv"><b>${c.big[0]}</b><span>${c.big[1]}</span></div>
    <div class="res-list">${c.more.map((m,i)=>`<div class="res-item rv" style="--i:${i+1}"><span class="ic">${ic("check")}</span>${m}</div>`).join("")}</div>
  </div>
  <p class="note-bar rv">${ic("info")}Prototype note: results and client quotes are sample figures until confirmed with the client and backed by data.</p>
</div></section>

${c.quotes.length?`<section class="sec"><div class="wrap"><div class="cs-qc rv"${c.quotes.length>1?` data-qc role="group" aria-roledescription="carousel" aria-label="Client feedback"`:""}>
  <span class="eyebrow">Client feedback</span>
  <div class="qc-vp"><div class="qc-track">${c.quotes.map((q,i)=>`<figure class="cs-quote qc-slide"${i?` aria-hidden="true"`:""}>${stars}
    <blockquote>“${q[0]}”</blockquote>
    <figcaption class="who"><i></i><span><b>${q[1]}</b><span>${q[2]}</span></span></figcaption>
  </figure>`).join("")}</div></div>
  ${c.quotes.length>1?`<div class="qc-dots" role="tablist" aria-label="Choose a quote">${c.quotes.map((q,i)=>`<button role="tab" data-qi="${i}" aria-selected="${!i}" aria-label="Quote ${i+1} of ${c.quotes.length}"></button>`).join("")}</div>`:""}
</div></div></section>`:""}

<section class="sec s-md"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">How we built it</span></div>
  <div class="cs-how rv" style="--i:1">
    <div><h4>Built with</h4><div class="stack">${c.tools.map(t=>`<span>${t}</span>`).join("")}</div></div>
    <div><h4>Timeline · ${c.timeline}</h4><div class="phases">${c.phases.map(p=>`<div class="phase"><i></i><b>${p[0]}</b><span>${p[1]}</span></div>`).join("")}</div></div>
  </div>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  <div class="cs-next">
    <a class="nx rv" href="#/case-studies/${nx.slug}"><small>Next case study</small><h3>${nx.title}</h3><span class="arrow-link">Read it ${ic("arrow")}</span></a>
    <a class="nx alt rv" style="--i:1" ${svcLink}><small>Related service</small><h3>${c.svc}</h3><p>${c.svcText}</p><span class="arrow-link">Explore the service ${ic("arrow")}</span></a>
  </div>
  <p style="margin-top:28px"><a class="arrow-link ink" href="#/case-studies">${ic("chevL")}All case studies</a></p>
</div></section>

${ctaBand("Have a similar problem?","Book a free call. You’ll get a straight answer on whether we can help.")}
</div>`;
}
