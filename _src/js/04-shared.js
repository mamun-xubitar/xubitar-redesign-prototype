/* ---------------------------------------------------------------- shared blocks */
const secHead=(eb,title,text="",o={})=>`<div class="sec-head ${o.center?"center":""} rv"><span class="eyebrow ${o.c||""}">${eb}</span><h2 class="h2">${title}</h2>${text?`<p class="lead">${text}</p>`:""}</div>`;
const bookBtn=(label="Book a free call",cls="btn-primary")=>`<button class="btn ${cls}" data-book>${ic("cal")}${label}</button>`;
/* laptop mock-up: lid with bezel + camera, aluminium deck with thumb scoop, soft floor shadow */
const device=(m)=>`<div class="device"><div class="dv-lid"><i class="dv-cam"></i><div class="dv-screen">${m()}</div></div><div class="dv-base"><i class="dv-scoop"></i></div><i class="dv-floor"></i></div>`;
const workHref=w=>`#/case-studies/${caseOf(w.id).slug}`;
const tile=(w,i=0)=>`<a class="tile rv" style="--i:${i%3}" href="${workHref(w)}">
  <div class="cover">${device(w.mock)}<span class="cs-badge">${ic("file")}Case study</span></div>
  <div class="tile-meta"><div class="tags">${w.tags.map(t=>`<span class="tg ${t[1]}">${t[0]}</span>`).join("")}</div><h3>${w.t}${ic("arrowUR")}</h3><p>${w.d}</p></div></a>`;

/* ---------------------------------------------------------------- how it works: four full-width steps on one line */
const HOW=[
 {t:"Free one-to-one call",when:"Day 1",you:"Tell us what’s slowing your store or team down",we:"Ask questions and check fit",get:"A straight answer on whether we can help"},
 {t:"Plan & fixed quote",when:"Within 2 business days",ph:1,you:"Review the plan",we:"Write the scope, timeline and price",get:"A written plan and a fixed quote"},
 {t:"Build & weekly demos",when:"Every week",you:"Give feedback each week",we:"Build, test with real data, show progress",get:"Working software you see every week"},
 {t:"Launch & support",when:"Go-live and after",you:"Go live",we:"Monitor, fix, document and train",get:"A handover, docs and an optional support plan"},
];
const stepsBlock=()=>`<div class="hiw" data-steps>
  <div class="hiw-line" aria-hidden="true"><i></i></div>
  <ol class="hiw-steps">${HOW.map((s,i)=>`<li class="hs" style="--i:${i}">
    <div class="hs-n">0${i+1}</div>
    <span class="hs-when"${s.ph?" data-ph":""}>${s.when}</span>
    <h3>${s.t}</h3>
    <dl class="hs-rows"><div><dt>You</dt><dd>${s.you}</dd></div><div><dt>We</dt><dd>${s.we}</dd></div></dl>
    <div class="hs-get">${ic("check")}<span><small>You get</small>${s.get}</span></div>
  </li>`).join("")}</ol></div>
`;

const ctaBand=(title="Tell us what your store needs.",text="A short free call is enough to know whether we can help. No slides, no sales script.",cta="Book a free call")=>`<section class="sec s-sm"><div class="wrap"><div class="cta-band rv">
  <div><span class="eyebrow light">Let’s talk</span><h2 class="h2" style="margin-top:16px">${title}</h2><p>${text}</p></div>
  <div class="cta-opts">
    <button class="cta-opt main" data-book><span class="ic">${ic("cal")}</span><span style="text-align:left"><b>${cta}</b><small>Pick a time that suits you · Google Meet</small></span>${ic("arrow","go")}</button>
    <a class="cta-opt" href="#" data-nr="WhatsApp opens wa.me/&lt;number&gt; with a prefilled message. Number pending (Q7)."><span class="ic wa">${brand("whatsapp","",false)}</span><span><b>WhatsApp</b><small>Message the team directly</small></span>${ic("arrow","go")}</a>
    <a class="cta-opt" href="mailto:support@xubitar.com"><span class="ic">${ic("mail")}</span><span><b>support@xubitar.com</b><small>We reply within a few hours</small></span>${ic("arrow","go")}</a>
  </div></div></div></section>`;

/* big numbers; whole counts animate up when they scroll into view. Values come from content.json (admin panel later) */
const countB=v=>{const m=String(v).match(/^(\d+)(\+?)$/);return m&&!(+m[1]>1900&&+m[1]<2100)?`<b data-count="${m[1]}" data-suffix="${m[2]}">${v}</b>`:`<b>${v}</b>`;};
const statsBand=(items,cls="")=>`<section class="stats-band ${cls}"><div class="wrap"><div class="stats-in rv">${items.map(s=>`<div>${countB(s[0])}<span>${s[1]}</span></div>`).join("")}</div></div></section>`;

