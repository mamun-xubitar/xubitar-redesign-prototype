/* ================================================================ Company pages: About, Products, Blog, Careers, Contact, Legal, 404 */

/* ---------------------------------------------------------------- About */
function pageAbout(){
  const A=C.about;
  return `
<section class="p-hero about-hero"><div class="wrap">
  ${crumbs([["About"]])}
  <div class="ab-head">
    <div><span class="eyebrow rv">About Xubitar</span><h1 class="h1 rv" style="--i:1;margin-top:20px">A small senior team that builds Shopify apps and AI agents, and runs its own.</h1></div>
    <p class="lead rv" style="--i:2">We’re based in Dhaka and work with merchants in Australia, the UK, Europe and the US. We build what Shopify and off-the-shelf apps can’t do yet, and we add AI that does real work, with a person in control.</p>
  </div>
  <div class="ab-stats rv" data-ph>${A.stats.map(s=>`<div>${countB(s[0])}<span>${s[1]}</span></div>`).join("")}</div>
</div></section>

<section class="sec s-md"><div class="wrap ab-story">
  <div class="rv"><span class="eyebrow">Our story</span><h2 class="h2" style="margin-top:16px">From client projects to our own products.</h2>
    <p class="lead" style="margin-top:18px">We started as a small web team. Shopify merchants kept asking for things no app did, so we built them. Then we built XPreOrder for every store, and XocialAI for every brand.</p>
    <p class="muted" style="margin-top:16px">Running our own products keeps us honest: we deal with Shopify API updates, support tickets and AI costs every day, just like our clients.</p></div>
  <ol class="ab-time rv" style="--i:1">${A.timeline.map(t=>`<li><span class="y">${t[0]}</span><div><h4>${t[1]}</h4><p>${t[2]}</p></div></li>`).join("")}</ol>
</div></section>

<section class="sec s-md bg-surface" id="mission"><div class="wrap">
  ${secHead("Mission &amp; vision","Why we build, and where we’re going.","")}
  <div class="mv">${[["rocket","Our mission",A.mission],["eye","Our vision",A.vision]].map((m,i)=>`<article class="mv-card ${i?"vision":""} rv" style="--i:${i}"><span class="ic">${ic(m[0])}</span><span class="mv-l">${m[1]}</span><h3>${m[2][0]}</h3><p>${m[2][1]}</p></article>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
  ${secHead("How we work","Four promises we keep.","",{})}
  <div class="vals">${A.values.map((v,i)=>`<div class="val rv" style="--i:${i}"><span class="ic">${ic(v[0])}</span><h3>${v[1]}</h3><p>${v[2]}</p></div>`).join("")}</div>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  <div class="ab-band rv">
    <div class="ab-prods">${C.products.map(p=>`<a href="#/products/${p.id}">${appIcon(p.icon)}<span><b>${p.name}</b><small>${p.kind}</small></span></a>`).join("")}</div>
    <div><span class="eyebrow">Proof, not promises</span><h3>We build and run our own products.</h3><p>The same team, tools and process we use for client work.</p><a class="arrow-link" href="#/products">See our products ${ic("arrow")}</a></div>
  </div>
</div></section>

<section class="sec s-md"><div class="wrap ab-office">
  <div class="rv"><span class="eyebrow">Where we are</span><h2 class="h2" style="margin-top:16px">Dhaka, Bangladesh. Working in your time zone.</h2><p class="lead" style="margin-top:18px">Our hours overlap with Australia and Europe every day, and with the US in the morning.</p></div>
  <div class="office rv" style="--i:1">${/* Office row, add back when the address is confirmed:
      <div class="row">${ic("pin")}<span><b>Office</b>Dhaka, Bangladesh (address to confirm)</span></div> */""}<div class="row">${ic("clock")}<span><b>Hours</b>${localHours()}</span></div><div class="row">${ic("mail")}<span><b>Email</b>support@xubitar.com</span></div><a class="btn btn-dark" href="#/contact">Contact us ${ic("arrow")}</a></div>
</div></section>

${ctaBand()}`;
}

/* ---------------------------------------------------------------- For agencies (white-label partner page, linked from the footer) */
function pageAgencies(){
  const why=[["users","Capacity on demand","Scale up for a big launch and down after, without hiring."],["shield","White-label by default","NDA first, your brand and your process. We stay in the background."],["code","Dedicated engineering support","Developers who know your stack and stay on your accounts."],["chat","Clear communication","Written estimates and weekly updates you can forward to your client."]];
  const take=[["apps","Custom Shopify apps","Private and public apps and app extensions."],["code","Shopify Functions","Discounts, delivery and payment rules."],["link","Integrations","ERP, CRM, 3PL and inventory systems."],["layers","Theme work","Builds, rebuilds and difficult customisations."],["refresh","Technical rescues","Bugs and unfinished work on inherited stores."],["flow","AI and automation","n8n workflows and AI agents for your clients."],["gauge","Speed and tracking","Core Web Vitals, GA4 and structured data fixes."],["clock","Maintenance","Ongoing care across your client portfolio."]];
  const steps=[["Intro call","Your clients, your stack, your process and what good looks like for you."],["NDA and pilot task","A small, well-defined task so you can judge quality and communication."],["Plug into your tools","A shared Slack channel, your project tool and your Git workflow."],["Ongoing capacity","Quotes per project, or a monthly block of hours you can plan around."]];
  const models=[["Per project","Fixed quote","Occasional technical projects",["Written scope and fixed price","Previews on staging every week","Documented handover"]],["Monthly hours","Partner rate","Agencies with steady technical work",["Reserved capacity every month","Shared Slack channel","Monthly usage report"],1],["Overflow support","On demand","Peaks, launches and emergencies",["Fast estimates","Short-notice help","Same white-label terms"]]];
  const faqs=[["Will you ever contact our clients directly?","No. We speak with your clients only if you invite us, and then as part of your team."],["Do you sign an NDA?","Yes, before we see any client work."],["Who owns the code?","You or your client, whichever you choose. Repositories and access are handed over."],["Can you join client calls?","Yes, when it helps, as part of your team."],["How do you price partner work?","A fixed quote per project or a monthly block of hours at a partner rate."]];
  return `
<section class="p-hero"><div class="wrap">
  ${crumbs([["For agencies"]])}
  <div class="p-hero-grid">
    <div>
      <span class="for rv">${ic("briefcase")}For design, marketing and Shopify agencies</span>
      <h1 class="h1 rv" style="--i:1">Your white-label Shopify and AI development team.</h1>
      <p class="lead rv" style="--i:2">Say yes to custom apps, integrations and complex store work without hiring. We deliver under your brand, inside your process, and we never approach your clients.</p>
      <div class="btns rv" style="--i:3">${bookBtn("Book a free call","btn-primary btn-lg")}<a class="btn btn-outline btn-lg" href="#/contact">Become a partner ${ic("arrow")}</a></div>
      <div class="facts rv" style="--i:4"><div><b>NDA first</b>Before kickoff</div><div><b>Your brand</b>Your tools</div><div><b>Pilot task</b>Start small</div></div>
    </div>
    <div class="vis-panel rv ag-flow" style="--i:2" role="img" aria-label="Your client deals with your agency; Xubitar engineers build behind your agency">
      ${[["store","Your client","Sees only your agency"],["briefcase","Your agency","Owns the relationship and the strategy"],["code","Xubitar engineers","Build, test and document in your tools"]].map((x,i)=>`<div class="ag-node ${i===2?"us":""}"><span class="ic">${ic(x[0])}</span><span><b>${x[1]}</b><small>${x[2]}</small></span></div>`).join(`<span class="ag-link" aria-hidden="true">${ic("chevD")}</span>`)}
    </div>
  </div>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("Why partner with us","Capacity you can plan around.","Keep saying yes to technical work without carrying the hiring risk.")}
  <div class="vals">${why.map((v,i)=>`<div class="val rv" style="--i:${i}"><span class="ic">${ic(v[0])}</span><h3>${v[1]}</h3><p>${v[2]}</p></div>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
  ${secHead("What we take on","Work you can hand over with confidence.","")}
  <div class="offers rv">${take.map(o=>`<div class="offer"><span class="ic">${ic(o[0])}</span><h4>${o[1]}</h4><p>${o[2]}</p></div>`).join("")}</div>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("How it works","From intro call to steady capacity.","",{center:true})}
  <ol class="hp">${steps.map((s,i)=>`<li class="rv" style="--i:${i}"><span>${i+1}</span><h4>${s[0]}</h4><p>${s[1]}</p></li>`).join("")}</ol>
</div></section>

<section class="sec"><div class="wrap">
  ${secHead("Partnership models","Choose how you want to work.","",{center:true})}
  <div class="plans">${models.map((m,i)=>`<div class="plan rv ${m[4]?"hl":""}" style="--i:${i}" data-ph>
    <div class="pn">${m[0]}</div><div class="price-l ag-price">${m[1]}</div><div class="pd">${m[2]}</div>
    <ul>${m[3].map(x=>`<li>${ic("check")}${x}</li>`).join("")}</ul>${bookBtn("Talk to us",m[4]?"btn-primary":"btn-outline")}</div>`).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: partnership models and partner rates are drafts until confirmed.</p>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  ${secHead("FAQs","Questions agencies ask us.","",{center:true})}
  ${faqBlock(faqs)}
</div></section>

${ctaBand("Need an extra development team?","Tell us about your agency in a free call. We can start with one small pilot task.")}`;
}

/* ---------------------------------------------------------------- Our Products */
function pageProducts(){
    return `
${pageHead("Our Products","We don’t just build apps. We run our own.","Two products built, sold and supported by our team. The best proof that we can build yours.",[["Our Products"]],{pb:40})}
${C.products.map((p,i)=>`<section class="sec ${i%2?"bg-surface":""} prod-sec" id="${p.id}"><div class="wrap">
  <div class="prod-hero ${i%2?"rev":""}">
    <div class="rv">
      <div class="prod-id">${appIcon(p.icon,"lg")}<div><span class="tg ${p.c}">${p.kind}</span><h2 class="h2">${p.name}</h2></div></div>
      <p class="lead" style="margin-top:20px">${p.line}</p>
      <p class="muted" style="margin-top:14px">${p.desc}</p>
      ${p.rating?`<div class="prod-rate">${stars}<b>${p.rating}</b><span>from ${p.reviews} reviews on the Shopify App Store · 26 Nov 2026</span></div>`:""}
      <div class="btns" style="margin-top:28px"><a class="btn ${p.c==="b"?"btn-blue":"btn-primary"} btn-lg" href="${p.url}" target="_blank" rel="noopener">${p.id==="xpreorder"?brand("shopify","",false):""}${p.cta} ${ic("ext")}</a><a class="btn btn-outline btn-lg" href="#/products/${p.id}">View product ${ic("arrow")}</a></div>
    </div>
    <div class="vis-panel ${p.c==="b"?"b":""} rv" style="--i:1"><div class="browser">${PROD_SHOTS[p.id][0]()}</div></div>
  </div>
  <div class="pfeats">${p.feats.map((f,j)=>`<div class="pfeat rv" style="--i:${j%3}"><span class="ic ${p.c}">${ic(f[0])}</span><h4>${f[1]}</h4><p>${f[2]}</p></div>`).join("")}</div>
</div></section>`).join("")}
<section class="sec s-md"><div class="wrap"><div class="cs-band rv">
  <div><span class="eyebrow">Built the same way</span><h3>Need an app like these for your store?</h3><p>Custom Shopify apps and AI tools, built by the team that runs XPreOrder and XocialAI.</p></div>
  <a class="btn btn-dark btn-lg" href="#/services/shopify-app-development">Shopify app development ${ic("arrow")}</a>
</div></div></section>
${ctaBand()}`;
}

/* ---------------------------------------------------------------- Single product page (XPreOrder, XocialAI) */
const PROD_SHOTS={xpreorder:[mkXPreOrder,mkXPreStore],xocialai:[mkXocial,mkXocialPost]};
function pageProduct(p){
  const d=C.productPages[p.id], b=p.c==="b", other=C.products.find(x=>x.id!==p.id), od=C.productPages[other.id];
  const main=b?"btn-blue":"btn-primary";
  const shots=PROD_SHOTS[p.id];
  return `<div class="csp prodp ${b?"b":""}">
<section class="p-hero" style="padding-bottom:64px"><div class="wrap">
  ${crumbs([["Our Products","#/products"],[p.name]])}
  <div class="pp-hero">
    <div>
      <div class="prod-id rv">${appIcon(p.icon,"lg")}<div><span class="tg ${p.c}">${p.kind}</span><b class="pp-name">${p.name}</b></div></div>
      <h1 class="h1 rv" style="--i:1;margin-top:26px">${d.hero}</h1>
      <p class="lead rv" style="--i:2;margin-top:22px">${p.desc}</p>
      ${p.rating?`<div class="prod-rate rv" style="--i:2">${stars}<b>${p.rating}</b><span>from ${p.reviews} reviews on the Shopify App Store</span></div>`:""}
      <div class="btns rv" style="--i:3;margin-top:30px"><a class="btn ${main} btn-lg" href="${p.url}" target="_blank" rel="noopener">${p.id==="xpreorder"?brand("shopify","",false):""}${p.cta} ${ic("ext")}</a>${bookBtn(b?"Book a free demo":"Talk to the team","btn-outline btn-lg")}</div>
    </div>
    <div class="vis-panel pp-vis ${b?"b":""} rv" style="--i:2" role="img" aria-label="${p.name}: example screen">${device(shots[0])}</div>
  </div>
</div></section>

${statsBand(d.stats)}

<section class="sec"><div class="wrap">
  ${secHead("Who it’s for",d.whoH,"")}
  <div class="cs-feats">${d.who.map((w,i)=>`<div class="cs-feat rv" style="--i:${i}"><span class="ic">${ic(w[0])}</span><span class="n">0${i+1}</span><h4>${w[1]}</h4><p>${w[2]}</p></div>`).join("")}</div>
</div></section>

<section class="sec bg-surface" id="features"><div class="wrap">
  ${secHead("Features","Everything you need, nothing you don’t.","",{})}
  <div class="pfeats" style="margin-top:0">${p.feats.map((f,j)=>`<div class="pfeat rv" style="--i:${j%3}"><span class="ic ${p.c}">${ic(f[0])}</span><h4>${f[1]}</h4><p>${f[2]}</p></div>`).join("")}</div>
</div></section>

<section class="sec s-md"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">How it works</span><h2 class="h2" style="margin-top:16px">${d.stepsH}</h2></div>
  <ol class="cs-steps rv" style="--i:1">${d.steps.map((a,i)=>`<li><span>0${i+1}</span><div><h4>${a[0]}</h4><p>${a[1]}</p></div></li>`).join("")}</ol>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("Screens",d.shotsH,"")}
  <div class="cs-shots">${shots.map((m,i)=>`<figure class="cs-shot rv" style="--i:${i}"><div class="browser">${m()}</div><figcaption>${ic("eye")}${d.shots[i]}</figcaption></figure>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
  ${secHead("Use cases",d.usesH,"")}
  <div class="pp-uses">${d.uses.map((u,i)=>`<div class="pp-use rv" style="--i:${i%3}"><span class="ic">${ic("check")}</span><div><h4>${u[0]}</h4><p>${u[1]}</p></div></div>`).join("")}</div>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">Works with</span></div>
  <div class="rv" style="--i:1"><h3 class="pp-h3">${d.techH}</h3><div class="stack">${d.tech.map(t=>`<span>${t}</span>`).join("")}</div></div>
</div></section>

<section class="sec s-md"><div class="wrap"><div class="cs-band pp-price rv">
  <div><span class="eyebrow">${d.priceH}</span><h3>${d.price}</h3><p>Prototype note: prices are not repeated here so they can’t go out of date.</p></div>
  <a class="btn ${b?"btn-blue":"btn-dark"} btn-lg" href="${p.url}" target="_blank" rel="noopener">${d.priceCta} ${ic("ext")}</a>
</div></div></section>

<section class="sec bg-surface"><div class="wrap"><div class="cs-qc rv"${d.quotes.length>1?` data-qc role="group" aria-roledescription="carousel" aria-label="What users say"`:""}>
  <span class="eyebrow">What users say</span>
  <div class="qc-vp"><div class="qc-track">${d.quotes.map((q,i)=>`<figure class="cs-quote qc-slide"${i?` aria-hidden="true"`:""}>${stars}
    <blockquote>“${q[0]}”</blockquote>
    <figcaption class="who"><i></i><span><b>${q[1]}</b><span>${q[2]}</span></span></figcaption>
  </figure>`).join("")}</div></div>
  ${d.quotes.length>1?`<div class="qc-dots" role="tablist" aria-label="Choose a quote">${d.quotes.map((q,i)=>`<button role="tab" data-qi="${i}" aria-selected="${!i}" aria-label="Quote ${i+1} of ${d.quotes.length}"></button>`).join("")}</div>`:""}
  <p class="note-bar" style="justify-content:center">${ic("info")}Prototype note: these quotes are placeholders until real user reviews are added.</p>
</div></div></section>

<section class="sec"><div class="wrap cs-two">
  <div class="rv"><span class="eyebrow">FAQ</span><h2 class="h2" style="margin-top:16px">${d.faqH}</h2></div>
  <div>${faqBlock(d.faq)}</div>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  <div class="cs-next">
    <a class="nx rv" href="#/products/${other.id}"><small>Our other product</small><div class="prod-id">${appIcon(other.icon)}<h3>${other.name}</h3></div><p>${other.line}</p><span class="arrow-link">View ${other.name} ${ic("arrow")}</span></a>
    <a class="nx alt rv" style="--i:1" href="#/services/shopify-app-development"><small>Need something custom?</small><h3>Want an app or AI tool like this for your store?</h3><p>The team that builds and runs ${p.name} builds custom Shopify apps and AI agents.</p><span class="arrow-link">Shopify app development ${ic("arrow")}</span></a>
  </div>
  <p style="margin-top:28px"><a class="arrow-link ink" href="#/products">${ic("chevL")}All products</a></p>
</div></section>

${ctaBand()}
</div>`;
}

/* ---------------------------------------------------------------- Blog */
const postCover=(p,big)=>`<div class="pcov ${p.c}${big?" big":""}"><span class="pc-cat">${p.cat}</span><span class="pc-t">${p.title}</span><span class="pc-ic">${ic({"Shopify Apps":"apps","AI Agents & Automation":"chat","Integrations":"link","Performance & Analytics":"gauge","Company news":"heart"}[p.cat]||"file")}</span></div>`;
const postCard=(p,i)=>`<a class="post rv" style="--i:${i%3}" href="#/blog/${p.slug}" data-cat="${p.cat}">${postCover(p)}<div class="post-b"><span class="meta"><span class="tg ${p.c}">${p.cat}</span>${p.read} read</span><h3>${p.title}</h3><p>${p.ex}</p><span class="by">${avatar(["Mamun","Sara Rahman","Nadia Karim","Rafi Ahmed","Imran Hossain"].indexOf(p.author)%5+0)}<span><b>${p.author}</b>${p.date}</span></span></div></a>`;
function pageBlog(){
  const P=C.posts, f=P.find(p=>p.feat), rest=P.filter(p=>p!==f);
  const cats=["All",...new Set(P.map(p=>p.cat))];
  return `
${pageHead("Blog","Notes on Shopify apps, AI agents and building things that last.","Practical guides from the team that builds them. No fluff, no keyword stuffing.",[["Blog"]],{pb:28,cls:"ph-compact"})}
<section style="padding-bottom:36px"><div class="wrap">
  <a class="post-feat rv" href="#/blog/${f.slug}">${postCover(f,true)}<div><span class="meta"><span class="tg ${f.c}">${f.cat}</span>Featured · ${f.read} read</span><h2>${f.title}</h2><p>${f.ex}</p><span class="by">${avatar(1)}<span><b>${f.author}</b>${f.date}</span></span><span class="arrow-link">Read the article ${ic("arrow")}</span></div></a>
</div></section>
<section class="sec s-sm" style="padding-top:0"><div class="wrap">
  <div class="filters rv" role="group" aria-label="Filter posts">${cats.map((c,i)=>`<button aria-pressed="${i===0}" data-pf="${c}">${c}</button>`).join("")}</div>
  <div class="posts" id="pg">${rest.map(postCard).join("")}</div>
  <nav class="pager rv" aria-label="Blog pages">
    <button class="pg-b" disabled>${ic("chevL")}Previous</button>
    <span class="pg-n"><button aria-current="page" aria-label="Page 1">1</button><button data-nr="Prototype: page 2 lists older posts once they’re published." aria-label="Page 2">2</button><button data-nr="Prototype: page 3 lists older posts once they’re published." aria-label="Page 3">3</button></span>
    <button class="pg-b" data-nr="Prototype: page 2 lists older posts once they’re published.">Next${ic("chevR")}</button>
  </nav>
  <div class="news rv"><div><h3>Get one useful email a month.</h3><p>New guides on Shopify apps and AI agents. Unsubscribe any time.</p></div><form class="news-f" data-fake="Thanks. You’re on the list (prototype: nothing was sent)."><label class="sr" for="nl-e">Work email</label><input id="nl-e" type="email" placeholder="you@company.com" required><button class="btn btn-dark" type="submit">Subscribe</button></form></div>
  <p class="note-bar rv">${ic("info")}Prototype note: the blog launches in phase 2, once the first 3 posts are published (brief §15). Posts here show the layout.</p>
</div></section>
${ctaBand()}`;
}
const POST_BODY={
 "shopify-scripts-to-functions":`
  <p class="lede">On 30 June 2026 Shopify Scripts stopped running. On 26 August, checkout.liquid and Additional Scripts followed. If your store relied on any of them, some of your checkout logic has quietly gone.</p>
  <h2 id="s1">What stopped working</h2>
  <ul><li>Line item scripts: tiered discounts, “buy X get Y”, bundle pricing</li><li>Shipping scripts: hiding, renaming or reordering shipping rates</li><li>Payment scripts: hiding payment methods for some customers or carts</li><li>checkout.liquid edits and Additional Scripts on the thank-you page</li></ul>
  <h2 id="s2">What replaces each one</h2>
  <div class="tbl"><div class="tr th"><span>Old</span><span>New</span></div><div class="tr"><span>Line item scripts</span><span>Discount Functions</span></div><div class="tr"><span>Shipping scripts</span><span>Delivery customisation Functions</span></div><div class="tr"><span>Payment scripts</span><span>Payment customisation Functions</span></div><div class="tr"><span>checkout.liquid</span><span>Checkout UI extensions</span></div><div class="tr"><span>Additional Scripts</span><span>Customer events (web pixels)</span></div></div>
  <div class="callout">${ic("info")}<p><b>Functions run inside Shopify.</b> They’re fast, they don’t depend on your theme, and they keep working when Shopify updates checkout.</p></div>
  <h2 id="s3">A migration checklist</h2>
  <ol><li>Export every script and write down, in plain words, what it does.</li><li>Check whether a native discount or an existing app already covers it.</li><li>Build the rest as Functions in a custom app, one Function per rule.</li><li>Test on a development store with real products and edge cases.</li><li>Launch, and watch orders and discount usage for the first week.</li></ol>
  <h2 id="s4">What a Function looks like</h2>
  <pre class="code-b"><code>export function run(input) {
  const qty = input.cart.lines.reduce((n, l) =&gt; n + l.quantity, 0);
  if (qty &lt; 2) return { discounts: [] };
  return { discounts: [{ message: "Buy 2, save 15%",
    targets: [{ orderSubtotal: { excludedVariantIds: [] } }],
    value: { percentage: { value: 15 } } }] };
}</code></pre>
  <h2 id="s5">How long does it take?</h2>
  <p>A single discount rule can be live in a few days. A store with ten scripts and checkout edits usually takes two to four weeks, including testing.</p>`,
 "ai-support-bot-rules":`
  <p class="lede">An AI support bot can answer most questions in seconds. It can also lose customers’ trust in one bad answer. These are the rules we build into every bot.</p>
  <h2 id="s1">1. Say it’s an AI</h2><p>Every conversation starts by saying so, and a person is always one tap away.</p>
  <h2 id="s2">2. Answer only from approved sources</h2><p>Your catalogue, policies and order data. If the answer isn’t there, it says so.</p>
  <h2 id="s3">3. Never invent prices or promises</h2><p>Prices, discounts and delivery dates come from fixed rules, not from the model.</p>
  <div class="callout">${ic("shield")}<p><b>Businesses can be held to what their bot says.</b> Design for that from day one.</p></div>
  <h2 id="s4">4. Hand off with context</h2><p>When a person takes over, they see the whole conversation. The customer never repeats themselves.</p>
  <h2 id="s5">5. Log everything and review weekly</h2><p>Unanswered questions show what to add to your help centre.</p>`,
};
function pagePost(p){
  const more=C.posts.filter(x=>x!==p).slice(0,3);
  const body=POST_BODY[p.slug]||`<p class="lede">${p.ex}</p><div class="callout">${ic("info")}<p><b>Prototype:</b> this article’s full text is still being written. The layout is the same as the featured article.</p></div><h2 id="s1">The short version</h2><p>${p.ex}</p><h2 id="s2">What to do next</h2><p>Book a free call and we’ll look at your store with you.</p>`;
  const toc=[...body.matchAll(/<h2 id="(s\d)">([^<]+)<\/h2>/g)];
  return `
<article class="art"><section class="p-hero" style="padding-bottom:40px"><div class="wrap">
  ${crumbs([["Blog","#/blog"],[p.cat]])}
  <div class="art-head"><span class="meta rv"><span class="tg ${p.c}">${p.cat}</span>${p.date} · ${p.read} read</span><h1 class="h1 rv" style="--i:1">${p.title}</h1>
  <div class="by rv" style="--i:2">${avatar(1)}<span><b>${p.author}</b>Xubitar</span></div></div>
  <div class="rv" style="margin-top:44px">${postCover(p,true)}</div>
</div></section>
<section class="sec s-sm" style="padding-top:24px"><div class="wrap art-grid">
  <aside class="art-toc"><b>On this page</b>${toc.map(t=>`<a href="#${t[1]}" data-toc>${t[2]}</a>`).join("")}<div class="share"><span>Share</span>${["linkedin","x","facebook"].map(n=>`<a href="#" aria-label="Share on ${n}" data-nr="Share links open the network’s share dialog.">${brand(n,"",false)}</a>`).join("")}</div></aside>
  <div class="prose">${body}
    <div class="art-cta"><div><b>Need help with this on your store?</b><span>Book a free call. You’ll get a straight answer.</span></div>${bookBtn()}</div></div>
</div></section></article>
<section class="sec s-md bg-surface"><div class="wrap">
  <div class="sec-row">${secHead("Keep reading","More from the blog.","")}<a class="arrow-link ink rv" href="#/blog">All posts ${ic("arrow")}</a></div>
  <div class="posts">${more.map(postCard).join("")}</div>
</div></section>`;
}

/* ---------------------------------------------------------------- Careers */
function pageCareers(){
  const perks=[["clock","Hybrid, sane hours","Sunday–Thursday, with flexible start times."],["rocket","Real products","Work on client projects and our own apps."],["book","Learning budget","Courses, books and conference tickets."],["heart","Health cover","For you and your family."],["users","Small senior team","Direct access to clients and leads."],["zap","Modern stack","React, Shopify Functions, LLM APIs, n8n."]];
  return `
${pageHead("Careers","Build Shopify apps and AI agents with a small, senior team.","We hire people who like shipping real things, writing clearly and owning their work.",[["Careers"]],{pb:56,extra:`<div class="btns rv" style="--i:3;margin-top:30px"><a class="btn btn-primary btn-lg" href="#roles">See open roles ${ic("arrow")}</a></div>`})}
<section class="sec s-sm"><div class="wrap"><div class="team-strip rv">${C.about.team.map(t=>`<span>${avatar(t[2])}</span>`).join("")}<p><b>12 people</b> in Dhaka, working with clients in Australia, the UK, Europe and the US.</p></div></div></section>
<section class="sec bg-surface"><div class="wrap">
  ${secHead("Why Xubitar","What you get.","")}
  <div class="vals six">${perks.map((v,i)=>`<div class="val rv" style="--i:${i%3}"><span class="ic">${ic(v[0])}</span><h3>${v[1]}</h3><p>${v[2]}</p></div>`).join("")}</div>
</div></section>
<section class="sec" id="roles"><div class="wrap">
  ${secHead("Open roles",`${C.jobs.length} roles open now.`,"")}
  <div class="jobs">${C.jobs.map((j,i)=>`<a class="job rv" style="--i:${i}" href="#/careers/${j.slug}"><div><h3>${j.title}</h3><p>${j.sum}</p></div><div class="job-meta"><span>${ic("briefcase")}${j.team}</span><span>${ic("pin")}${j.loc}</span><span>${ic("clock")}${j.type}</span></div><span class="go">${ic("arrow")}</span></a>`).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: roles and benefits are placeholders until HR confirms them.</p>
</div></section>
<section class="sec s-md bg-surface"><div class="wrap">
  ${secHead("Hiring process","Four steps, about two weeks.","",{center:true})}
  <ol class="hp">${[["Apply","Send your CV or portfolio. We reply within a week."],["Intro call","30 minutes with the team lead."],["Practical task","A small, paid task, close to real work."],["Meet the team","A final chat and an offer."]].map((s,i)=>`<li class="rv" style="--i:${i}"><span>${i+1}</span><h4>${s[0]}</h4><p>${s[1]}</p></li>`).join("")}</ol>
</div></section>
<section class="sec s-md"><div class="wrap"><div class="cs-band rv"><div><span class="eyebrow">Don’t see your role?</span><h3>Tell us what you’d build with us.</h3><p>We read every open application.</p></div><a class="btn btn-dark btn-lg" href="mailto:careers@xubitar.com">${ic("mail")}careers@xubitar.com</a></div></div></section>`;
}
function pageJob(j){
  return `
<section class="p-hero" style="padding-bottom:40px"><div class="wrap">
  ${crumbs([["Careers","#/careers"],[j.title]])}
  <div class="ph-head"><span class="eyebrow rv">${j.team}</span><h1 class="h1 rv" style="--i:1;margin-top:20px">${j.title}</h1><p class="lead rv" style="--i:2;margin-top:20px">${j.sum}</p>
  <div class="job-meta big rv" style="--i:3"><span>${ic("pin")}${j.loc}</span><span>${ic("clock")}${j.type}</span><span>${ic("briefcase")}${j.exp}</span></div></div>
</div></section>
<section class="sec s-sm" style="padding-top:16px"><div class="wrap job-grid">
  <div class="prose">
    <h2>About the role</h2><p>${j.sum} You’ll work in a small team, demo your work to clients every week, and own what you ship.</p>
    <h2>What you’ll do</h2><ul>${j.resp.map(x=>`<li>${x}</li>`).join("")}</ul>
    <h2>What you bring</h2><ul>${j.req.map(x=>`<li>${x}</li>`).join("")}</ul>
    <h2>Nice to have</h2><ul>${j.nice.map(x=>`<li>${x}</li>`).join("")}</ul>
    <h2>What we offer</h2><ul><li>Competitive salary, reviewed every year</li><li>Hybrid work, Sunday–Thursday</li><li>Learning budget and health cover</li><li>Work on our own products as well as client projects</li></ul>
  </div>
  <aside class="apply rv" id="apply"><h3>Apply for this role</h3>
    <form class="form-stack" data-fake="Application received (prototype: nothing was sent). We reply within a week.">
      <div class="fld"><label for="ap-n">Full name</label><input id="ap-n" required autocomplete="name" placeholder="Your full name"></div>
      <div class="fld"><label for="ap-e">Email</label><input id="ap-e" type="email" required autocomplete="email" placeholder="you@example.com"></div>
      <div class="fld"><label for="ap-l">CV or portfolio link</label><input id="ap-l" type="url" placeholder="https://"></div>
      <div class="fld"><label for="ap-m">Why this role? <span class="opt">Optional</span></label><textarea id="ap-m" placeholder="A few lines about you and why this role fits"></textarea></div>
      <button class="btn btn-primary" type="submit">Send application</button>
      <small class="muted">We use your details only for this application. <a class="ul" href="#/privacy">Privacy policy</a></small>
    </form></aside>
</div></section>`;
}

/* ---------------------------------------------------------------- Contact (brief §12.2, §13) */
function pageContact(){
  const svc=[...C.menu.flatMap(g=>g.items.map(S)).filter(s=>!s.pillar||s.group==="shopify").map(s=>s.name),"Others"];
  const K=C.contact;
  return `
${pageHead("Contact","Contact our team.","Message us on WhatsApp, send an email, book a free call or use the short form. A person reads every message.",[["Contact"]],{pb:40})}
<section class="sec s-sm" style="padding-top:8px"><div class="wrap contact-grid">
  <div class="cform rv" id="cform">
    <form id="cf" novalidate>
      <div class="cf-p">
        <div class="two"><div class="fld"><label for="c-n">Name</label><input id="c-n" required autocomplete="name" placeholder="Your full name"></div><div class="fld"><label for="c-e">Email</label><input id="c-e" type="email" required autocomplete="email" placeholder="you@yourstore.com"></div></div>
        <div class="fld"><span class="lbl" id="c-s-l">Service needed</span><div class="combo" data-combo>
          <input type="hidden" name="service" value="${svc[0]}">
          <button type="button" class="combo-btn" id="c-s" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="c-s-l c-s"><span class="combo-v">${svc[0]}</span>${ic("chevD")}</button>
          <div class="combo-pop">
            <div class="combo-q">${ic("search")}<input type="text" role="combobox" aria-expanded="true" aria-controls="c-s-list" aria-autocomplete="list" aria-label="Search services" autocomplete="off" placeholder="Search services"></div>
            <ul id="c-s-list" role="listbox" aria-labelledby="c-s-l">${svc.map((s,i)=>`<li role="option" id="c-s-o${i}" aria-selected="${!i}">${s}</li>`).join("")}</ul>
          </div></div></div>
        <div class="fld"><label for="c-m">What do you need?</label><textarea id="c-m" placeholder="For example: a bundle feature, an AI support bot, a slow store…"></textarea></div>
        <div class="cf-send"><button class="btn btn-primary btn-lg" type="submit">Send message ${ic("send")}</button><small class="muted">Protected by Cloudflare Turnstile. We use your details only to reply. <a class="ul" href="#/privacy">Privacy policy</a></small></div>
      </div>
    </form>
    <div class="cf-done"><span class="ok">${ic("check")}</span><h3>Thanks, we’ve got it.</h3><p>A person will reply within a few hours. Want to skip the wait?</p>${bookBtn("Book a free call now")}</div>
  </div>
  <aside class="cside">
    <button class="cbox main rv" data-book><span class="ic">${ic("cal")}</span><span><b>Book a free call</b><small>Pick a time · Google Meet</small></span>${ic("arrow")}</button>
    <a class="cbox rv" href="#" data-nr="WhatsApp opens wa.me/&lt;number&gt; with a prefilled message. Number pending (Q7)."><span class="ic wa">${brand("whatsapp","",false)}</span><span><b>WhatsApp</b><small data-ph>${K.whatsapp} ${PH()}</small></span>${ic("arrow")}</a>
    <button class="cbox rv" data-tawk><span class="ic tk">${ic("msg")}<i class="pulse" aria-hidden="true"></i></span><span><b>Live chat</b><small>Chat with a person now</small></span>${ic("arrow")}</button>
    <a class="cbox rv" href="mailto:support@xubitar.com"><span class="ic">${ic("mail")}</span><span><b>Email us</b><small>${K.email}</small></span>${ic("arrow")}</a>
    <div class="office rv">${/* Office row, add back when the address is confirmed:
      <div class="row">${ic("pin")}<span><b>Office</b>Dhaka, Bangladesh</span></div> */""}<div class="row">${ic("clock")}<span><b>Hours</b>${localHours()}</span></div><div class="row">${ic("info")}<span><b>Reply time</b>Within a few hours</span></div></div>
  </aside>
</div></section>`;
}

/* ---------------------------------------------------------------- Legal + cookies */
function pageLegal(k){
  const L=C.legal[k];
  const body=k==="cookies"
    ?`<p class="lede">${L.intro}</p><div class="ck-list">${L.cats.map((c,i)=>`<div class="ck"><div><h2 id="s${i}">${c[0]}</h2><p>${c[1]}</p></div><label class="sw"><input type="checkbox" data-k="${ckId(c[0])}" ${c[2]?"checked disabled":""} aria-label="${c[0]} cookies"><span></span></label></div>`).join("")}</div>
      <div class="btns" style="margin-top:28px"><button class="btn btn-primary" data-ck="save">Save my choices</button><button class="btn btn-outline" data-ck="all">Accept all</button><button class="btn btn-outline" data-ck="none">Necessary only</button></div>`
    :`<p class="lede">${L.intro}</p>${L.secs.map((s,i)=>`<h2 id="s${i}">${i+1}. ${s[0]}</h2><p>${s[1]}</p>`).join("")}`;
  const toc=k==="cookies"?L.cats.map((c,i)=>[`s${i}`,c[0]]):L.secs.map((s,i)=>[`s${i}`,s[0]]);
  return `
${pageHead("Legal",L.title,`Last updated ${L.updated}`,[["Legal"],[L.title]],{pb:32})}
<section class="sec s-sm" style="padding-top:16px"><div class="wrap art-grid">
  <aside class="art-toc"><b>On this page</b>${toc.map(t=>`<a href="#${t[0]}" data-toc>${t[1]}</a>`).join("")}<div class="legal-nav">${[["privacy","Privacy policy"],["terms","Terms of use"],["cookies","Cookie settings"]].map(x=>`<a href="#/${x[0]}" class="${x[0]===k?"on":""}">${x[1]}</a>`).join("")}</div></aside>
  <div class="prose legal">${body}<div class="callout">${ic("info")}<p><b>Draft for review.</b> This text is a starting point and must be checked by a lawyer before launch.</p></div></div>
</div></section>`;
}

function page404(){
  return `<section class="nf"><div class="wrap"><span class="big">404</span><h1 class="h2">This page doesn’t exist.</h1><p class="lead">It may have moved when we rebuilt the site.</p><div class="btns" style="justify-content:center;margin-top:28px"><a class="btn btn-primary btn-lg" href="#/">Go to the homepage</a><a class="btn btn-outline btn-lg" href="#/services">See our services</a></div></div></section>`;
}
