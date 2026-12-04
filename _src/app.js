/* Xubitar — design review prototype. Content follows files/website-brief-v4.md */
(function(){
"use strict";
const LOGO="__LOGO__";

/* ---------------------------------------------------------------- icons */
const I={
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  arrowUR:'<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  chevD:'<path d="m6 9 6 6 6-6"/>',
  chevR:'<path d="m9 18 6-6-6-6"/>',
  chevL:'<path d="m15 18-6-6 6-6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  msg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  chat:'<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  apps:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 17.5h7M17.5 14v7"/>',
  link:'<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><path d="M8 12h8"/>',
  gauge:'<path d="m12 14 4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  flow:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  ext:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  cart:'<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
  layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  box:'<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  card:'<rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/>',
  refresh:'<path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
  zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.7-4 3-9 3s-9-1.3-9-3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/>',
  img:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  hand:'<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
  bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  test:'<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2M8 2h8M7 14h10"/>',
  book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
  play:'<path d="M6 4l14 8-14 8z" fill="currentColor"/>',
  send:'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  store:'<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/><path d="M10 21v-5h4v5"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  li:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  fb:'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  ig:'<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  xs:'<path d="M4 4l11.7 16H20L8.3 4z"/><path d="M20 4l-6.6 7.2M4 20l6.6-7.2"/>',
};
const ic=(n,cls="")=>`<svg ${cls?`class="${cls}" `:""}viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const star='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>';
const stars=`<span class="stars" aria-label="5 out of 5 stars">${star.repeat(5)}</span>`;
const PH=(t="Placeholder")=>`<span class="ph-chip">${t}</span>`;

/* product art (flat, no stock imagery) */
const cap=(c="#2F3B33",b="#222D27")=>`<svg viewBox="0 0 200 140" aria-hidden="true"><ellipse cx="104" cy="124" rx="74" ry="7" fill="#000" opacity=".08"/><path d="M38 100c0-40 27-68 62-68s62 28 62 68z" fill="${c}"/><path d="M100 33c-10 20-12 44-10 67M100 33c10 20 12 44 10 67" stroke="${b}" stroke-width="1.6" fill="none" opacity=".55"/><path d="M30 102c34-9 102-9 142 1 10 3 9 15-2 15-40-7-100-8-142-2-9 1-10-12 2-14z" fill="${b}"/><circle cx="100" cy="32" r="4.5" fill="${b}"/><rect x="85" y="64" width="30" height="13" rx="2" fill="#EAE3D4" opacity=".92"/></svg>`;
const beanie=(c="#8A4B2F",b="#6E3A23")=>`<svg viewBox="0 0 200 140" aria-hidden="true"><ellipse cx="100" cy="126" rx="62" ry="6" fill="#000" opacity=".08"/><path d="M48 98c0-42 23-70 52-70s52 28 52 70z" fill="${c}"/><rect x="42" y="92" width="116" height="28" rx="6" fill="${b}"/><path d="M58 92v28M74 92v28M90 92v28M106 92v28M122 92v28M138 92v28" stroke="${c}" stroke-width="3" opacity=".6"/><circle cx="100" cy="24" r="10" fill="${b}"/></svg>`;
const tee=(c="#1F2A44")=>`<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M70 20l-42 18-16 40 30 10 6-16v100h104V72l6 16 30-10-16-40-42-18c-4 12-15 20-30 20S74 32 70 20z" fill="${c}"/><rect x="74" y="66" width="52" height="40" rx="3" fill="none" stroke="#7FA8FF" stroke-width="1.5" stroke-dasharray="4 3"/><path d="M84 96l12-16 8 10 6-6 8 12z" fill="#F4C95D"/><circle cx="110" cy="78" r="5" fill="#F4C95D"/></svg>`;

/* ---------------------------------------------------------------- mini mock helpers */
const kpi=(l,v,d="")=>`<div class="m-kpi"><small>${l}</small><b>${v}</b>${d?`<em>${d}</em>`:""}</div>`;
const tbl=(cols,head,rows)=>`<div class="m-th" style="grid-template-columns:${cols}">${head.map(h=>`<span>${h}</span>`).join("")}</div>${rows.map(r=>`<div class="m-tr" style="grid-template-columns:${cols}">${r.map(c=>`<span>${c}</span>`).join("")}</div>`).join("")}`;
const adm=(app,body,store="HP")=>`<div class="adm"><div class="adm-top"><span class="lg"></span><span class="sr">${ic("search")} Search</span><span class="av">${store}</span></div><div class="adm-main"><div class="adm-side">${["Home","Orders","Products","Customers","Analytics","Discounts"].map(s=>`<span><i></i>${s}</span>`).join("")}<span class="hd">Apps</span><span class="on"><i></i>${app}</span></div><div class="adm-body">${body}</div></div></div>`;
const appbar=(name,color,right="")=>`<div style="display:flex;align-items:center;gap:.6em;padding:.7em 1em;border-bottom:1px solid #EEF0EE;font-size:.8em"><span style="width:1.5em;height:1.5em;border-radius:.4em;background:${color}"></span><b style="font-weight:600">${name}</b><span style="margin-left:auto;display:flex;gap:.6em;align-items:center">${right}</span></div>`;
const mk=(inner,cls="")=>`<div class="mk"><div class="mk-in ${cls}">${inner}</div></div>`;

const mkXPreOrder=()=>mk(adm("XPreOrder",`
  <div class="m-t">Preorder campaigns <span class="m-btn g">Create campaign</span></div>
  <div class="m-kpis" style="margin-top:.7em">${kpi("Preorders · 30 days","214","+18%")}${kpi("Deposits collected","$8,420")}${kpi("Active campaigns","3")}</div>
  <div class="m-card">${tbl("2.1fr 1.4fr 1fr 1fr",["Campaign","Payment","Ships","Status"],[
    ["<b>Autumn cap drop</b>","30% deposit","Oct 14",'<i class="bdg">Active</i>'],
    ["<b>Merino beanies</b>","Full payment","Nov 2",'<i class="bdg">Active</i>'],
    ["<b>Trail jacket v2</b>","Pay later","Dec 9",'<i class="bdg a">Scheduled</i>'],
    ["<b>Summer restock</b>","50% deposit","Jul 20",'<i class="bdg n">Ended</i>']])}</div>`));

const mkBundlesAdmin=()=>mk(adm("Bundles",`
  <div class="m-t">Bundles &amp; quantity breaks <span class="m-btn g">New bundle</span></div>
  <div class="m-card">${tbl("2.2fr 1.3fr 1fr 1fr",["Offer","Discount","Orders","Status"],[
    ["<b>Buy 2 caps, save 15%</b>","Quantity break","412",'<i class="bdg">Live</i>'],
    ["<b>Build your trail kit</b>","Mix &amp; match","168",'<i class="bdg">Live</i>'],
    ["<b>Beanie 3-pack</b>","Fixed bundle","95",'<i class="bdg">Live</i>'],
    ["<b>Holiday gift set</b>","Mix &amp; match","—",'<i class="bdg a">Draft</i>']])}</div>
  <div class="m-card" style="display:flex;align-items:center;gap:.8em"><span style="font-size:.66em;color:#555;flex:1">Discounts run as a <b>Shopify Function</b> at checkout. No theme code needed.</span><i class="bdg">Function active</i></div>`));

const mkBundles=()=>mk(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:1.3em;padding:1.5em;height:100%">
  <div style="background:#EEE9E0;border-radius:.7em;display:grid;place-items:center">${cap("#3B4A3F","#2A362E")}</div>
  <div style="display:flex;flex-direction:column;gap:.5em">
    <small style="font-size:.55em;letter-spacing:.12em;color:#888;text-transform:uppercase">Headwear</small>
    <div style="font-size:1.15em;font-weight:600;letter-spacing:-.02em;line-height:1.1">Trail Cap</div>
    <div style="font-size:.72em">$38.00</div>
    <div style="font-size:.6em;font-weight:600;margin-top:.4em">Bundle &amp; save</div>
    ${[["1 cap","$38.00",""],["2 caps","$64.60","Save 15%"],["3 caps","$91.20","Save 20%"]].map((t,i)=>`<div style="display:flex;align-items:center;gap:.6em;font-size:.6em;padding:.6em .7em;border-radius:.6em;border:${i==1?"1.5px solid #0D6B4F;background:#F3F9F6":"1px solid #DDE1DC"}"><span style="width:1em;height:1em;border-radius:50%;border:${i==1?".3em solid #0D6B4F":"1px solid #AAA"}"></span><b style="font-weight:600">${t[0]}</b>${t[2]?`<span style="color:#0D6B4F;font-weight:600;background:#E7F3EE;padding:.1em .5em;border-radius:99em">${t[2]}</span>`:""}<span style="margin-left:auto">${t[1]}</span></div>`).join("")}
    <div style="margin-top:auto;background:#0B0C0F;color:#fff;text-align:center;border-radius:.5em;padding:.6em;font-size:.62em;font-weight:500">Add 2 to cart</div>
  </div></div>`);

const mkStudio=()=>mk(`${appbar("Product Studio","#2950FF",'<span class="m-chip">48 in review</span><span class="m-btn b">Generate</span>')}
  <div style="padding:.9em 1em;display:grid;grid-template-columns:repeat(4,1fr);gap:.6em">
  ${[["#3B4A3F","#2A362E","Trail Cap","cap"],["#8A4B2F","#6E3A23","Merino Beanie","beanie"],["#1F2A44","#16203A","Field Cap","cap"],["#B8A27A","#9C875F","Sand Bucket","cap"]].map((p,i)=>`<div style="border-radius:.6em;box-shadow:0 0 0 1px #E6E8E5;overflow:hidden;font-size:.55em">
    <div style="aspect-ratio:1;background:${i%2?"#EFEAE2":"#E9EEF0"};display:grid;place-items:center;position:relative">${p[3]=="cap"?cap(p[0],p[1]):beanie(p[0],p[1])}<span style="position:absolute;top:.5em;left:.5em;background:#2950FF;color:#fff;border-radius:99em;padding:.15em .6em;font-weight:600">AI image</span></div>
    <div style="padding:.6em"><b style="font-weight:600">${p[2]}</b><div class="m-ln" style="margin-top:.5em;width:95%"></div><div class="m-ln" style="margin-top:.35em;width:70%"></div>
    <div style="display:flex;gap:.4em;margin-top:.7em"><span style="flex:1;text-align:center;background:#0D6B4F;color:#fff;border-radius:.4em;padding:.3em">Approve</span><span style="flex:1;text-align:center;box-shadow:0 0 0 1px #DDD;border-radius:.4em;padding:.3em">Edit</span></div></div></div>`).join("")}
  </div>`);

const mkOrderHub=()=>{
  const col=(t,n,cards)=>`<div class="kb-col"><h6>${t}<span>${n}</span></h6>${cards.map(c=>`<div class="kb-card"><b>#${c[0]}</b><span>${c[1]}</span><span class="st" style="--c:${c[3]}"><i></i>${c[2]}</span></div>`).join("")}</div>`;
  return mk(`${appbar("Order Hub","#0B0C0F",'<span class="m-chip">5 stores</span><span class="m-chip">All roles</span>')}
  <div style="padding:.2em 1em">${`<div class="kb">${col("To pick",12,[["1042","2× Trail Cap","Store A","#0D6B4F"],["1043","Beanie 3-pack","Store C","#2950FF"],["1047","Field Cap","Store B","#C2410C"]])}${col("Decorating",7,[["1038","Logo embroidery","Store B","#C2410C"],["1040","Team caps ×24","Store A","#0D6B4F"]])}${col("Packed",5,[["1031","Bucket hat","Store D","#7C3AED"],["1035","2× Beanie","Store C","#2950FF"]])}${col("Shipped",31,[["1029","Synced to Shopify","Store A","#0D6B4F"],["1027","Tracking sent","Store D","#7C3AED"]])}</div>`}</div>`);
};

const mkImporter=()=>mk(adm("Catalogue Sync",`
  <div class="m-t">Supplier imports <span class="m-btn g">Add supplier</span></div>
  <div class="m-card">${tbl("1.6fr .9fr 1.3fr 1.6fr",["Supplier","Products","Stores","Progress"],[
    ["<b>Apex Headwear</b>","1,284",'<span class="m-chip">3 stores</span>','<div class="m-pb"><i style="width:100%"></i></div>'],
    ["<b>North Textile</b>","862",'<span class="m-chip">3 stores</span>','<div class="m-pb"><i style="width:64%"></i></div>'],
    ["<b>Promo Direct</b>","2,410",'<span class="m-chip">2 stores</span>','<div class="m-pb"><i style="width:22%"></i></div>'],
    ["<b>CSV upload</b>","96",'<span class="m-chip">1 store</span>','<i class="bdg a">Mapping</i>']])}</div>
  <div class="m-card" style="font-size:.62em;display:flex;gap:1em;color:#555"><span>Formats: <b>CSV · XLSX · API</b></span><span style="margin-left:auto">Queue: <b>2 running</b></span></div>`,"PS"));

const mkXocial=()=>mk(`${appbar("XocialAI","#2950FF",'<span class="m-chip">Week of Dec 7</span><span class="m-btn b">New post</span>')}
  <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:.5em;padding:.8em 1em">
  ${["Mon","Tue","Wed","Thu","Fri"].map((d,i)=>`<div style="display:flex;flex-direction:column;gap:.4em"><span style="font-size:.55em;color:#777;font-weight:600">${d} ${7+i}</span>
   ${[[0,1],[1],[0,2],[2],[1,0]][i].map(k=>{const n=[["LinkedIn","#0A66C2"],["Instagram","#C13584"],["X","#111"]][k];return `<div style="border-radius:.5em;box-shadow:0 0 0 1px #E6E8E5;padding:.45em;font-size:.5em;display:flex;flex-direction:column;gap:.35em"><span style="display:flex;align-items:center;gap:.4em"><i style="width:.8em;height:.8em;border-radius:.2em;background:${n[1]}"></i><b>${n[0]}</b></span><div style="aspect-ratio:16/9;border-radius:.3em;background:${k==1?"#EEE9E0":"#EEF1FF"}"></div><div class="m-ln"></div><div class="m-ln" style="width:65%"></div><span style="align-self:flex-start;background:#EBEFFF;color:#2950FF;border-radius:99em;padding:.1em .5em;font-weight:600">AI draft</span></div>`}).join("")}</div>`).join("")}</div>`);

const mkDesign=()=>mk(`${appbar("Design Centre","#0B0C0F",'<span class="m-btn">Request quote</span>')}
  <div style="padding:.8em 1em">
  <div class="wiz"><span class="d"><i>✓</i>Product</span><span class="d"><i>✓</i>Colour</span><span class="on"><i>3</i>Artwork</span><span><i>4</i>Sizes</span><span><i>5</i>Review</span></div>
  <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:.9em">
   <div style="background:#F3F4F2;border-radius:.6em;display:grid;place-items:center;height:15em">${tee()}</div>
   <div style="display:flex;flex-direction:column;gap:.55em;font-size:.6em">
     <b style="font-size:1.1em">Artwork</b>
     <div style="border:1px dashed #BBB;border-radius:.5em;padding:.8em;text-align:center;color:#666">logo-final.png · uploaded</div>
     <span style="color:#666">Placement</span>
     <div style="display:flex;gap:.4em">${["Front","Back","Sleeve"].map((p,i)=>`<span style="padding:.3em .7em;border-radius:.4em;${i==0?"background:#0B0C0F;color:#fff":"box-shadow:0 0 0 1px #DDD"}">${p}</span>`).join("")}</div>
     <span style="color:#666">Colour</span>
     <div style="display:flex;gap:.4em">${["#1F2A44","#0B0C0F","#FFFFFF","#B91C1C","#0D6B4F"].map((c,i)=>`<i style="width:1.7em;height:1.7em;border-radius:50%;background:${c};box-shadow:0 0 0 1px #CCC${i==0?",0 0 0 3px #fff,0 0 0 4.5px #0B0C0F":""}"></i>`).join("")}</div>
     <span style="margin-top:auto;background:#0D6B4F;color:#fff;text-align:center;border-radius:.45em;padding:.55em;font-weight:500">Next: sizes</span>
   </div></div></div>`);

const mkAgent=()=>mk(`<div style="display:grid;grid-template-columns:1.3fr 1fr;height:100%">
  <div style="background:#EEE9E0;display:grid;place-items:center;padding:2em">${cap("#3B4A3F","#2A362E")}</div>
  <div style="display:flex;flex-direction:column;font-size:.62em;border-left:1px solid #E5E8FF">
   <div style="background:#2950FF;color:#fff;padding:.8em 1em;font-weight:600">Store assistant <span style="font-weight:400;opacity:.8">· AI</span></div>
   <div style="flex:1;background:#F6F8FF;padding:.9em;display:flex;flex-direction:column;gap:.55em">
    <span class="msg u" style="padding:.5em .7em">Does this come in navy?</span>
    <span class="msg a" style="padding:.5em .7em">Yes, Field Cap in navy is in stock in all sizes.</span>
    <span class="msg u" style="padding:.5em .7em">Add a 7¼ please</span>
    <span class="msg a act" style="padding:.5em .7em">✓ Added to cart</span>
   </div></div></div>`);

const mkCode=()=>`<div class="mk"><div class="mk-in auto" style="background:#0F1115">
  <div class="code-tabs"><span class="on">run.js</span><span>run.graphql</span><span>shopify.extension.toml</span></div>
  <div class="code"><span class="c">// Shopify Function · product discount</span>
<span class="k">export function</span> <span class="f">run</span>(input) {
  <span class="k">const</span> caps = input.cart.lines.<span class="f">filter</span>(
    (line) =&gt; line.merchandise.product.inBundle
  );
  <span class="k">const</span> qty = caps.<span class="f">reduce</span>((n, l) =&gt; n + l.quantity, <span class="n">0</span>);
  <span class="k">if</span> (qty &lt; <span class="n">2</span>) <span class="k">return</span> { discounts: [] };

  <span class="k">return</span> {
    discounts: [{
      message: <span class="s">"Bundle: save 15%"</span>,
      targets: caps.<span class="f">map</span>((l) =&gt; ({ cartLine: { id: l.id } })),
      value: { percentage: { value: <span class="n">15</span> } },
    }],
  };
}
<span class="g">✓ Deployed</span> <span class="c">· shopify app deploy · API 2026-10</span></div></div></div>`;

/* ---------------------------------------------------------------- data */
const SERVICES=[
  {slug:"shopify-app-development",name:"Shopify App & Store Development",short:"Shopify Apps & Development",ic:"apps",c:"g",route:true},
  {slug:"ai-agents-automation",name:"AI Agents & Automation",short:"AI Agents & Automation",ic:"chat",c:"b",route:true},
  {slug:"integrations",name:"App & API Integrations",ic:"link",d:"ERP, CRM, 3PL and marketplace connections that keep data in sync."},
  {slug:"performance",name:"Performance Optimisation",ic:"gauge",d:"Faster stores: Core Web Vitals, app and script clean-up."},
  {slug:"analytics",name:"Analytics & Reporting",ic:"chart",d:"GA4, server-side tracking, dashboards and weekly reports."},
  {slug:"custom-software",name:"Custom Software",ic:"code",d:"Internal tools, dashboards, customer portals and MVPs."},
];
const WORK=[
  {id:"xpreorder",t:"XPreOrder",d:"Our public Shopify app for preorders, deposits and partial payments.",tags:[["Shopify App","g"],["Our product","n"]],cat:["shopify"],mock:mkXPreOrder,live:"Live on the Shopify App Store"},
  {id:"bundles",t:"Bundles & quantity-break app",d:"Mix-and-match bundles, discounted at checkout by a Shopify Function.",tags:[["Shopify App","g"]],cat:["shopify"],mock:mkBundles},
  {id:"ai-studio",t:"AI product image & copy studio",d:"Studio images and SEO copy for a whole catalogue, approved by the team.",tags:[["AI","b"],["Shopify","g"]],cat:["ai","shopify"],mock:mkStudio},
  {id:"order-hub",t:"Multi-store order hub",d:"One order queue for a supplier selling through several Shopify stores.",tags:[["Custom Software","n"],["Integrations","n"]],cat:["custom","integrations"],mock:mkOrderHub},
  {id:"importer",t:"Supplier catalogue importer",d:"Supplier catalogues in any format, uploaded to several stores at once.",tags:[["Integrations","n"],["Shopify","g"]],cat:["integrations","shopify"],mock:mkImporter},
  {id:"xocialai",t:"XocialAI",d:"Our AI social media manager: writes, designs and schedules posts.",tags:[["AI","b"],["Our product","n"]],cat:["ai"],mock:mkXocial,live:"Live product"},
  {id:"design-centre",t:"Custom apparel design centre",d:"A design wizard and artwork editor that turns sketches into complete quote requests.",tags:[["Custom Software","n"]],cat:["custom"],mock:mkDesign},
  {id:"demo-agent",t:"AI store agent (demo)",d:"Support bot and shopping agent on a Shopify development store.",tags:[["AI","b"],["Shopify","g"]],cat:["ai","shopify"],mock:mkAgent,soon:"In progress"},
];
const W=id=>WORK.find(w=>w.id===id);
const STEPS=[
  ["15-minute call","Tell us what’s slowing your store or team down","Ask questions, check fit","A straight answer on whether we can help"],
  ["Plan & fixed quote","Review the plan","Write the scope, timeline and price",`A written plan and fixed quote within 2 business days`,true],
  ["Build & weekly demos","Give feedback each week","Build, test with real data, show progress","Working software you see every week"],
  ["Launch & support","Go live","Monitor, fix, document, train","A handover, docs and an optional support plan"],
];

/* ---------------------------------------------------------------- shared blocks */
const secHead=(eb,title,text="",o={})=>`<div class="sec-head ${o.center?"center":""} rv"><span class="eyebrow ${o.c||""}">${eb}</span><h2 class="h2">${title}</h2>${text?`<p class="lead">${text}</p>`:""}</div>`;
const bookBtn=(label="Book a 15-min call",cls="btn-primary")=>`<button class="btn ${cls}" data-book>${ic("cal")}${label}</button>`;
const device=(m)=>`<div class="device"><div class="device-screen">${m()}</div><div class="device-base"></div></div>`;
const tile=(w,i=0)=>{const cs=caseOf(w.id);return `<a class="tile rv" style="--i:${i%3}" ${cs?`href="#/case-studies/${cs.slug}"`:`href="#" data-nr="Portfolio item pages are in the next review round."`} data-cat="${w.cat.join(" ")}">
  <div class="cover">${device(w.mock)}${cs?`<span class="cs-badge">${ic("file")}Case study</span>`:""}${w.live?`<span class="live"><i></i>${w.live}</span>`:""}${w.soon?`<span class="live"><i style="background:#E0A93A"></i>${w.soon}</span>`:""}</div>
  <div class="tile-meta"><div class="tags">${w.tags.map(t=>`<span class="tg ${t[1]}">${t[0]}</span>`).join("")}</div><h3>${w.t}${ic("arrowUR")}</h3><p>${w.d}</p></div></a>`;};

const stepsBlock=()=>`<div class="steps rv" data-steps><div class="steps-line"><i></i></div>${STEPS.map((s,i)=>`<div class="step"><div class="n">0${i+1}</div><h4>${s[0]}</h4><dl><div><dt>You</dt><dd>${s[1]}</dd></div><div><dt>We</dt><dd>${s[2]}</dd></div><div><dt>You get</dt><dd class="get"${s[4]?" data-ph":""}>${s[3]}</dd></div></dl></div>`).join("")}</div>`;

const ctaBand=(title="Tell us what your store needs.",text="A 15-minute call is enough to know whether we can help. No slides, no sales script.",cta="Book a 15-min call")=>`<section class="sec s-sm"><div class="wrap"><div class="cta-band rv">
  <div><span class="eyebrow light">Let’s talk</span><h2 class="h2" style="margin-top:16px">${title}</h2><p>${text}</p></div>
  <div class="cta-opts">
    <button class="cta-opt main" data-book><span class="ic">${ic("cal")}</span><span style="text-align:left"><b>${cta}</b><small>Pick a time that suits you · Google Meet</small></span>${ic("arrow","go")}</button>
    <a class="cta-opt" href="#" data-nr="WhatsApp opens wa.me/&lt;number&gt; with a prefilled message. Number pending (Q7)."><span class="ic">${ic("chat")}</span><span><b>WhatsApp</b><small>Message the team directly</small></span>${ic("arrow","go")}</a>
    <a class="cta-opt" href="mailto:support@xubitar.com"><span class="ic">${ic("mail")}</span><span><b>support@xubitar.com</b><small>We reply within one business day ${PH()}</small></span>${ic("arrow","go")}</a>
  </div></div></div></section>`;

const faqBlock=(list)=>`<div class="faq rv">${list.map((f,i)=>`<details${i===0?" open":""}><summary>${f[0]}<span class="pm">${ic("plus")}</span></summary><p>${f[1]}</p></details>`).join("")}</div>`;

/* ---------------------------------------------------------------- header / footer */
function header(){
  return `<header class="hdr" id="hdr"><div class="wrap hdr-in">
  <a class="logo" href="#/" aria-label="Xubitar home"><img src="${LOGO}" alt="Xubitar" width="87" height="25"></a>
  <nav class="nav" aria-label="Main">
    <div class="dd" id="dd"><button class="nav-link" aria-expanded="false" aria-haspopup="true" id="dd-btn">Services ${ic("chevD")}</button>
      <div class="dd-menu" role="menu">
        ${SERVICES.map(s=>`<a class="dd-item" role="menuitem" href="${s.route?`#/services/${s.slug}`:"#"}" ${s.route?"":`data-nr="The ${s.name} page uses the same template as the Shopify page. It is in the next review round."`}><span class="dd-ic ${s.c||""}">${ic(s.ic)}</span>${s.name}${s.c==="g"||s.c==="b"?`<span class="k">Core</span>`:""}</a>`).join("")}
        <div class="dd-sep"></div><a class="dd-all" href="#" data-nr="The services overview page is in the next review round.">All services ${ic("arrow")}</a>
      </div></div>
    <a class="nav-link" data-nav="ai" href="#/services/ai-agents-automation">AI Agents <span class="dot"></span></a>
    <a class="nav-link" data-nav="work" href="#/work">Work</a>
    <a class="nav-link" data-nav="cases" href="#/case-studies">Case studies</a>
    <a class="nav-link" href="#" data-nr="The Our Apps page is in the next review round.">Our Apps</a>
    <a class="nav-link" href="#" data-nr="The About page is in the next review round.">About</a>
  </nav>
  <div class="hdr-right">
    <a class="btn btn-outline btn-sm" href="#" data-nr="The Contact page already exists and will be restyled in the next round.">Contact</a>
    ${bookBtn("Book a 15-min call","btn-primary btn-sm")}
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">${ic("menu")}</button>
  </div></div></header>
  <div class="mnav" id="mnav" aria-label="Mobile menu">
    <a class="mi" href="#/services/shopify-app-development">Shopify Apps & Development ${ic("chevR")}</a>
    <a class="mi" href="#/services/ai-agents-automation">AI Agents ${ic("chevR")}</a>
    <div class="sub">${SERVICES.slice(2).map(s=>`<a href="#" data-nr="In the next review round.">${s.name}</a>`).join("")}</div>
    <a class="mi" href="#/work">Work ${ic("chevR")}</a>
    <a class="mi" href="#/case-studies">Case studies ${ic("chevR")}</a>
    <a class="mi" href="#" data-nr="In the next review round.">Our Apps ${ic("chevR")}</a>
    <a class="mi" href="#" data-nr="In the next review round.">About ${ic("chevR")}</a>
    <div class="mcta">${bookBtn("Book a 15-min call","btn-primary btn-lg")}<a class="btn btn-outline btn-lg" href="mailto:support@xubitar.com">${ic("mail")}support@xubitar.com</a></div>
  </div>`;
}
function footer(){
  const nr='data-nr="In the next review round."';
  const col=(h,items)=>`<div><h5>${h}</h5><ul>${items.join("")}</ul></div>`;
  return `<footer class="ftr"><div class="wrap">
  <div class="ftr-grid">
   ${col("Services",SERVICES.map(s=>`<li><a href="${s.route?`#/services/${s.slug}`:"#"}" ${s.route?"":nr}>${s.short||s.name}</a></li>`))}
   ${col("Case studies",[["Shopify bundles app","bundles-app"],["AI product studio","ai-product-studio"],["Catalogue importer","catalogue-importer"],["Multi-store order hub","order-hub"],["Performance"],["Analytics"]].map(c=>c[1]?`<li><a href="#/case-studies/${c[1]}">${c[0]}</a></li>`:`<li><a href="#" data-nr="No case study yet for this service (open question Q9).">${c[0]}<span class="soon">Soon</span></a></li>`))}
   ${col("Company",[`<li><a href="#" ${nr}>About</a></li>`,`<li><a href="#" ${nr}>Careers</a></li>`,`<li><a href="#" data-nr="The Blog link appears once the first 3 posts are published (phase 2).">Blog<span class="soon">Soon</span></a></li>`,`<li><a href="#" ${nr}>Contact</a></li>`])}
   ${col("Contact",[`<li><a href="mailto:support@xubitar.com">support@xubitar.com</a></li>`,`<li><a href="#" data-nr="WhatsApp number pending (Q7).">WhatsApp</a></li>`,`<li><a href="#" data-book>Book a 15-min call</a></li>`,`<li><a href="#" ${nr} data-ph>Dhaka, Bangladesh</a></li>`])}
   ${col("Legal",[`<li><a href="#" ${nr}>Privacy policy</a></li>`,`<li><a href="#" ${nr}>Terms</a></li>`,`<li><a href="#" ${nr}>Cookie settings</a></li>`])}
  </div>
  <div class="ftr-bot">
    <img src="${LOGO}" alt="Xubitar" width="77" height="22">
    <span class="tl">Shopify apps and AI agents, built for your store.</span>
    <div class="socials">${[["li","LinkedIn"],["fb","Facebook"],["ig","Instagram"],["xs","X"]].map(s=>`<a href="#" aria-label="${s[1]}" data-nr="Social profile URLs pending (Q14).">${ic(s[0])}</a>`).join("")}</div>
    <div class="cp"><span>© 2026 Xubitar. All rights reserved.</span><span>Shopify is a trademark of Shopify Inc. Xubitar is an independent developer.</span></div>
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

/* ================================================================ PAGES */
function pageHome(){
  return `
<section class="hero"><div class="wrap hero-grid">
  <div>
    <span class="pill rv"><span class="tag">${ic("bag")}For Shopify merchants</span><span class="pill-t">Shopify app &amp; store development · AI agents</span></span>
    <h1 class="h1 rv" style="--i:1">Shopify apps and AI agents, built for your store.</h1>
    <p class="lead rv" style="--i:2">We build custom Shopify apps and integrations, and add AI that answers shoppers, picks up calls and takes busywork off your team.</p>
    <div class="btns rv" style="--i:3">${bookBtn("Book a 15-min call","btn-primary btn-lg")}<a class="btn btn-outline btn-lg" href="#/work">See our work ${ic("arrow")}</a></div>
    <div class="trust rv" style="--i:4">
      <span class="it">${stars}<span><b>5.0</b> · XPreOrder on the Shopify App Store</span></span>
      <span class="it">${ic("clock","i")}<span data-ph>Reply within one business day</span></span>
    </div>
  </div>
  <div class="hv" aria-label="A Shopify store with an AI assistant answering a shopper and an AI call card" role="img">
    <div class="hv-bg"></div>
    <div class="browser">
      <div class="browser-bar"><span class="dots"><i></i><i></i><i></i></span><span class="url">${ic("lock")}harbor-pine.myshopify.com/products/waxed-cap</span></div>
      <div class="store-nav"><b>HARBOR &amp; PINE</b><span class="lnks"><span>Shop</span><span>Collections</span><span>Journal</span></span><span class="cart">${ic("bag")}<span class="cart-n">1</span></span></div>
      <div class="pdp">
        <div><div class="pdp-img">${cap()}</div><div class="pdp-thumbs"><i></i><i></i><i></i><i></i></div></div>
        <div class="pdp-info"><small>Headwear</small><h4>Waxed Canvas Cap</h4><div class="price">$42.00 <span class="rv-s">${stars}</span></div>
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
  <div class="proof-r"><span class="appic g">XP</span><span class="t"><b>XPreOrder ${stars}</b>5.0 · our app on the Shopify App Store</span></div>
</div></div>

<section class="sec"><div class="wrap">
  <div class="sec-row">${secHead("Selected work","Real Shopify apps and tools, shipped.","From public App Store apps to multi-store order systems.")}<a class="arrow-link ink rv" href="#/work">See all work ${ic("arrow")}</a></div>
  <div class="work-grid">${["xpreorder","bundles","ai-studio","order-hub","importer","xocialai"].map((id,i)=>tile(W(id),i)).join("")}</div>
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("What we do","Two things, done properly.","Shopify apps and AI agents lead. Integrations, speed, analytics and custom software sit behind them, so you never need a second agency.")}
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
  <div class="support-row">${SERVICES.slice(2).map((s,i)=>`<a class="srv rv" style="--i:${i}" href="#" data-nr="The ${s.name} page is in the next review round (same template as the Shopify page)."><span class="ic">${ic(s.ic)}</span><h4>${s.name}${ic("arrow")}</h4><p>${s.d}</p></a>`).join("")}</div>
</div></section>

<section class="sec bg-ink" id="ai-action"><div class="wrap ai-wrap">
  <div>
    <div class="rv"><span class="eyebrow blue" style="color:#7F98FF">AI in action</span><h2 class="h2" style="margin-top:16px">AI that does real work in your store.</h2><p class="lead" style="margin-top:18px">Connected to your products, orders and policies. It says it’s an AI, and a person is always one step away.</p></div>
    <div class="ai-tabs rv" role="tablist" aria-label="AI agents">${AI_PANELS.map((p,i)=>`<button class="ai-tab" role="tab" id="t-${p.k}" aria-controls="p-${p.k}" aria-selected="${i===0}" data-ai="${i}"><span class="t"><span class="ic">${ic(p.ic)}</span>${p.t}</span><ul>${p.b.map(b=>`<li>${ic("check")}${b}</li>`).join("")}</ul></button>`).join("")}</div>
  </div>
  <div class="ai-stage rv" style="--i:1">${AI_PANELS.map((p,i)=>`<div class="ai-panel ${i===0?"on":""}" role="tabpanel" id="p-${p.k}" aria-labelledby="t-${p.k}">${p.html()}<div class="ai-meta"><span>${ic("shield")}Says it’s an AI</span><span>${ic("db")}Your store data</span><span>${ic("user")}Human handoff</span></div></div>`).join("")}</div>
</div></section>

<section class="sec"><div class="wrap">
  ${secHead("How it works","From first call to launch, in four clear steps.","You always know what happens next, what you need to do, and what you get.")}
  ${stepsBlock()}
</div></section>

<section class="sec bg-surface"><div class="wrap">
  ${secHead("Built by Xubitar","We don’t just build apps. We run our own.","The same team that builds for you ships and supports these products every day.")}
  <div class="prod-grid">
    <div class="prodc rv">
      <div class="top"><span class="appic g">XP</span><div><b>XPreOrder</b><small>${stars} 5.0 · Shopify App Store</small></div></div>
      <p>Preorders with deposits, partial payments, countdowns, email updates and multiple languages. A public Shopify app, built and run by us.</p>
      <div class="btns"><a class="btn btn-primary" href="https://apps.shopify.com/xpreorder" target="_blank" rel="noopener">Install on Shopify ${ic("ext")}</a><a class="btn btn-outline" href="#" data-nr="The Our Apps page is in the next review round.">Learn more</a></div>
      <div class="vis"><div class="browser">${mkXPreOrder()}</div></div>
    </div>
    <div class="prodc rv" style="--i:1">
      <div class="top"><span class="appic" style="background:var(--blue)">X</span><div><b>XocialAI</b><small>AI social media manager</small></div></div>
      <p>Writes, designs and schedules posts on all major networks, with an optional approval step before anything goes live.</p>
      <div class="btns"><a class="btn btn-outline" href="https://xocialai.com/" target="_blank" rel="noopener">Visit xocialai.com ${ic("ext")}</a></div>
      <div class="vis"><div class="browser">${mkXocial()}</div></div>
    </div>
  </div>
</div></section>

<section class="sec s-md"><div class="wrap">
  ${secHead("What clients say","Merchants who work with us.","",{})}
  <div class="quotes">${[["Every order from every store is in one place, and the team knows exactly what to do next.","Operations lead","Australian headwear supplier"],["Bundles set up in minutes, and checkout just works.","Founder","Shopify apparel brand"],["We review and approve; the studio does the heavy lifting.","Ecommerce manager","Australian headwear brand"]].map((q,i)=>`<figure class="quote rv" style="--i:${i}" data-ph><blockquote>“${q[0]}”</blockquote><figcaption class="who"><i></i><span><b>${q[1]}</b><span>${q[2]}</span></span></figcaption></figure>`).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: this section stays hidden at launch until real, permitted quotes exist.</p>
</div></section>

${ctaBand()}`;
}

/* ---------------------------------------------------------------- Shopify service page */
function pageShopify(){
  const probs=[["“No app does exactly what we need.”","You run three apps and a spreadsheet to fake one feature."],["“Our checkout logic stopped working.”","Scripts and checkout.liquid are gone. Custom logic now needs Functions."],["“Theme hacks slow the store down.”","Copied snippets and old apps load scripts on every page."],["“Apps break after API updates.”","Shopify ships a new API version every quarter."]];
  const offers=[["apps","Custom & public apps","Private apps for your store, or public apps for the App Store."],["code","Shopify Functions","Discounts, shipping and payment rules, bundles at checkout."],["card","Checkout & account extensions","Blocks in checkout, thank-you and customer account pages."],["layers","Theme app extensions","Theme blocks merchants can edit, with no code in the theme."],["box","Preorders, bundles, B2B","Selling models Shopify doesn’t cover out of the box."],["globe","International selling","Shopify Markets setup: currencies, languages, domains."],["refresh","Scripts migration","Move retired Scripts and checkout.liquid logic to Functions."],["shield","Ongoing support","Monthly hours, fixes and API version upgrades."]];
  const faqs=[["Do you build public apps or custom apps for one store?","Both. Custom apps are built for one store or organisation. Public apps go through Shopify App Store review. We build and run our own public app, XPreOrder."],["Our Shopify Scripts stopped working. Can you replace them?","Yes. We rebuild discount, shipping and payment logic as Shopify Functions, and checkout customisations as checkout UI extensions."],["How long does a custom app take?","It depends on scope. After the first call you get a written plan with a timeline and a fixed quote, so you know before we start."],["Do you maintain the app after launch?","Yes, through an optional monthly support plan: bug fixes, API version upgrades and small improvements."],["Will it slow down my store?","No. We use theme app extensions and Functions, which Shopify loads efficiently, instead of scripts injected into the theme."]];
  return `
<section class="p-hero"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${ic("chevR")}<a href="#" data-nr="In the next review round.">Services</a>${ic("chevR")}<span>Shopify App &amp; Store Development</span></nav>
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
  <div class="sec-row">${secHead("Work","Shopify apps we’ve built.","")}<a class="arrow-link ink rv" href="#/work">See all work ${ic("arrow")}</a></div>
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
  ${secHead("Ongoing support","Keep your apps healthy after launch.","Monthly plans for fixes, API upgrades and small improvements. Plan names, hours and prices are still to be confirmed.")}
  <div class="plans">${[["Care","4","For one app or a small store",["Bug fixes","Quarterly API version upgrade","Uptime and error alerts","Email support"]],["Growth","12","For stores that keep improving",["Everything in Care","Small features each month","Monthly check-in call","Priority response"],1],["Partner","30","For complex stores and Plus",["Everything in Growth","Dedicated developer","Roadmap planning","Same-day critical fixes"]]].map((p,i)=>`<div class="plan rv ${p[4]?"hl":""}" style="--i:${i}" data-ph><div class="pn">${p[0]}${p[4]?`<span class="bd">Most chosen</span>`:""}</div><div class="hrs">${p[1]} <small>hours / month</small></div><div class="pd">${p[2]}</div><ul>${p[3].map(x=>`<li>${ic("check")}${x}</li>`).join("")}</ul>${bookBtn("Discuss this plan",p[4]?"btn-primary":"btn-outline")}</div>`).join("")}</div>
  <p class="note-bar rv">${ic("info")}Prototype note: plan names, hours and prices are placeholders (open question Q2).</p>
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
    {t:"AI support bot",d:"Answers questions about products, shipping, returns and order status, 24/7. Hands off to a person when needed.",c:["Store catalogue","Policies","Order data","Helpdesk"],
     v:`<div class="mini"><span class="msg u" style="align-self:flex-end;background:var(--ink);color:#fff">What’s your return policy?</span><span class="msg a" style="background:var(--blue-tint)">30 days, free returns in the US. Want me to start one for order #1042?</span><span class="msg u" style="align-self:flex-end;background:var(--ink);color:#fff">Yes please</span><span class="msg a" style="background:var(--blue);color:#fff;font-weight:500">✓ Return label sent to your email</span></div>`},
    {t:"In-store AI shopping agent",d:"Helps shoppers find and compare products, answers sizing and fit questions, and adds items to the cart.",c:["Shopify agent tools","Catalog & cart","Size charts"],
     v:`<div class="mini"><span class="msg u" style="align-self:flex-end;background:var(--ink);color:#fff">Warm hat for hiking?</span><div class="prod-row"><div class="prod-c sel"><div class="im">${beanie()}</div><b>Merino Beanie</b><span>$32</span></div><div class="prod-c"><div class="im">${cap("#3B4A3F","#2A362E")}</div><b>Trail Cap</b><span>$38</span></div></div><span class="msg a" style="background:var(--blue);color:#fff;font-weight:500">✓ Added to cart</span></div>`},
    {t:"AI call agent",d:"Answers incoming calls: order status, opening hours, FAQs. Takes messages and forwards to a person.",c:["Phone number","Order data","Team inbox"],
     v:`<div class="mini" style="gap:10px"><div style="display:flex;align-items:center;gap:10px"><span style="width:36px;height:36px;border-radius:11px;background:var(--blue);color:#fff;display:grid;place-items:center">${ic("phone").replace("<svg","<svg width=\"17\"")}</span><div><b style="display:block;font-size:13px">Incoming call</b><span style="color:var(--muted)">Answered by AI · 1:12</span></div></div><div class="wave" style="height:26px;margin:2px 0">${Array.from({length:30},(_,i)=>`<i style="--h:${25+Math.round(Math.abs(Math.sin(i*1.3))*75)}%;--dl:${(i%6)*.09}s"></i>`).join("")}</div><div style="display:flex;flex-direction:column;gap:5px"><span style="display:flex;gap:7px;align-items:center">${ic("check").replace("<svg","<svg width=\"13\" style=\"color:var(--blue)\"")}Said it’s an AI at the start</span><span style="display:flex;gap:7px;align-items:center">${ic("check").replace("<svg","<svg width=\"13\" style=\"color:var(--blue)\"")}Order status read out</span><span style="display:flex;gap:7px;align-items:center">${ic("check").replace("<svg","<svg width=\"13\" style=\"color:var(--blue)\"")}Summary sent to team</span></div></div>`},
  ];
  const biz=[["flow","n8n workflow automation","Leads, CRM, email and reports that run themselves. Built on your own n8n by default.",["New lead → enrich → CRM","Weekly report to Slack","Invoice data into accounting"]],["book","RAG chatbots","An assistant trained on your documents, help centre or policies, that cites its sources.",["Internal knowledge assistant","Customer help centre bot","Policy and HR Q&A"]],["zap","AI steps in your processes","Sort emails, draft replies and extract data, with a person approving each step.",["Email triage and drafts","Data from PDFs and invoices","Human approval built in"]]];
  const cmp=[["Answers common questions","Yes","Yes"],["Uses your own data (ERP, helpdesk, PDFs)","Limited","Yes"],["Takes actions (cart, returns, order lookup)","Basic","Yes"],["WhatsApp and phone channels","Chat only","Yes"],["Your brand voice and fixed price rules","Limited","Yes"],["Reporting and human handoff","Basic","Yes"]];
  const faqs=[["Will customers know they’re talking to an AI?","Yes. Our agents always say they are AI and offer a person. This follows the EU AI Act transparency rules and builds trust."],["Shopify already has an AI chat. Why build a custom one?","Shopify Inbox’s agent covers the basics. We build when a store needs more: its own data sources, real actions, WhatsApp and phone, its brand voice, reporting and human handoff."],["Can the bot promise discounts or prices by mistake?","No. Answers come from approved sources, and prices, discounts and promises follow fixed rules. Businesses can be held to what their bot says, so we design for that."],["Is our customer data used to train AI models?","No. Client data is not used to train AI models. We sign a data processing agreement where customer data passes through our systems."],["Can the call agent make outbound calls?","Not at launch. We build inbound call agents only, because outbound AI calls need prior consent in many places, including the US."]];
  return `
<section class="p-hero"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${ic("chevR")}<a href="#" data-nr="In the next review round.">Services</a>${ic("chevR")}<span>AI Agents &amp; Automation</span></nav>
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
  <div class="track on" data-trackp="0"><div class="agents">${agents.map((a,i)=>`<div class="agent rv" style="--i:${i}"><div class="av">${a.v}</div><div class="bd"><h3>${a.t}</h3><p>${a.d}</p><div class="conn"><small>Connected to</small><div>${a.c.map(x=>`<span>${x}</span>`).join("")}</div></div></div></div>`).join("")}</div></div>
  <div class="track" data-trackp="1"><div class="biz">${biz.map(b=>`<div class="biz-c"><span class="ic">${ic(b[0])}</span><h3>${b[1]}</h3><p>${b[2]}</p><ul>${b[3].map(x=>`<li>${ic("check")}${x}</li>`).join("")}</ul></div>`).join("")}</div></div>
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
  <div class="demo-vid" data-ph><div><span class="pl">${ic("play")}</span>Demo store recording<br><small style="color:#6B717B">Placeholder · demo agent in progress (Q8)</small></div></div>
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
  {slug:"bundles-app",tile:"bundles",short:"Bundles app",svc:"Shopify App & Store Development",tc:"g",acc:"g",svcRoute:"#/services/shopify-app-development",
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
  {slug:"ai-product-studio",tile:"ai-studio",short:"AI product studio",svc:"AI Agents & Automation",tc:"b",acc:"b",svcRoute:"#/services/ai-agents-automation",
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
  {slug:"catalogue-importer",tile:"importer",short:"Catalogue importer",svc:"App & API Integrations",tc:"n",acc:"g",svcRoute:null,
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
  {slug:"order-hub",tile:"order-hub",short:"Multi-store order hub",svc:"Custom Software",tc:"n",acc:"g",svcRoute:null,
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

/* ---------------------------------------------------------------- Work page (portfolio only) */
function pageWork(){
  const cats=[["all","All work"],["shopify","Shopify"],["ai","AI"],["integrations","Integrations"],["custom","Custom software"]];
  const count=c=>c==="all"?WORK.length-1:WORK.slice(1).filter(w=>w.cat.includes(c)).length;
  const x=W("xpreorder");
  return `
<section class="p-hero" style="padding-bottom:72px"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${ic("chevR")}<span>Work</span></nav>
  <div style="max-width:820px"><span class="eyebrow rv">Work</span><h1 class="h1 rv" style="--i:1;margin-top:20px">Shopify apps, AI tools and systems we’ve shipped.</h1><p class="lead rv" style="--i:2;margin-top:22px;max-width:620px">Our portfolio: real projects, shown as they look. Client names appear only with permission.</p></div>
</div></section>

<section style="padding-bottom:40px"><div class="wrap">
  <div class="feat rv">
    <a class="tile" href="https://apps.shopify.com/xpreorder" target="_blank" rel="noopener"><div class="cover">${device(x.mock)}<span class="live"><i></i>${x.live}</span></div></a>
    <div><div class="tags"><span class="tg">Shopify App</span><span class="tg n">Our product</span></div><h2>XPreOrder: our own public Shopify app</h2><p>Preorders with deposits, partial payments, countdowns and email updates. Built, listed and supported by our team.</p>
      <dl><div><dt>Platform</dt><dd>Shopify App Store</dd></div><div><dt>Rating</dt><dd style="display:flex;gap:6px;align-items:center">${stars} 5.0</dd></div><div><dt>Built with</dt><dd>Admin GraphQL API</dd></div><div><dt>Status</dt><dd>Live</dd></div></dl>
      <div class="btns" style="margin-top:28px"><a class="btn btn-primary" href="https://apps.shopify.com/xpreorder" target="_blank" rel="noopener">View on the App Store ${ic("ext")}</a></div></div>
  </div>
  <div class="filters rv" role="group" aria-label="Filter work">${cats.map((c,i)=>`<button aria-pressed="${i===0}" data-f="${c[0]}">${c[1]} <span>${count(c[0])}</span></button>`).join("")}</div>
  <div class="work-grid" id="wg">${WORK.slice(1).map((w,i)=>tile(w,i)).join("")}</div>
</div></section>

<section class="sec s-md"><div class="wrap"><div class="cs-band rv">
  <div><span class="eyebrow">Case studies</span><h3>Want the full story behind a project?</h3><p>Projects marked “Case study” have their own page: the client’s problem, what we built and what changed.</p></div>
  <a class="btn btn-dark btn-lg" href="#/case-studies">Read the case studies ${ic("arrow")}</a>
</div></div></section>

${ctaBand("Have a project like these?","Tell us about it in a 15-minute call. You’ll know quickly whether we’re the right team.")}`;
}

/* ---------------------------------------------------------------- Case studies index */
function pageCases(){
  const f=CASES[0], rest=CASES.slice(1);
  const card=(c,i)=>`<a class="csc rv" style="--i:${i%2}" href="#/case-studies/${c.slug}">
    <div class="cover ${c.acc==="b"?"b":""}">${device(c.hero)}</div>
    <div class="csc-body"><div class="tags"><span class="tg ${c.tc}">${c.svc}</span></div><h3>${c.title}</h3><p>${c.problem}</p>
      <div class="csc-res"><span><b>${c.big[0]}</b>${c.big[1]}</span><span class="go">${ic("arrow")}</span></div></div></a>`;
  return `
<section class="p-hero" style="padding-bottom:72px"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${ic("chevR")}<span>Case studies</span></nav>
  <div style="max-width:820px"><span class="eyebrow rv">Case studies</span><h1 class="h1 rv" style="--i:1;margin-top:20px">The problem, what we built, and what changed.</h1><p class="lead rv" style="--i:2;margin-top:22px;max-width:640px">One in-depth story for each service. Client names appear only with permission.</p></div>
</div></section>

<section style="padding-bottom:28px"><div class="wrap">
  <a class="cs csf rv" href="#/case-studies/${f.slug}">
    <div class="cs-vis">${device(f.hero)}</div>
    <div class="cs-body"><span class="label">Featured · ${f.svc}</span><h3>${f.title}</h3>
      <dl class="cs-flow"><div><dt>Problem</dt><dd>“${f.problem}”</dd></div><div><dt>Built</dt><dd>${f.summary}</dd></div><div class="res"><dt>Result</dt><dd>${f.big[0]} ${f.big[1]}</dd></div></dl>
      <span class="arrow-link">Read the case study ${ic("arrow")}</span></div>
  </a>
</div></section>

<section class="sec s-md"><div class="wrap">
  <div class="csc-grid">${rest.map(card).join("")}
    <div class="csc soon rv" style="--i:1"><span class="eyebrow">Coming next</span><h3>More stories on the way</h3>
      <div class="soon-row"><span class="dd-ic">${ic("gauge")}</span><div><b>Performance Optimisation</b><small>Case study in planning</small></div></div>
      <div class="soon-row"><span class="dd-ic">${ic("chart")}</span><div><b>Analytics &amp; Reporting</b><small>Case study in planning</small></div></div>
    </div>
  </div>
  <p class="note-bar rv">${ic("info")}Prototype note: timelines, results and quotes are sample figures until each client confirms them.</p>
</div></section>

<section class="sec s-sm bg-surface"><div class="wrap"><div class="cs-band rv" style="background:#fff">
  <div><span class="eyebrow">Work</span><h3>Looking for the portfolio?</h3><p>See every app, tool and system we’ve shipped, shown as it looks.</p></div>
  <a class="btn btn-dark btn-lg" href="#/work">See our work ${ic("arrow")}</a>
</div></div></section>

${ctaBand("Have a problem like these?","Tell us about it in a 15-minute call. You’ll know quickly whether we can help.")}`;
}

/* ---------------------------------------------------------------- Case study detail (brief §8.3) */
function pageCase(c){
  const nx=CASES[(CASES.indexOf(c)+1)%CASES.length];
  const svcLink=c.svcRoute?`href="${c.svcRoute}"`:`href="#" data-nr="This service page uses the same template as the Shopify page. It is in the next review round."`;
  return `<div class="csp ${c.acc==="b"?"b":""}">
<section class="p-hero cs-hero"><div class="wrap">
  <nav class="crumbs rv" aria-label="Breadcrumb"><a href="#/">Home</a>${ic("chevR")}<a href="#/case-studies">Case studies</a>${ic("chevR")}<span>${c.short}</span></nav>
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

/* ---------------------------------------------------------------- booking modal + fab + review bar */
function chrome(){
  const days=[];for(let i=0;i<2;i++)days.push('<span class="d"></span>');
  for(let d=1;d<=31;d++){const dow=(d+1)%7;/* 0=Sun; Dec 1 2026 = Tue */const ok=d>=6&&dow<=4;days.push(ok?`<button data-day="${d}" aria-label="December ${d}">${d}</button>`:`<span class="d">${d}</span>`);}
  return `
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="bk-t"><div class="modal-box" id="bk">
  <button class="modal-x" data-close aria-label="Close">${ic("x")}</button>
  <div class="bk-side"><img src="${LOGO}" alt="Xubitar"><div class="who">Xubitar team</div><h3 id="bk-t">Intro call</h3>
    <ul><li>${ic("clock")}15 min</li><li>${ic("globe")}Google Meet</li><li>${ic("cal")}<span id="bk-when">Pick a day and time</span></li></ul>
    <p>A short call about your store or business. You’ll get a straight answer on whether we can help.</p></div>
  <div class="bk-main">
    <div class="bk-q"><h4 id="bk-h">Select a date &amp; time</h4></div>
    <div class="cal-wrap"><div><div class="cal-head">December 2026<span><button aria-label="Previous month">${ic("chevL")}</button><button aria-label="Next month">${ic("chevR")}</button></span></div>
      <div class="cal">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d=>`<span class="dw">${d}</span>`).join("")}${days.join("")}</div></div>
      <div class="slots" id="slots"><span class="sd">Pick a day</span></div></div>
    <form class="bk-form" id="bk-form"><div class="fld"><label for="bk-n">Name</label><input id="bk-n" required autocomplete="name"></div><div class="fld"><label for="bk-e">Work email</label><input id="bk-e" type="email" required autocomplete="email"></div><div class="fld"><label for="bk-w">What do you need help with?</label><textarea id="bk-w" placeholder="For example: a bundle feature, an AI support bot, a slow store…"></textarea></div><button class="btn btn-primary" type="submit">Confirm call</button></form>
    <div class="bk-done"><span class="ok">${ic("check")}</span><h4>You’re booked</h4><p id="bk-done-t"></p><p>A calendar invite is on its way.</p></div>
    <div class="bk-note">${ic("info")}Prototype: stands in for the Calendly popup, which loads only on click.</div>
  </div></div></div>

<div class="fab" id="fab"><div class="fab-menu" role="menu">
  <div class="hd"><b>Talk to the team</b>Usually replies within a few minutes, Sun–Thu.</div>
  <a class="fab-item" href="#" data-nr="tawk.to live chat loads on first click, so it never slows the page."><span class="ic">${ic("msg")}</span><span>Live chat<small>Chat with a person</small></span></a>
  <a class="fab-item" href="#" data-nr="Opens wa.me/&lt;number&gt; with a prefilled message. Number pending (Q7)."><span class="ic" style="color:#128C4B">${ic("chat")}</span><span>WhatsApp<small>Message us on WhatsApp</small></span></a>
  <a class="fab-item" href="mailto:support@xubitar.com"><span class="ic">${ic("mail")}</span><span>Email<small>support@xubitar.com</small></span></a>
</div><button class="fab-btn" id="fab-btn" aria-expanded="false"><span class="on"></span>${ic("msg")}Chat</button></div>

<div class="toast" id="toast" role="status">${ic("info")}<span></span></div>`;
}

/* ================================================================ ROUTER + BEHAVIOUR */
const ROUTES={"/":["home",pageHome,"Xubitar · Shopify apps and AI agents, built for your store"],"/services/shopify-app-development":["shopify",pageShopify,"Shopify App & Store Development · Xubitar"],"/services/ai-agents-automation":["ai",pageAI,"AI Agents & Automation · Xubitar"],"/work":["work",pageWork,"Work · Xubitar"],"/case-studies":["cases",pageCases,"Case studies · Xubitar"]};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
let io;

function render(){
  const path=(location.hash.replace(/^#/,"")||"/").split("?")[0];
  let route=ROUTES[path];
  const m=path.match(/^\/case-studies\/([\w-]+)$/), cs=m&&CASES.find(c=>c.slug===m[1]);
  if(cs) route=["cases",()=>pageCase(cs),cs.short+" case study · Xubitar"];
  if(!route){ if(!/^\/?$/.test(path)&&location.hash.startsWith("#/")){ location.hash="#/"; } return; }
  const [key,fn,title]=route;
  $("#app").innerHTML=fn();
  document.title=title;
  window.scrollTo(0,0);
  $$("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===key));
  closeMenus();
  initReveal(); initAITabs(); initTrack(); initFilters();
}

function initReveal(){
  if(io) io.disconnect();
  const els=$$(".rv,[data-steps]");
  if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return;}
  io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{rootMargin:"0px 0px -60px 0px",threshold:.08});
  els.forEach(e=>io.observe(e));
}
let aiTimer;
function initAITabs(){
  clearInterval(aiTimer);
  const tabs=$$("[data-ai]"); if(!tabs.length) return;
  const show=i=>{tabs.forEach((t,j)=>t.setAttribute("aria-selected",String(i===j)));$$(".ai-panel").forEach((p,j)=>{p.classList.toggle("on",i===j);if(i===j){p.innerHTML=AI_PANELS[j].html()+p.innerHTML.slice(p.innerHTML.indexOf('<div class="ai-meta">'));}});};
  tabs.forEach((t,i)=>{t.addEventListener("click",()=>{show(i);restart();});
    t.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault();const n=(i+1)%tabs.length;tabs[n].focus();show(n);restart();}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault();const n=(i+tabs.length-1)%tabs.length;tabs[n].focus();show(n);restart();}});});
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const restart=()=>{clearInterval(aiTimer); if(reduce) return; aiTimer=setInterval(()=>{const i=tabs.findIndex(t=>t.getAttribute("aria-selected")==="true");show(i);},9000);};
  restart();
}
function initTrack(){
  $$("[data-track]").forEach(b=>b.addEventListener("click",()=>{const i=b.dataset.track;$$("[data-track]").forEach(x=>x.setAttribute("aria-selected",String(x===b)));$$("[data-trackp]").forEach(p=>p.classList.toggle("on",p.dataset.trackp===i));}));
}
function initFilters(){
  $$("[data-f]").forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.f;$$("[data-f]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$$("#wg .tile").forEach(t=>t.classList.toggle("hide",f!=="all"&&!t.dataset.cat.split(" ").includes(f)));}));
}

let toastT;
function toast(msg){const t=$("#toast");$("span",t).innerHTML=msg;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),3600);}
function closeMenus(){
  $("#dd")?.classList.remove("open");$("#dd-btn")?.setAttribute("aria-expanded","false");
  $("#mnav")?.classList.remove("open");$("#burger")?.setAttribute("aria-expanded","false");
  $("#fab")?.classList.remove("open");$("#fab-btn")?.setAttribute("aria-expanded","false");
}
function openBooking(){
  const m=$("#modal"),b=$("#bk");b.className="modal-box";$("#bk-when").textContent="Pick a day and time";$("#bk-h").textContent="Select a date & time";$("#slots").innerHTML='<span class="sd">Pick a day</span>';$$(".cal button").forEach(x=>x.classList.remove("sel"));
  m.classList.add("open");closeMenus();setTimeout(()=>$(".cal button")?.focus(),50);
}

function boot(){
  document.documentElement.classList.add("js");
  document.body.insertAdjacentHTML("afterbegin",header());
  document.body.insertAdjacentHTML("beforeend",footer()+chrome());

  document.addEventListener("click",e=>{
    const nr=e.target.closest("[data-nr]"); if(nr){e.preventDefault();toast(nr.dataset.nr);closeMenus();return;}
    if(e.target.closest("[data-book]")){e.preventDefault();openBooking();return;}
    if(e.target.closest("[data-close]")||e.target.id==="modal"){$("#modal").classList.remove("open");return;}
    const dd=e.target.closest("#dd-btn"); if(dd){const o=$("#dd").classList.toggle("open");dd.setAttribute("aria-expanded",String(o));return;}
    if(!e.target.closest("#dd")) {$("#dd").classList.remove("open");$("#dd-btn").setAttribute("aria-expanded","false");}
    const bg=e.target.closest("#burger"); if(bg){const o=$("#mnav").classList.toggle("open");bg.setAttribute("aria-expanded",String(o));bg.innerHTML=ic(o?"x":"menu");return;}
    const fb=e.target.closest("#fab-btn"); if(fb){const o=$("#fab").classList.toggle("open");fb.setAttribute("aria-expanded",String(o));return;}
    if(!e.target.closest("#fab")) $("#fab").classList.remove("open");
    const day=e.target.closest("[data-day]"); if(day){$$(".cal button").forEach(x=>x.classList.toggle("sel",x===day));const d=day.dataset.day;const dn=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][(+d+1)%7];$("#slots").innerHTML=`<span class="sd">${dn}, Dec ${d}</span>`+["10:00","10:30","11:00","14:00","14:30","15:30","16:00"].map(t=>`<button class="slot" data-slot="${dn}, Dec ${d} · ${t}">${t}</button>`).join("");return;}
    const sl=e.target.closest("[data-slot]"); if(sl){$("#bk").classList.add("bk-step2");$("#bk-when").textContent=sl.dataset.slot;$("#bk-h").textContent="Enter details";setTimeout(()=>$("#bk-n").focus(),30);return;}
    const a=e.target.closest('a[href^="#/"]'); if(a){closeMenus();}
  });
  $("#app").addEventListener("click",e=>{const a=e.target.closest('a[href="#agents"]');if(a){e.preventDefault();$("#agents")?.scrollIntoView({behavior:"smooth"});}});
  document.addEventListener("submit",e=>{if(e.target.id==="bk-form"){e.preventDefault();$("#bk").classList.add("bk-step3");$("#bk-done-t").textContent=$("#bk-when").textContent+" (your time zone)";}});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#modal").classList.remove("open");closeMenus();}});
  const hdr=$("#hdr");addEventListener("scroll",()=>hdr.classList.toggle("scrolled",scrollY>8),{passive:true});
  addEventListener("hashchange",render);
  render();
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot();
})();
