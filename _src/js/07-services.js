/* ---------------------------------------------------------------- service template (brief §8.1) + services overview */
const TOOL_BRAND={"Shopify":"shopify","OpenAI":"openai","OpenAI Realtime":"openai","n8n":"n8n","HubSpot":"hubspot","Slack":"slack","Google Analytics 4":"googleanalytics","PostgreSQL":"postgresql","Prisma":"prisma","Next.js":"nextdotjs","React":"react","WhatsApp Business API":"whatsapp","Shopify Admin GraphQL API":"graphql","Shopify Storefront API":"graphql","Zapier":"zapier","Stripe":"stripe"};
const toolChip=t=>`<span class="tool">${TOOL_BRAND[t]?`<i class="br">${brand(TOOL_BRAND[t])}</i>`:`<i>${t.split(" ").map(w=>w[0]).join("").slice(0,2)}</i>`}${t}</span>`;

const plansBlock=()=>`<div class="plans">${C.plans.map((p,i)=>`<div class="plan rv ${p.hl?"hl":""}" style="--i:${i}" data-ph>
  <div class="pn">${p.name}${p.hl?`<span class="bd">Most chosen</span>`:""}</div>
  <div class="price-l"><span class="cur">$</span>${p.price}<small>/ month</small></div>
  <div class="pd"><b>${p.hrs} hours</b> a month · ${p.for}</div>
  <ul>${p.items.map(x=>`<li>${ic("check")}${x}</li>`).join("")}</ul>${bookBtn(`Choose ${p.name}`,p.hl?"btn-primary":"btn-outline")}</div>`).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: plan names, hours and prices are placeholders until confirmed (open question Q2).</p>`;

const caseBlock=(c)=>`<div class="cs rv">
    <div class="cs-vis ${c.acc==="b"?"b":""}"><div class="browser" style="width:100%">${c.hero()}</div></div>
    <div class="cs-body"><span class="label">Case study · ${c.svc}</span><h3>${c.title}</h3>
      <dl class="cs-flow">
        <div><dt>Problem</dt><dd>“${c.problem}”</dd></div>
        <div><dt>Solution</dt><dd>${c.summary}</dd></div>
        <div class="res"><dt>Result</dt><dd data-ph>${c.big[0]} ${c.big[1]}</dd></div>
      </dl>
      <a class="arrow-link ${c.acc==="b"?"blue":""}" href="#/case-studies/${c.slug}">Read the case study ${ic("arrow")}</a></div>
  </div>`;

const SVIS={
  storefront:()=>`<div class="browser">${mkStorefront()}</div>`,
  theme:()=>`<div class="browser">${mkThemeEditor()}</div>`,
  migration:()=>`<div class="browser">${mkMigration()}</div>`,
  uptime:()=>`<div class="browser">${mkUptime()}</div>`,
  support:()=>`<div class="svc-ai">${AI_PANELS[0].html()}</div>`,
  shop:()=>`<div class="svc-ai">${AI_PANELS[1].html()}</div>`,
  call:()=>`<div class="svc-ai">${AI_PANELS[2].html()}</div>`,
  flow:()=>`<div class="browser">${mkFlow()}</div>`,
  rag:()=>`<div class="browser">${mkRag()}</div>`,
  integrations:()=>`<div class="browser">${mkMapping()}</div>`,
  speed:()=>`<div class="browser">${mkSpeed()}</div>`,
  dash:()=>`<div class="browser">${mkDash()}</div>`,
  orders:()=>`<div class="browser">${mkOrderHub()}</div>`,
};