const faqBlock=(list)=>`<div class="faq rv">${list.map((f,i)=>`<details${i===0?" open":""}><summary>${f[0]}<span class="pm">${ic("plus")}</span></summary><div class="faq-a"><p>${f[1]}</p></div></details>`).join("")}</div>`;
const crumbs=(items)=>`<nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${items.map((c,i)=>`${ic("chevR")}${i===items.length-1||!c[1]?`<span>${c[0]}</span>`:`<a href="${c[1]}">${c[0]}</a>`}`).join("")}</nav>`;
const pageHead=(eb,title,lead,cr,o={})=>`<section class="p-hero ${o.cls||""}" style="padding-bottom:${o.pb||72}px"><div class="wrap">${crumbs(cr)}
  <div class="ph-head"><span class="eyebrow ${o.c||""} rv">${eb}</span><h1 class="h1 rv" style="--i:1;margin-top:20px">${title}</h1>${lead?`<p class="lead rv" style="--i:2;margin-top:22px">${lead}</p>`:""}${o.extra||""}</div></div></section>`;

/* office hours: Monday to Friday, 10:00-19:00 in Dhaka (UTC+6), shown in the visitor's own time zone with the zone named.
   The admin panel will hold the base hours; this converts them in the browser. */
function localHours(){
  const base="Monday–Friday, 10:00–19:00 Dhaka time (GMT+6)";
  try{
    const n=new Date(), at=h=>new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate(),h-6,0));
    const a=at(10), b=at(19);
    const tf=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
    const df=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit"});
    const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";
    const off=(new Intl.DateTimeFormat("en-GB",{timeZoneName:"shortOffset"}).formatToParts(a).find(p=>p.type==="timeZoneName")||{}).value||"";
    const next=df.format(b)!==df.format(a)?" (next day)":"";
    return `Monday–Friday, ${tf.format(a)}–${tf.format(b)}${next}<small class="tzn">Shown in your time zone: ${tz.replace(/_/g," ")}${off?` (${off})`:""}</small>`;
  }catch(e){return base;}
}

/* ---------------------------------------------------------------- header with mega menus */
/* menu items for the nav: the AI overview page stays, but isn't listed in the menus */
const navItems=g=>g.items.map(S).filter(s=>!(s.pillar&&s.group==="ai"));
const megaServices=()=>`<div class="mega" id="mm-services" role="region" aria-label="Services"><div class="mega-in">
  <div class="mega-cols">${C.menu.map(g=>`<div class="mcol ${g.c}">
    <div class="mcol-h"><span class="dd-ic ${g.c}">${ic(g.ic)}</span><span><b>${g.label}</b><small>${g.desc}</small></span></div>
    <ul>${navItems(g).map(s=>`<li><a class="mlink" href="${s.href}"><span><b>${s.name}</b><small>${s.menu}</small></span>${ic("arrow")}</a></li>`).join("")}</ul></div>`).join("")}</div>
  <aside class="mega-side">
    <a class="mcard ink" href="#/case-studies/ai-product-studio"><small>Case study · AI</small><b>AI product images and SEO copy for a whole catalogue</b><span class="mc-go">Read it ${ic("arrow")}</span></a>
    <a class="mcard all" href="#/services"><span class="dd-ic">${ic("grid")}</span><b>All services</b>${ic("arrowUR")}</a>
  </aside></div>
  <div class="mega-foot"><span>${ic("info")}Not sure which service you need?</span><button class="arrow-link" data-book>Book a free call ${ic("arrow")}</button></div></div>`;
const megaCases=()=>`<div class="mega" id="mm-cases" role="region" aria-label="Case studies"><div class="mega-in mega-cases">
  ${CASES.slice(0,4).map(c=>`<a class="mcase" href="#/case-studies/${c.slug}"><div class="mc-cov ${c.acc==="b"?"b":""}"><div class="browser">${c.hero()}</div></div><span class="tg ${c.tc}">${c.svcShort||c.svc}</span><b>${c.short}</b><small>${c.big[0]} ${c.big[1]}</small></a>`).join("")}
  <a class="mcase all" href="#/case-studies"><span class="dd-ic">${ic("grid")}</span><b>All case studies</b><small>${C.stats.projects}+ projects shipped</small>${ic("arrowUR")}</a>
  </div></div>`;
const PROD_MK={xpreorder:()=>mkXPreOrder(),xocialai:()=>mkXocial()};
const megaProducts=()=>`<div class="mega" id="mm-products" role="region" aria-label="Our Products"><div class="mega-in mega-cases mega-products">
  ${C.products.map(p=>`<a class="mcase" href="#/products/${p.id}"><div class="mc-cov ${p.c==="b"?"b":""}"><div class="browser">${PROD_MK[p.id]?PROD_MK[p.id]():""}</div></div><span class="mp-top">${appIcon(p.icon)}<span><b>${p.name}</b><span class="tg ${p.c}">${p.kind}</span></span></span><small>${p.line}</small></a>`).join("")}
  <a class="mcase all" href="#/products"><span class="dd-ic">${ic("grid")}</span><b>All products</b><small>Built, sold and supported by our team</small>${ic("arrowUR")}</a>
  </div></div>`;
