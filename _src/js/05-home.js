/* ================================================================ PAGES */
function pageHome(){
  return `
<section class="hero" data-hero="review-home" aria-label="Introduction. Click anywhere outside the buttons to play a client video review."><div class="wrap hero-grid">
  <div>
    <span class="pill rv"><span class="tag">${ic("bag")}For Shopify merchants</span><span class="pill-t">Shopify app &amp; store development · AI agents</span></span>
    <h1 class="h1 rv" style="--i:1">Shopify apps and AI agents, built for your store.</h1>
    <p class="lead rv" style="--i:2">We build custom Shopify apps and integrations, and add AI that answers shoppers, picks up calls and takes busywork off your team.</p>
    <div class="btns rv" style="--i:3">${bookBtn("Book a free call","btn-primary btn-lg")}<span class="btn-split btn-lg"><button class="play-mini" data-video="work" aria-label="Play a short video of our work">${ic("play")}</button><a href="#/case-studies">See our work ${ic("arrow")}</a></span></div>
    <div class="trust rv" style="--i:4">
      ${heroRating()}
    </div>
  </div>
  <div class="hv" aria-label="A Shopify store with an AI assistant answering a shopper and an AI call card">
    <div class="hv-bg"></div>
    <div class="browser">
      <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url">${ic("lock")}harbor-pine.myshopify.com/products/waxed-cap</span></div>
      <div class="store-nav"><b>HARBOR &amp; PINE</b><span class="lnks"><span>Shop</span><span>Collections</span><span>Journal</span></span><span class="cart">${ic("bag")}<span class="cart-n">1</span></span></div>
      <div class="pdp">
        <div><div class="pdp-img" id="pdp-img">${cap(CAPS[0][1],CAPS[0][2])}</div><div class="pdp-thumbs" role="group" aria-label="Cap colours">${CAPS.map((c,i)=>`<button class="${i?"":"on"}" data-cap="${i}" aria-label="${c[0]}" aria-pressed="${!i}" style="--bg:${["#EEE9E0","#E9EEF0","#F1ECE2","#F2E8E2"][i]}">${cap(c[1],c[2])}</button>`).join("")}</div></div>
        <div class="pdp-info"><small>Headwear</small><h4>Waxed Canvas Cap</h4><div class="price">$42.00 <span class="rv-s">${stars}</span></div><div class="opt-l">Colour: <b id="cap-name">${CAPS[0][0]}</b></div>
          <div class="opt-l">Size</div><div class="sizes"><span>7</span><span>7⅛</span><span class="on">7¼</span><span>7⅜</span></div>
          <div class="bundle"><span class="rd"></span><span><b>Buy 2, save 15%</b></span><em>$71.40</em></div>
          <div class="atc">Add to cart</div></div>
      </div>
    </div>
    <div class="float fnc seq" style="--d:.15s"><span class="ic">${ic("code")}</span><div><b>Shopify Function</b><small>Bundle discount applied at checkout</small></div></div>
    <div class="float callc seq" style="--d:4.8s"><span class="ic">${ic("phone")}</span><div><b>Incoming call · answered by AI</b><small>Order #1042 status sent by SMS · 0:48</small></div></div>
    <div class="float chatw seq" style="--d:.5s">
      ${chatHead()}
      <div class="chatw-body">
        <div class="msg u seq" style="--d:1.1s">Will a 7¼ fit a 58 cm head?</div>
        <div class="msg a seq" style="--d:2s">Yes. 7¼ fits 57.7–58.6 cm, and it’s in stock. Add it to your cart?</div>
        <div class="msg u seq" style="--d:3s">Yes please</div>
        <div class="msg act seq" style="--d:3.8s">${ic("check")} Added Waxed Canvas Cap · 7¼</div>
      </div>${chatFoot}
    </div>
  </div>
</div></section>

<div class="proof"><div class="wrap proof-in">
  <div class="proof-l"><b>Built on Shopify</b>The platform tools we ship with</div>
  <div class="proof-list">${[["code","Shopify Functions"],["card","Checkout UI extensions"],["layers","Theme app extensions"],["db","Admin GraphQL API"],["store","Online Store 2.0 · Liquid"],["globe","Shopify Markets"]].map(p=>`<span class="ptag">${ic(p[0])}${p[1]}</span>`).join("")}</div>
  <div class="proof-r">${appIcon("xpreorder")}<span class="t"><b>XPreOrder ${stars}</b>5.0 · our app on the Shopify App Store</span></div>
</div></div>

<section class="sec bg-surface"><div class="wrap">
  <div class="sec-row">${secHead("What we do","Two things, done properly.","Shopify apps and AI agents lead. Integrations, speed, analytics and custom software sit behind them, so you never need a second agency.")}
    <button class="vid-teaser rv" data-video="review-bundles" data-ph><span class="vt-thumb person">${avatar(1)}<span class="vt-play">${ic("play")}</span><span class="vt-dur">1:42</span></span><span>${stars}<b>Client video review</b><small>A merchant on working with us</small></span></button></div>
  <div class="pillars">
    <a class="pillar g rv" href="#/services/shopify-app-development">
      <span class="num">01 · Shopify</span>
      <h3 class="h3">Shopify apps &amp; store development</h3>
      <p>Custom and public apps, checkout logic and store features, built to keep working through Shopify’s updates.</p>
      <div class="chips"><span>Custom apps</span><span>Functions</span><span>Checkout extensions</span><span>Theme app blocks</span><span>Support plans</span></div>
      <span class="arrow-link">Explore Shopify development ${ic("arrow")}</span>
      <div class="pillar-vis"><div class="browser" style="border-radius:14px 14px 0 0;border-bottom:0">${mkBundlesAdmin()}</div></div>
    </a>
    <a class="pillar b rv" style="--i:1" href="#/services/ai-agents-automation">
      <span class="num">02 · AI</span>
      <h3 class="h3">AI agents &amp; automation</h3>
      <p>AI that answers customers, helps shoppers buy and picks up the phone, connected to your data, with a person in control.</p>
      <div class="chips"><span>Support bot</span><span>Shopping agent</span><span>Call agent</span><span>n8n automation</span><span>RAG chatbots</span></div>
      <span class="arrow-link blue">Explore AI agents ${ic("arrow")}</span>
      <div class="pillar-vis" style="display:grid;grid-template-columns:1.1fr .9fr;gap:14px;align-items:end">
        <div class="ai-card" style="border-radius:16px 16px 0 0;box-shadow:0 20px 40px -20px rgba(41,80,255,.35),0 0 0 1px #DCE3FF">${chatHead("Store assistant","AI · 24/7")}<div class="chatw-body" style="min-height:0;font-size:13px"><div class="msg u">Do you ship to Canada?</div><div class="msg a">Yes. 3–5 business days, free over $80.</div><div class="msg u">And returns?</div><div class="msg a">30 days, free. Want the return link?</div></div></div>
        <div style="display:flex;flex-direction:column;gap:10px;padding-bottom:20px">
          <div class="float" style="position:static;display:flex;gap:10px;align-items:center;padding:12px;font-size:12.5px;line-height:1.35"><span class="callc" style="all:unset"><span style="width:34px;height:34px;border-radius:10px;background:var(--blue);color:#fff;display:grid;place-items:center">${ic("phone").replace("<svg","<svg width=\"16\"")}</span></span><div><b style="display:block">Call answered</b><small style="color:var(--muted)">Opening hours · 0:22</small></div></div>
          <div class="float" style="position:static;display:flex;gap:10px;align-items:center;padding:12px;font-size:12.5px;line-height:1.35"><span style="width:34px;height:34px;border-radius:10px;background:var(--blue-tint);color:var(--blue);display:grid;place-items:center">${ic("flow").replace("<svg","<svg width=\"16\"")}</span><div><b style="display:block">Lead → CRM</b><small style="color:var(--muted)">n8n workflow · 12 runs today</small></div></div>
        </div>
      </div>
    </a>
  </div>
  <div class="support-row">${GROUP("more").items.map(S).map((s,i)=>`<a class="srv rv" style="--i:${i}" href="${s.href}"><span class="ic">${ic(s.ic)}</span><h4>${s.name}${ic("arrow")}</h4><p>${s.menu}</p></a>`).join("")}</div>
</div></section>

${statsBand(homeStats())}

<section class="sec"><div class="wrap">
  <div class="sec-row">${secHead("Selected work","Real Shopify apps and tools, shipped.","From checkout apps to multi-store order systems.")}<a class="arrow-link ink rv" href="#/case-studies">All case studies ${ic("arrow")}</a></div>
  <div class="work-grid">${["bundles","ai-studio","order-hub"].map((id,i)=>tile(W(id),i)).join("")}</div>
</div></section>

<section class="sec bg-ink" id="ai-action"><div class="wrap ai-wrap">
  <div>
    <div class="rv"><span class="eyebrow blue" style="color:#7F98FF">AI in action</span><h2 class="h2" style="margin-top:16px">AI that does real work in your store.</h2><p class="lead" style="margin-top:18px">Connected to your products, orders and policies. It says it’s an AI, and a person is always one step away.</p></div>
    <div class="ai-tabs rv" role="tablist" aria-label="AI agents">${AI_PANELS.map((p,i)=>`<button class="ai-tab" role="tab" id="t-${p.k}" aria-controls="p-${p.k}" aria-selected="${i===0}" data-ai="${i}"><span class="t"><span class="ic">${ic(p.ic)}</span>${p.t}</span><span class="tb"><ul>${p.b.map(b=>`<li>${ic("check")}${b}</li>`).join("")}</ul></span></button>`).join("")}</div>
  </div>
  <div class="ai-stage rv" style="--i:1">${AI_PANELS.map((p,i)=>`<div class="ai-panel ${i===0?"on":""}" role="tabpanel" id="p-${p.k}" aria-labelledby="t-${p.k}">${p.html()}<div class="ai-meta"><span>${ic("shield")}Says it’s an AI</span><span>${ic("db")}Your store data</span><span>${ic("user")}Human handoff</span></div></div>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
  ${secHead("How it works","From first call to launch, in four clear steps.","You always know what happens next, what you need to do, and what you get.")}
  ${stepsBlock()}
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("Our products","We don’t just build apps. We run our own.","The same team that builds for you ships and supports these products every day.")}
  <div class="prod-grid">
    <div class="prodc rv">
      <div class="top">${appIcon("xpreorder","md")}<div><b>XPreOrder</b><small>${stars} 5.0 · Shopify App Store</small></div></div>
      <p>Preorders with deposits, partial payments, countdowns, email updates and multiple languages. A public Shopify app, built and run by us.</p>
      <div class="btns"><a class="btn btn-primary" href="https://apps.shopify.com/xpreorder" target="_blank" rel="noopener">Install on Shopify ${ic("ext")}</a><a class="btn btn-outline" href="#/products/xpreorder">Learn more</a></div>
      <div class="vis"><div class="browser">${mkXPreOrder()}</div></div>
    </div>
    <div class="prodc rv" style="--i:1">
      <div class="top">${appIcon("xocialai","md")}<div><b>XocialAI</b><small>AI social media manager</small></div></div>
      <p>Writes, designs and schedules posts on all major networks, with an optional approval step before anything goes live.</p>
      <div class="btns"><a class="btn btn-blue" href="https://xocialai.com/" target="_blank" rel="noopener">Visit xocialai.com ${ic("ext")}</a><a class="btn btn-outline" href="#/products/xocialai">Learn more</a></div>
      <div class="vis"><div class="browser">${mkXocial()}</div></div>
    </div>
  </div>
</div></section>

${reviewsBlock({id:"reviews"})}

${ctaBand()}`;
}

/* hero rating line: an outside review platform when one is set in content.json, else our App Store rating */
function heroRating(){
  const r=C.rating;
  if(r&&r.platform) return r.score?`<span class="it">${stars}<span><b>${r.score}</b> · ${r.platform}</span></span>`
    :`<span class="it tba" data-ph>${stars}<span><b>${r.platform}</b> score goes here (not set yet)</span></span>`;
  return `<span class="it">${stars}<span><b>5.0</b> · XPreOrder on the Shopify App Store</span></span>`;
}
const homeStats=()=>[[`${C.stats.projects}+`,"projects shipped"],[String(C.stats.since),"working since"],["2","products we run"],["5.0","XPreOrder rating"]];

/* ---------------------------------------------------------------- reviews carousel (auto-scroll, pause on hover, drag) */
const reviewCard=(r)=>r.type==="video"?`<button class="rvc vid ${r.tone}" data-video="${r.vid}" aria-label="Play video review: ${r.name}">
    <span class="rv-thumb"><span class="rv-cap">${cap(r.tone==="b"?"#1F2A44":"#3B4A3F",r.tone==="b"?"#16203A":"#2A362E")}</span><span class="rv-stars">${stars}</span><span class="vt-play">${ic("play")}</span><span class="vt-dur">${r.dur}</span><span class="rv-yt">${brand("youtube","",true)}Video review</span></span>
    <span class="rv-who"><b>${r.name}</b><small>${r.co}</small></span></button>`
 :`<figure class="rvc" data-ph><div class="rv-top">${stars}<span class="rv-src">${r.src}</span></div><blockquote>“${r.q}”</blockquote>
    <figcaption class="who"><span class="ini">${r.ini}</span><span><b>${r.name}</b><span>${r.co}</span></span></figcaption></figure>`;
/* o.g limits reviews to one service group; the section is left out when there are none. Under 4 cards it is a still row. */
function reviewsBlock(o={}){
  const list=o.g?C.reviews.filter(r=>r.g===o.g):C.reviews;
  if(!list.length) return "";
  const move=list.length>=4;
  return `<section class="sec s-md reviews"${o.id?` id="${o.id}"`:""}><div class="wrap">
  <div class="sec-row">${secHead("What clients say","What merchants say about our work.","",{c:o.g==="ai"?"blue":""})}
    <div class="rv-ctl rv"><div class="rv-agg">${appIcon("xpreorder")}<span><b>5.0 ${stars}</b><small>XPreOrder · Shopify App Store</small></span></div>
      ${move?`<div class="rv-btns"><button class="rv-arrow" data-rv="-1" aria-label="Previous reviews">${ic("chevL")}</button><button class="rv-arrow" data-rv="1" aria-label="Next reviews">${ic("chevR")}</button></div>`:""}</div></div></div>
  ${move?`<div class="rv-viewport rv" id="rv-vp" aria-roledescription="carousel" aria-label="Client reviews. Moves slowly; hover to pause, drag to browse."><div class="rv-track" id="rv-track">${list.map(reviewCard).join("")}</div></div>`
        :`<div class="wrap"><div class="rv-static rv">${list.map(reviewCard).join("")}</div></div>`}
  <div class="wrap"><p class="note-bar rv">${ic("info")}Prototype note: quotes and video reviews are placeholders. This section stays hidden at launch until real, permitted reviews exist.</p></div>
</section>`;
}
