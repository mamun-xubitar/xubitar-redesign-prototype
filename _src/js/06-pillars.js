/* ---------------------------------------------------------------- Shopify service page */
function pageShopify(){
  const probs=[["“No app does exactly what we need.”","You run three apps and a spreadsheet to fake one feature."],["“Our checkout logic stopped working.”","Scripts and checkout.liquid are gone. Custom logic now needs Functions."],["“Theme hacks slow the store down.”","Copied snippets and old apps load scripts on every page."],["“Apps break after API updates.”","Shopify ships a new API version every quarter."]];
  const offers=[["apps","Custom & public apps","Private apps for your store, or public apps for the App Store."],["code","Shopify Functions","Discounts, shipping and payment rules, bundles at checkout."],["card","Checkout & account extensions","Blocks in checkout, thank-you and customer account pages."],["layers","Theme app extensions","Theme blocks merchants can edit, with no code in the theme."],["box","Preorders, bundles, B2B","Selling models Shopify doesn’t cover out of the box."],["globe","International selling","Shopify Markets setup: currencies, languages, domains."],["refresh","Scripts migration","Move retired Scripts and checkout.liquid logic to Functions."],["shield","Ongoing support","Monthly hours, fixes and API version upgrades."]];
  const faqs=[["Do you build public apps or custom apps for one store?","Both. Custom apps are built for one store or organisation. Public apps go through Shopify App Store review. We build and run our own public app, XPreOrder."],["Our Shopify Scripts stopped working. Can you replace them?","Yes. We rebuild discount, shipping and payment logic as Shopify Functions, and checkout customisations as checkout UI extensions."],["How long does a custom app take?","It depends on scope. After the first call you get a written plan with a timeline and a fixed quote, so you know before we start."],["Do you maintain the app after launch?","Yes, through an optional monthly support plan: bug fixes, API version upgrades and small improvements."],["Will it slow down my store?","No. We use theme app extensions and Functions, which Shopify loads efficiently, instead of scripts injected into the theme."]];
  return `
<section class="p-hero"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${ic("chevR")}<a href="#/services">Services</a>${ic("chevR")}<span>Shopify App Development</span></nav>
  <div class="p-hero-grid">
    <div>
      <span class="for rv">${ic("bag")}For Shopify and Shopify Plus merchants</span>
      <h1 class="h1 rv" style="--i:1">Custom Shopify apps for what your store can’t do yet.</h1>
      <p class="lead rv" style="--i:2">When Shopify and existing apps fall short, we build it: custom apps, checkout logic and store features, made to keep working through Shopify’s updates.</p>
      <div class="btns rv" style="--i:3">${bookBtn("Book a 15-min call about your store","btn-primary btn-lg")}</div>
      <div class="facts rv" style="--i:4"><div><b>XPreOrder ${stars}</b>Our own App Store app</div><div><b>GraphQL-first</b>Admin API, Functions</div><div><b>Support plans</b>After launch</div></div>
    </div>
    <div class="vis-panel rv" style="--i:2" role="img" aria-label="Shopify Function code and the bundle discount it applies at checkout">
      <div class="browser" style="border-radius:14px">${mkCode()}</div>
      <div class="float" style="right:-18px;bottom:-28px;width:260px;padding:16px;font-size:13px">
        <div style="display:flex;justify-content:space-between;font-weight:600;margin-bottom:10px">Order summary <span style="color:var(--muted);font-weight:500">2 items</span></div>
        <div style="display:flex;justify-content:space-between;color:var(--muted)"><span>Subtotal</span><span>$76.00</span></div>
        <div style="display:flex;justify-content:space-between;color:var(--green);font-weight:600;margin-top:6px"><span>Bundle: save 15%</span><span>−$11.40</span></div>
        <div style="display:flex;justify-content:space-between;font-weight:600;margin-top:10px;padding-top:10px;border-top:1px solid var(--line)"><span>Total</span><span>$64.60</span></div>
      </div>
    </div>
  </div>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("Problems we solve","Sound familiar?","")}
  <div class="probs">${probs.map((p,i)=>`<div class="prob rv" style="--i:${i}"><span class="q">“</span><h4>${p[0].replace(/[“”]/g,"")}</h4><p>${p[1]}</p></div>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
  ${secHead("What we build","Everything Shopify can be extended with.","Built on Shopify’s current tools: Functions, extensions and the GraphQL Admin API.")}
  <div class="offers rv">${offers.map(o=>`<div class="offer"><span class="ic">${ic(o[0])}</span><h4>${o[1]}</h4><p>${o[2]}</p></div>`).join("")}</div>
</div></section>

<section class="sec bg-surface"><div class="wrap why">
  <div class="rv"><span class="eyebrow">Why now</span><h2 class="h2" style="margin-top:16px">Shopify changed how custom logic works in 2026.</h2><p class="lead" style="margin-top:18px">If your store relied on Scripts or checkout.liquid, that logic has stopped running. We move it to Functions and extensions.</p><div class="btns" style="margin-top:28px">${bookBtn("Check my store","btn-dark")}</div></div>
  <div class="timeline rv" style="--i:1">
    <div class="tl-item"><span class="d">30 Jun 2026</span><div><h4>Shopify Scripts stopped running</h4><p>Discount, shipping and payment scripts now need Shopify Functions.</p></div></div>
    <div class="tl-item"><span class="d">26 Aug 2026</span><div><h4>checkout.liquid and Additional Scripts ended</h4><p>Checkout and thank-you customisations now use checkout UI extensions.</p></div></div>
    <div class="tl-item"><span class="d">Every quarter</span><div><h4>A new API version</h4><p>Each version is supported for at least 12 months, so custom apps need regular upkeep.</p></div></div>
    <div class="tl-item"><span class="d">Since 2025</span><div><h4>GraphQL-first Admin API</h4><p>REST is legacy. New public apps must use GraphQL.</p></div></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-row">${secHead("Work","Shopify apps we’ve built.","")}<a class="arrow-link ink rv" href="#/case-studies">See all work ${ic("arrow")}</a></div>
  <div class="work-grid">${["xpreorder","bundles","importer"].map((id,i)=>tile(W(id),i)).join("")}</div>
</div></section>

<section class="sec s-sm"><div class="wrap">
  <div class="cs rv">
    <div class="cs-vis"><div class="browser" style="width:100%">${mkBundlesAdmin()}</div></div>
    <div class="cs-body"><span class="label">Case study · Shopify app</span><h3>Quantity breaks and mix-and-match bundles, without theme hacks.</h3>
      <dl class="cs-flow">
        <div><dt>Problem</dt><dd>“We want ‘buy more, save more’ bundles without slow theme hacks or fragile scripts.”</dd></div>
        <div><dt>Solution</dt><dd>An embedded admin app, a Shopify Function that applies discounts at checkout, and a theme app extension on the product page.</dd></div>
        <div class="res"><dt>Result</dt><dd data-ph>Average order value up 18% on stores using bundles ${PH("Unverified")}</dd></div>
      </dl>
      <a class="arrow-link" href="#/case-studies/bundles-app">Read the case study ${ic("arrow")}</a></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-row">${secHead("Ongoing support","Keep your apps healthy after launch.","Monthly plans for fixes, API upgrades and small improvements.")}<a class="arrow-link ink rv" href="#/services/shopify-maintenance">Maintenance &amp; support ${ic("arrow")}</a></div>
  ${plansBlock()}
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("How it works","Clear steps, weekly demos, no surprises.","")}
  ${stepsBlock()}
  <div class="rel" style="margin-top:96px">
    <div class="rv"><span class="eyebrow">How we keep it reliable</span><h3 class="h3" style="font-size:30px;letter-spacing:-.03em;margin-top:14px">Built to keep working through Shopify’s updates.</h3></div>
    <div class="rel-list rv" style="--i:1">${[["test","Tested on development stores","Every release is tested on a dev store with real product data."],["refresh","API versions tracked","We upgrade before a version is retired, not after it breaks."],["bell","Monitoring and alerts","Errors and failed webhooks alert us before your customers notice."],["file","Documented handover","Docs and access stay with you. No lock-in."]].map(r=>`<div><span class="ic">${ic(r[0])}</span><span><h4>${r[1]}</h4><p>${r[2]}</p></span></div>`).join("")}</div>
  </div>