function header(){
  const groups=C.menu.map(g=>`<div class="m-grp"><button class="mi" aria-expanded="false" data-acc>${g.label}${ic("chevD")}</button><div class="sub">${navItems(g).map(s=>`<a href="${s.href}">${s.name}</a>`).join("")}</div></div>`).join("");
  return `<header class="hdr" id="hdr"><div class="wrap hdr-in">
  <a class="logo" href="#/" aria-label="Xubitar home"><img src="${LOGO}" alt="Xubitar" width="87" height="25"></a>
  <nav class="nav" aria-label="Main">
    <div class="dd mdd" data-mega><a class="nav-link" data-nav="services" href="#/services" aria-haspopup="true" aria-expanded="false" aria-controls="mm-services">Services ${ic("chevD")}</a>${megaServices()}</div>
    <div class="dd mdd" data-mega><a class="nav-link" data-nav="cases" href="#/case-studies" aria-haspopup="true" aria-expanded="false" aria-controls="mm-cases">Case studies ${ic("chevD")}</a>${megaCases()}</div>
    <div class="dd mdd" data-mega><a class="nav-link" data-nav="products" href="#/products" aria-haspopup="true" aria-expanded="false" aria-controls="mm-products">Our Products ${ic("chevD")}</a>${megaProducts()}</div>
    <a class="nav-link" data-nav="blog" href="#/blog">Blog</a>
    <a class="nav-link nav-reviews" href="#/#reviews">Reviews</a>
    <a class="nav-link" data-nav="about" href="#/about">About</a>
  </nav>
  <div class="hdr-right">
    <a class="btn btn-outline btn-sm" href="#/contact">Contact</a>
    ${bookBtn("Book a free call","btn-primary btn-sm")}
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">${ic("menu")}</button>
  </div></div></header>
  <div class="mnav" id="mnav" aria-label="Mobile menu">
    ${groups}
    <a class="mi" href="#/services">All services ${ic("chevR")}</a>
    <a class="mi" href="#/case-studies">Case studies ${ic("chevR")}</a>
    <a class="mi" href="#/products">Our Products ${ic("chevR")}</a>
    <a class="mi" href="#/blog">Blog ${ic("chevR")}</a>
    <a class="mi" href="#/#reviews">Reviews ${ic("chevR")}</a>
    <a class="mi" href="#/about">About ${ic("chevR")}</a>
    <a class="mi" href="#/agencies">For agencies ${ic("chevR")}</a>
    <a class="mi" href="#/careers">Careers ${ic("chevR")}</a>
    <a class="mi" href="#/contact">Contact ${ic("chevR")}</a>
    <div class="mcta">${bookBtn("Book a free call","btn-primary btn-lg")}<a class="btn btn-outline btn-lg" href="mailto:support@xubitar.com">${ic("mail")}support@xubitar.com</a></div>
  </div>`;
}
function footer(){
  const col=(h,items)=>`<div><h5>${h}</h5><ul>${items.join("")}</ul></div>`;
  const li=(t,h,x="")=>`<li><a href="${h}" ${x}>${t}</a></li>`;
  return `<footer class="ftr"><div class="wrap">
  <div class="ftr-grid">
   ${col("Shopify",GROUP("shopify").items.map(S).map(s=>li(s.name.replace("Shopify ",""),s.href)))}
   ${col("AI agents",GROUP("ai").items.map(S).map(s=>li(s.pillar?"All AI agents":s.name,s.href)))}
   ${col("More services",[...GROUP("more").items.map(S).map(s=>li(s.name,s.href)),li("All services","#/services")])}
   ${col("Company",[li("About","#/about"),li("Case studies","#/case-studies"),li("Our Products","#/products"),li("For agencies","#/agencies"),li("Careers","#/careers"),li("Blog","#/blog"),li("Contact","#/contact")])}
   ${col("Contact",[li("support@xubitar.com","mailto:support@xubitar.com"),li("WhatsApp","#",'data-nr="WhatsApp number pending (Q7)."'),li("Book a free call","#","data-book")/* address line, add back when confirmed: <li><span class="addr" data-ph>Dhaka, Bangladesh</span></li> */])}
  </div>
  <div class="ftr-bot">
    <img src="${LOGO}" alt="Xubitar" width="77" height="22">
    <span class="tl">Shopify apps and AI agents, built for your store.</span>
    <div class="socials">${[["linkedin","LinkedIn"],["facebook","Facebook"],["instagram","Instagram"],["x","X"],["youtube","YouTube"]].map(s=>`<a href="#" aria-label="${s[1]}" style="--bc:${BR[s[0]].c}" data-nr="Social profile URLs pending (Q14).">${brand(s[0],"",false)}</a>`).join("")}</div>
    <div class="cp"><span>© 2026 Xubitar. All rights reserved.</span><span class="lg"><a href="#/privacy">Privacy</a><a href="#/terms">Terms</a><a href="#/cookies">Cookie settings</a></span><span>Shopify is a trademark of Shopify Inc. Xubitar is an independent developer.</span></div>
  </div></div></footer>`;
}

