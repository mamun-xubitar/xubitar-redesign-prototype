const LOGO="__LOGO__";
const C=__CONTENT__;
const ASSET={xpreorder:"__ASSET:xpreorder-icon.png__",xocialai:"__ASSET:xocialai-icon.svg__"};
const appIcon=(id,cls="")=>`<img class="app-ico ${cls}" src="${ASSET[id]}" alt="" width="64" height="64">`;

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
  pause:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor"/>',
  vol:'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  mute:'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m23 9-6 6M17 9l6 6"/>',
  rocket:'<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  min:'<path d="M5 12h14"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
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


/* illustrated people (placeholder portraits until real team photos) */
const AV=[["#F3D7C6","#2B1D16","#E9EEF7","#2950FF","long"],["#C99A78","#1A1410","#EAF3EE","#008060","short"],["#E5B999","#3A2418","#FFF1E6","#C2410C","bun"],["#B98563","#14100D","#EEF0F3","#3A3F47","short2"],["#D9A884","#231A14","#F2EEFB","#7C3AED","curly"]];
function avatar(i,cls=""){const [sk,hr,bg,sh,st]=AV[i%AV.length];
  const hair={long:`<path d="M13 22c0-8 5-13 11-13s11 5 11 13v14c-2 2-4 3-5 3V22H18v17c-1 0-3-1-5-3z" fill="${hr}"/>`,short:`<path d="M14.5 21c0-7 4.5-11 9.5-11s9.5 4 9.5 11c-2-3-5-5-9.5-5s-7.5 2-9.5 5z" fill="${hr}"/>`,bun:`<circle cx="24" cy="8" r="4.5" fill="${hr}"/><path d="M14.5 22c0-7 4.5-11.5 9.5-11.5S33.5 15 33.5 22c-2-4-5.5-6-9.5-6s-7.5 2-9.5 6z" fill="${hr}"/>`,short2:`<path d="M15 20c0-6 4-10 9-10 6 0 9 4 9 9l-1 3c-1-3-4-6-8-6s-7 3-8 6z" fill="${hr}"/>`,curly:`<path d="M13.5 23c-2-9 4-14 10.5-14s12.5 5 10.5 14c-1-2-2-5-4-6-2 1-4 1-6.5 0-2.5 1-4.5 1-6.5 0-2 1-3 4-4 6z" fill="${hr}"/>`}[st];
  return `<svg class="avatar ${cls}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="${bg}"/>${st==="long"?hair:""}<path d="M8 48c1-9 8-13 16-13s15 4 16 13z" fill="${sh}"/><path d="M20 30h8v7c-1 2-7 2-8 0z" fill="${sk}" opacity=".9"/><ellipse cx="24" cy="23" rx="9" ry="10" fill="${sk}"/>${st==="long"?"":hair}<circle cx="20.5" cy="24" r="1" fill="#2A211C"/><circle cx="27.5" cy="24" r="1" fill="#2A211C"/><path d="M21.5 28.2c1.5 1.1 3.5 1.1 5 0" stroke="#7A4A3A" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>`;}