function pageService(s){
  const g=GROUP(s.group), b=s.c==="b", cs=s.case&&CASES.find(c=>c.slug===s.case);
  const sib=g.items.filter(x=>x!==s.slug).map(S);
  return `<div class="svp ${b?"b":""}">
<section class="p-hero"><div class="wrap">
  ${crumbs([["Services","#/services"],[g.label,null],[s.name]])}
  <div class="p-hero-grid">
    <div>
      <span class="for ${b?"b":""} rv">${ic(s.ic)}${s.for}</span>
      <h1 class="h1 rv" style="--i:1">${s.h1}</h1>
      <p class="lead rv" style="--i:2">${s.lead}</p>
      <div class="btns rv" style="--i:3">${bookBtn(b?"Book a 15-min AI demo":"Book a 15-min call",b?"btn-blue btn-lg":"btn-primary btn-lg")}<a class="btn btn-outline btn-lg" href="#/case-studies">See our work ${ic("arrow")}</a></div>
      <div class="facts rv" style="--i:4">${s.facts.map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join("")}</div>
    </div>
    <div class="vis-panel ${b?"b":""} rv svc-vis" style="--i:2" role="img" aria-label="${s.name}: example interface">${SVIS[s.vis]()}
      ${s.platforms?`<div class="float plat-float">${s.platforms.map(p=>`<span title="${p}">${brand(p)}</span>`).join("")}<b>→</b><span>${brand("shopify")}</span></div>`:""}</div>
  </div>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("Problems we solve","Sound familiar?","",{c:b?"blue":""})}
  <div class="probs">${s.problems.map((p,i)=>`<div class="prob ${b?"b":""} rv" style="--i:${i}"><span class="q">“</span><h4>${p[0]}</h4><p>${p[1]}</p></div>`).join("")}</div>
</div></section>

${s.plans?`<section class="sec" id="plans"><div class="wrap">
  ${secHead("Monthly plans","Pick the hours you need. Change any month.","Every plan includes monitoring, a monthly report and a team that knows your store.",{center:true})}
  ${plansBlock()}
</div></section>`:""}

${s.steps?`<section class="sec"><div class="wrap why">
  <div class="rv"><span class="eyebrow">How a migration works</span><h2 class="h2" style="margin-top:16px">Tested twice, switched over once.</h2><p class="lead" style="margin-top:18px">We move from these platforms every month:</p>
    <div class="plat-row">${s.platforms.map(p=>`<span>${brand(p)}${p[0].toUpperCase()+p.slice(1)}</span>`).join("")}</div></div>
  <div class="timeline rv" style="--i:1">${s.steps.map((st,i)=>`<div class="tl-item"><span class="d">Step 0${i+1}</span><div><h4>${st[0]}</h4><p>${st[1]}</p></div></div>`).join("")}</div>
</div></section>`:""}

<section class="sec ${s.plans||s.steps?"bg-surface":""}"><div class="wrap">
  ${secHead("What we do",b?"What the agent does for you.":"What’s included.","",{c:b?"blue":""})}
  <div class="offers ${b?"b":""} rv">${s.offers.map(o=>`<div class="offer"><span class="ic">${ic(o[0])}</span><h4>${o[1]}</h4><p>${o[2]}</p></div>`).join("")}</div>
</div></section>

<section class="sec ${s.plans||s.steps?"":"bg-surface"}"><div class="wrap">
  <div class="sec-row">${secHead("Work","Related projects.","",{c:b?"blue":""})}<a class="arrow-link ink rv" href="#/case-studies">See all work ${ic("arrow")}</a></div>
  <div class="work-grid">${s.work.map((id,i)=>tile(W(id),i)).join("")}</div>
  ${cs?`<div style="margin-top:72px">${caseBlock(cs)}</div>`:""}
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("How it works","Clear steps, weekly demos, no surprises.","",{c:b?"blue":""})}
  ${stepsBlock()}
</div></section>

<section class="sec s-md"><div class="wrap">
  ${secHead("Tools and platforms","What we build with.","",{center:true,c:b?"blue":""})}
  <div class="tools rv">${s.tools.map(toolChip).join("")}</div>
</div></section>

<section class="sec s-md bg-surface"><div class="wrap">
  ${secHead("FAQs","Questions we often get.","",{center:true,c:b?"blue":""})}
  ${faqBlock(s.faqs)}
</div></section>

<section class="sec s-md"><div class="wrap">
  <div class="sec-row">${secHead(g.label,"Related services.","",{c:b?"blue":""})}<a class="arrow-link ink rv" href="#/services">All services ${ic("arrow")}</a></div>
  <div class="support-row">${sib.slice(0,4).map((x,i)=>`<a class="srv rv" style="--i:${i}" href="${x.href}"><span class="ic ${x.c}">${ic(x.ic)}</span><h4>${x.pillar&&x.group==="ai"?"All AI agents":x.name}${ic("arrow")}</h4><p>${x.menu}</p></a>`).join("")}</div>
</div></section>

${ctaBand(b?"See what an AI agent could do for you.":"Tell us what your store needs.",b?"Book a 15-minute demo. We’ll show a working agent and tell you honestly whether it fits.":"A 15-minute call is enough to know whether we can help. No slides, no sales script.",b?"Book a 15-min AI demo":"Book a 15-min call")}
</div>`;
}

function pageServices(){
  return `
${pageHead("Services","Shopify apps and AI agents. Everything around them, too.","Two things lead: Shopify development and AI agents. Integrations, speed, analytics and custom software sit behind them, so you never need a second agency.",[["Services"]],{pb:56})}
${C.menu.map((g,gi)=>`<section class="sec ${gi%2?"bg-surface":""} s-md"><div class="wrap">
  <div class="sv-group-h rv"><span class="dd-ic ${g.c}">${ic(g.ic)}</span><div><span class="eyebrow ${g.c==="b"?"blue":""}">0${gi+1} · ${g.label}</span><h2 class="h2" style="margin-top:10px">${["Shopify, built properly.","AI that does real work.","Behind the scenes."][gi]}</h2><p class="lead">${g.desc}.</p></div></div>
  <div class="sv-grid">${g.items.map(S).map((s,i)=>`<a class="sv-card ${s.c} ${s.pillar?"pillar-card":""} rv" style="--i:${i%3}" href="${s.href}">
     <span class="ic">${ic(s.ic)}</span><h3>${s.pillar&&s.group==="ai"?"AI Agents & Automation":s.name}${s.pillar?`<em>Overview</em>`:""}</h3><p>${s.menu}.</p><ul class="sv-pts">${(s.points||(s.offers||[]).slice(0,3).map(o=>o[1])).map(t=>`<li>${ic("check")}${t}</li>`).join("")}</ul><span class="arrow-link ${s.c==="b"?"blue":s.c==="n"?"ink":""}">Learn more ${ic("arrow")}</span></a>`).join("")}</div>
</div></section>`).join("")}
<section class="sec"><div class="wrap">
  <div class="sec-row">${secHead("Ongoing support","Monthly plans after launch.","Fixes, upgrades and small improvements for a fixed monthly price.")}<a class="arrow-link ink rv" href="#/services/shopify-maintenance">About maintenance ${ic("arrow")}</a></div>
  ${plansBlock()}
</div></section>
<section class="sec bg-surface"><div class="wrap">
  ${secHead("How it works","From first call to launch, in four clear steps.","")}
  ${stepsBlock()}
</div></section>
${ctaBand()}`;
}