</div></section>

<section class="sec s-md"><div class="wrap">
  ${secHead("Tools and platforms","What we build with.","",{center:true})}
  <div class="tools rv">${["Shopify Admin GraphQL API","Shopify Functions","Checkout UI extensions","Theme app extensions","Shopify CLI","Polaris","React Router","Liquid","Shopify Markets","Webhooks"].map(t=>`<span class="tool"><i>${t.split(" ").map(w=>w[0]).join("").slice(0,2)}</i>${t}</span>`).join("")}</div>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  ${secHead("FAQs","Questions merchants ask us.","",{center:true})}
  ${faqBlock(faqs)}
</div></section>

${ctaBand("Tell us what your store needs.","Book a 15-minute call about your store. You’ll get a straight answer on whether we can help.","Book a 15-min call about your store")}`;
}

/* ---------------------------------------------------------------- AI page */
function pageAI(){
  const agents=[
    {slug:"ai-support-bot",t:"AI support bot",d:"Answers questions about products, shipping, returns and order status, 24/7. Hands off to a person when needed.",c:["Store catalogue","Policies","Order data","Helpdesk"],
     v:`<div class="mini"><span class="msg u" style="align-self:flex-end;background:var(--ink);color:#fff">What’s your return policy?</span><span class="msg a" style="background:var(--blue-tint)">30 days, free returns in the US. Want me to start one for order #1042?</span><span class="msg u" style="align-self:flex-end;background:var(--ink);color:#fff">Yes please</span><span class="msg a" style="background:var(--blue);color:#fff;font-weight:500">✓ Return label sent to your email</span></div>`},
    {slug:"ai-shopping-agent",t:"In-store AI shopping agent",d:"Helps shoppers find and compare products, answers sizing and fit questions, and adds items to the cart.",c:["Shopify agent tools","Catalog & cart","Size charts"],
     v:`<div class="mini"><span class="msg u" style="align-self:flex-end;background:var(--ink);color:#fff">Warm hat for hiking?</span><div class="prod-row"><div class="prod-c sel"><div class="im">${beanie()}</div><b>Merino Beanie</b><span>$32</span></div><div class="prod-c"><div class="im">${cap("#3B4A3F","#2A362E")}</div><b>Trail Cap</b><span>$38</span></div></div><span class="msg a" style="background:var(--blue);color:#fff;font-weight:500">✓ Added to cart</span></div>`},
    {slug:"ai-call-agent",t:"AI call agent",d:"Answers incoming calls: order status, opening hours, FAQs. Takes messages and forwards to a person.",c:["Phone number","Order data","Team inbox"],
     v:`<div class="mini" style="gap:10px"><div style="display:flex;align-items:center;gap:10px"><span style="width:36px;height:36px;border-radius:11px;background:var(--blue);color:#fff;display:grid;place-items:center">${ic("phone").replace("<svg","<svg width=\"17\"")}</span><div><b style="display:block;font-size:13px">Incoming call</b><span style="color:var(--muted)">Answered by AI · 1:12</span></div></div><div class="wave" style="height:26px;margin:2px 0">${Array.from({length:30},(_,i)=>`<i style="--h:${25+Math.round(Math.abs(Math.sin(i*1.3))*75)}%;--dl:${(i%6)*.09}s"></i>`).join("")}</div><div style="display:flex;flex-direction:column;gap:5px"><span style="display:flex;gap:7px;align-items:center">${ic("check").replace("<svg","<svg width=\"13\" style=\"color:var(--blue)\"")}Said it’s an AI at the start</span><span style="display:flex;gap:7px;align-items:center">${ic("check").replace("<svg","<svg width=\"13\" style=\"color:var(--blue)\"")}Order status read out</span><span style="display:flex;gap:7px;align-items:center">${ic("check").replace("<svg","<svg width=\"13\" style=\"color:var(--blue)\"")}Summary sent to team</span></div></div>`},
  ];
  const biz=[["flow","n8n workflow automation","Leads, CRM, email and reports that run themselves. Built on your own n8n by default.",["New lead → enrich → CRM","Weekly report to Slack","Invoice data into accounting"]],["book","RAG chatbots","An assistant trained on your documents, help centre or policies, that cites its sources.",["Internal knowledge assistant","Customer help centre bot","Policy and HR Q&A"]],["zap","AI steps in your processes","Sort emails, draft replies and extract data, with a person approving each step.",["Email triage and drafts","Data from PDFs and invoices","Human approval built in"]]];
  const cmp=[["Answers common questions","Yes","Yes"],["Uses your own data (ERP, helpdesk, PDFs)","Limited","Yes"],["Takes actions (cart, returns, order lookup)","Basic","Yes"],["WhatsApp and phone channels","Chat only","Yes"],["Your brand voice and fixed price rules","Limited","Yes"],["Reporting and human handoff","Basic","Yes"]];
  const faqs=[["Will customers know they’re talking to an AI?","Yes. Our agents always say they are AI and offer a person. This follows the EU AI Act transparency rules and builds trust."],["Shopify already has an AI chat. Why build a custom one?","Shopify Inbox’s agent covers the basics. We build when a store needs more: its own data sources, real actions, WhatsApp and phone, its brand voice, reporting and human handoff."],["Can the bot promise discounts or prices by mistake?","No. Answers come from approved sources, and prices, discounts and promises follow fixed rules. Businesses can be held to what their bot says, so we design for that."],["Is our customer data used to train AI models?","No. Client data is not used to train AI models. We sign a data processing agreement where customer data passes through our systems."],["Can the call agent make outbound calls?","Not at launch. We build inbound call agents only, because outbound AI calls need prior consent in many places, including the US."]];
  return `
<section class="p-hero"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${ic("chevR")}<a href="#/services">Services</a>${ic("chevR")}<span>AI Agents &amp; Automation</span></nav>
  <div class="p-hero-grid">
    <div>
      <span class="for b rv">${ic("chat")}For Shopify stores and growing businesses</span>
      <h1 class="h1 rv" style="--i:1">AI that answers customers, helps shoppers buy and picks up the phone.</h1>
      <p class="lead rv" style="--i:2">Connected to your own store data, on chat, WhatsApp and phone, with a person always in control.</p>
      <div class="btns rv" style="--i:3">${bookBtn("Book a 15-min AI demo","btn-primary btn-lg")}<a class="btn btn-outline btn-lg" href="#agents">See the agents ${ic("arrow")}</a></div>
      <div class="facts rv" style="--i:4"><div><b>Says it’s an AI</b>Always, with a person on hand</div><div><b>Your data only</b>Not used to train models</div><div><b>Inbound calls</b>At launch</div></div>
    </div>
    <div class="vis-panel b rv" style="--i:2;padding:40px 40px 40px 56px" role="img" aria-label="An AI support chat with handoff to a person, and an AI-answered phone call">
      <div style="max-width:380px">${AI_PANELS[0].html()}</div>
      <div class="float" style="right:-16px;top:40px;display:flex;align-items:center;gap:12px;padding:12px 16px 12px 12px;font-size:13px;line-height:1.35"><span style="width:38px;height:38px;border-radius:11px;background:var(--blue);color:#fff;display:grid;place-items:center">${ic("phone").replace("<svg","<svg width=\"17\"")}</span><div><b style="display:block">Call answered by AI</b><small style="color:var(--muted);font-size:12px">Opening hours · 0:22</small></div></div>
      <div class="float" style="right:24px;bottom:-22px;display:flex;align-items:center;gap:12px;padding:12px 16px 12px 12px;font-size:13px;line-height:1.35"><span style="width:38px;height:38px;border-radius:11px;background:var(--green-tint);color:var(--green);display:grid;place-items:center">${ic("user").replace("<svg","<svg width=\"17\"")}</span><div><b style="display:block">Sara joined the chat</b><small style="color:var(--muted);font-size:12px">Human handoff · 40 sec</small></div></div>
    </div>
  </div>
</div></section>

<section class="sec bg-surface" id="agents"><div class="wrap">
  <div class="sec-row">${secHead("What we build","Three agents for Shopify stores. More for any business.","",{c:"blue"})}
    <div class="track-switch rv" role="tablist"><button role="tab" aria-selected="true" data-track="0">${ic("bag")}For Shopify stores</button><button role="tab" aria-selected="false" data-track="1">${ic("store")}For any business</button></div></div>
  <div class="track on" data-trackp="0"><div class="agents">${agents.map((a,i)=>`<a class="agent rv" style="--i:${i}" href="#/services/${a.slug}"><div class="av">${a.v}</div><div class="bd"><h3>${a.t}${ic("arrow")}</h3><p>${a.d}</p><div class="conn"><small>Connected to</small><div>${a.c.map(x=>`<span>${x}</span>`).join("")}</div></div></div></a>`).join("")}</div></div>
  <div class="track" data-trackp="1"><div class="biz">${biz.map(b=>`<a class="biz-c" href="#/services/${["ai-workflow-automation","rag-chatbots","ai-workflow-automation"][biz.indexOf(b)]}"><span class="ic">${ic(b[0])}</span><h3>${b[1]}</h3><p>${b[2]}</p><ul>${b[3].map(x=>`<li>${ic("check")}${x}</li>`).join("")}</ul><span class="arrow-link blue">Learn more ${ic("arrow")}</span></a>`).join("")}</div></div>
</div></section>

<section class="sec"><div class="wrap why">
  <div class="rv"><span class="eyebrow blue">Why custom</span><h2 class="h2" style="margin-top:16px">Shopify’s built-in AI chat is a good start. We build what comes next.</h2><p class="lead" style="margin-top:18px">Shopify Inbox now includes a no-code AI agent. When a store needs its own data, real actions and more channels, it needs a custom agent.</p></div>
  <div class="cmp rv" style="--i:1">
    <div class="cmp-row hd"><div>Capability</div><div>Built-in chat</div><div class="us">Custom by Xubitar</div></div>
    ${cmp.map(r=>`<div class="cmp-row"><div>${r[0]}</div><div class="m">${r[1]==="Yes"?ic("check"):""}${r[1]}</div><div class="us y">${ic("check")}<b style="font-weight:600;color:var(--ink)">${r[2]}</b></div></div>`).join("")}
  </div>
</div></section>

<section class="sec bg-surface"><div class="wrap rel">
  <div class="rv"><span class="eyebrow blue">Safe and reliable</span><h2 class="h2" style="margin-top:16px">A person stays in control.</h2><p class="lead" style="margin-top:18px">AI that talks to your customers needs rules. These come standard with every agent we build.</p></div>
  <div class="rel-list rv" style="--i:1">${[["eye","Always says it’s an AI","And offers a person, in chat and at the start of every call."],["shield","Approved answers only","Prices, discounts and promises follow fixed rules."],["phone","Call consent rules","Follows the recording consent rules of your country or state."],["lock","Your data stays yours","Client data is not used to train AI models."],["bell","Logs and alerts","Every conversation logged, failures alert the team."],["test","Tested with real data","Before launch, on real questions from your store."]].map(r=>`<div><span class="ic b">${ic(r[0])}</span><span><h4>${r[1]}</h4><p>${r[2]}</p></span></div>`).join("")}</div>
</div></section>

<section class="sec s-sm"><div class="wrap"><div class="demo rv">
  <div><span class="eyebrow light" style="color:#7F98FF">Live demo</span><h2 class="h2" style="margin-top:16px">See an agent working on a real Shopify store.</h2><p class="lead" style="margin-top:18px">We’ll show the support bot and shopping agent on our demo store, then talk about what yours would need.</p><div class="btns" style="margin-top:30px">${bookBtn("Book a 15-min AI demo","btn-primary btn-lg")}</div></div>
  <button class="demo-vid" data-video="showreel" data-ph><div><span class="pl">${ic("play")}</span>Demo store recording<br><small style="color:#6B717B">Placeholder · demo agent in progress (Q8)</small></div></button>
</div></div></section>

<section class="sec s-md"><div class="wrap">
  <div class="cs rv">
    <div class="cs-vis" style="background:var(--blue-50)"><div class="browser" style="width:100%">${mkStudio()}</div></div>
    <div class="cs-body"><span class="label">Case study · AI for Shopify</span><h3>AI product images and SEO copy for an Australian headwear brand.</h3>
      <dl class="cs-flow">
        <div><dt>Problem</dt><dd>“Hundreds of products had thin descriptions and plain photos. Writing them by hand would take months.”</dd></div>
        <div><dt>Solution</dt><dd>An AI studio that syncs products from Shopify, generates images and SEO copy, and lets the team approve each result.</dd></div>
        <div class="res"><dt>Result</dt><dd data-ph style="color:var(--blue)">Copy and SEO fields rewritten for the full active catalogue ${PH("To confirm")}</dd></div>
      </dl>
      <a class="arrow-link blue" href="#/case-studies/ai-product-studio">Read the case study ${ic("arrow")}</a></div>
  </div>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  ${secHead("FAQs","Questions about AI agents.","",{center:true,c:"blue"})}
  ${faqBlock(faqs)}
</div></section>

${ctaBand("See what an AI agent could do for your store.","Book a 15-minute demo. We’ll show a working agent and tell you honestly whether it fits.","Book a 15-min AI demo")}`;
}