/* ---------------------------------------------------------------- AI demo panels (home + reused) */
const chatHead=(t="Store assistant",s="AI · replies instantly")=>`<div class="chatw-head"><span class="av">${ic("chat")}</span><div><b>${t}</b><small>${s}</small></div><span class="x">${ic("x")}</span></div>`;
const chatFoot=`<div class="chatw-foot"><span>Ask anything… · <u>Talk to a person</u></span><span class="snd">${ic("send")}</span></div>`;
const AI_PANELS=[
 {k:"support",t:"Support bot",ic:"chat",b:["Answers product, shipping, return and order-status questions, 24/7","Uses your store data and approved policies only","Hands off to your team with the full conversation"],
  html:()=>`<div class="ai-card">${chatHead("Harbor & Pine support","AI assistant · a person is one tap away")}<div class="chatw-body">
    <div class="msg u seq" style="--d:.2s">Where is my order #1042?</div>
    <div class="msg a seq" style="--d:1s">It shipped yesterday with DHL and should arrive Thursday. Tracking: <u>JD0148 2271</u></div>
    <div class="msg u seq" style="--d:2s">Can I change the delivery address?</div>
    <div class="msg a seq" style="--d:2.9s">Address changes need a person. I’ve passed this to Sara from the team with our chat. She’ll reply here.</div>
    <div class="msg act seq" style="--d:3.7s">${ic("user")} Handed off to Sara · Support</div>
  </div>${chatFoot}</div>`},
 {k:"shop",t:"Shopping agent",ic:"bag",b:["Finds and compares products in plain language","Answers sizing and fit from your size charts","Adds items to the cart, ready for checkout"],
  html:()=>`<div class="ai-card">${chatHead("Harbor & Pine","AI shopping assistant")}<div class="chatw-body">
    <div class="msg u seq" style="--d:.2s">Gift for my dad, he hikes a lot. Under $60?</div>
    <div class="msg a seq" style="--d:1s">Two good picks for hiking, both under $60:</div>
    <div class="prod-row seq" style="--d:1.5s"><div class="prod-c sel"><div class="im">${cap("#3B4A3F","#2A362E")}</div><b>Trail Cap</b><span>$38 · Waterproof</span></div><div class="prod-c"><div class="im">${beanie()}</div><b>Merino Beanie</b><span>$32 · Warm, light</span></div></div>
    <div class="msg u seq" style="--d:2.5s">The Trail Cap, size L</div>
    <div class="msg act seq" style="--d:3.3s">${ic("cart")} Added Trail Cap · L to your cart</div>
  </div>${chatFoot}</div>`},
 {k:"call",t:"Call agent",ic:"phone",b:["Answers incoming calls: order status, hours, FAQs","Says it’s an AI and follows call-recording consent rules","Takes messages and forwards to a person when needed"],
  html:()=>`<div class="ai-card"><div class="call-ui">
    <div class="call-top"><span class="av">${ic("phone")}</span><div><b>Incoming call · +1 (415) ··· 0192</b><small>Answered by AI · Harbor &amp; Pine</small></div><span class="tm"><i></i>0:48</span></div>
    <div class="wave">${Array.from({length:42},(_,i)=>`<i style="--h:${20+Math.round(Math.abs(Math.sin(i*1.7))*80)}%;--dl:${(i%7)*.08}s"></i>`).join("")}</div>
    <div class="tx">
      <div class="r ai seq" style="--d:.2s"><span class="w">AI</span><span>Hi, you’re speaking with Harbor &amp; Pine’s AI assistant. How can I help?</span></div>
      <div class="r seq" style="--d:1.1s"><span class="w">Caller</span><span>Hi, I’m checking on order 1042.</span></div>
      <div class="r ai seq" style="--d:2s"><span class="w">AI</span><span>It shipped yesterday and arrives Thursday. I’ve texted you the tracking link.</span></div>
    </div>
    <div class="call-act seq" style="--d:2.9s"><div>${ic("check")} Caller matched to order #1042</div><div>${ic("check")} Tracking link sent by SMS</div><div>${ic("check")} Call summary sent to the team inbox</div></div>
  </div></div>`},
];
