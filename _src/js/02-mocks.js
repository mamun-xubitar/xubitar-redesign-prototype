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
    ${[["1 cap","$38.00",""],["2 caps","$64.60","Save 15%"],["3 caps","$91.20","Save 20%"]].map((t,i)=>`<div style="display:flex;align-items:center;gap:.6em;font-size:.6em;padding:.6em .7em;border-radius:.6em;border:${i==1?"1.5px solid #008060;background:#F3F9F6":"1px solid #DDE1DC"}"><span style="width:1em;height:1em;border-radius:50%;border:${i==1?".3em solid #008060":"1px solid #AAA"}"></span><b style="font-weight:600">${t[0]}</b>${t[2]?`<span style="color:#008060;font-weight:600;background:#E7F3EE;padding:.1em .5em;border-radius:99em">${t[2]}</span>`:""}<span style="margin-left:auto">${t[1]}</span></div>`).join("")}
    <div style="margin-top:auto;background:#0B0C0F;color:#fff;text-align:center;border-radius:.5em;padding:.6em;font-size:.62em;font-weight:500">Add 2 to cart</div>
  </div></div>`);

const mkStudio=()=>mk(`${appbar("Product Studio","#2950FF",'<span class="m-chip">48 in review</span><span class="m-btn b">Generate</span>')}
  <div style="padding:.9em 1em;display:grid;grid-template-columns:repeat(4,1fr);gap:.6em">
  ${[["#3B4A3F","#2A362E","Trail Cap","cap"],["#8A4B2F","#6E3A23","Merino Beanie","beanie"],["#1F2A44","#16203A","Field Cap","cap"],["#B8A27A","#9C875F","Sand Bucket","cap"]].map((p,i)=>`<div style="border-radius:.6em;box-shadow:0 0 0 1px #E6E8E5;overflow:hidden;font-size:.55em">
    <div style="aspect-ratio:1;background:${i%2?"#EFEAE2":"#E9EEF0"};display:grid;place-items:center;position:relative">${p[3]=="cap"?cap(p[0],p[1]):beanie(p[0],p[1])}<span style="position:absolute;top:.5em;left:.5em;background:#2950FF;color:#fff;border-radius:99em;padding:.15em .6em;font-weight:600">AI image</span></div>
    <div style="padding:.6em"><b style="font-weight:600">${p[2]}</b><div class="m-ln" style="margin-top:.5em;width:95%"></div><div class="m-ln" style="margin-top:.35em;width:70%"></div>
    <div style="display:flex;gap:.4em;margin-top:.7em"><span style="flex:1;text-align:center;background:#008060;color:#fff;border-radius:.4em;padding:.3em">Approve</span><span style="flex:1;text-align:center;box-shadow:0 0 0 1px #DDD;border-radius:.4em;padding:.3em">Edit</span></div></div></div>`).join("")}
  </div>`);

const mkOrderHub=()=>{
  const col=(t,n,cards)=>`<div class="kb-col"><h6>${t}<span>${n}</span></h6>${cards.map(c=>`<div class="kb-card"><b>#${c[0]}</b><span>${c[1]}</span><span class="st" style="--c:${c[3]}"><i></i>${c[2]}</span></div>`).join("")}</div>`;
  return mk(`${appbar("Order Hub","#0B0C0F",'<span class="m-chip">5 stores</span><span class="m-chip">All roles</span>')}
  <div style="padding:.2em 1em">${`<div class="kb">${col("To pick",12,[["1042","2× Trail Cap","Store A","#008060"],["1043","Beanie 3-pack","Store C","#2950FF"],["1047","Field Cap","Store B","#C2410C"]])}${col("Decorating",7,[["1038","Logo embroidery","Store B","#C2410C"],["1040","Team caps ×24","Store A","#008060"]])}${col("Packed",5,[["1031","Bucket hat","Store D","#7C3AED"],["1035","2× Beanie","Store C","#2950FF"]])}${col("Shipped",31,[["1029","Synced to Shopify","Store A","#008060"],["1027","Tracking sent","Store D","#7C3AED"]])}</div>`}</div>`);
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

/* XPreOrder on a storefront product page: preorder button, deposit choice, ship date */
const mkXPreStore=()=>mk(`<div style="display:flex;align-items:center;gap:1em;padding:.6em 1em;border-bottom:1px solid #EEF0EE;font-size:.7em"><b style="font-weight:700;letter-spacing:.08em">HARBOR &amp; PINE</b><span style="margin-left:auto;display:flex;gap:1em;color:#777"><span>Shop</span><span>Journal</span><span>Cart (0)</span></span></div>
  <div style="display:grid;grid-template-columns:1.05fr 1fr;gap:1.4em;padding:1em 1.2em">
   <div style="background:#EFEAE2;border-radius:.7em;display:grid;place-items:center;aspect-ratio:1;max-height:15em">${cap("#3B4A3F","#2A362E")}</div>
   <div style="display:flex;flex-direction:column;gap:.55em;font-size:.72em">
    <span style="align-self:flex-start;background:#E3F1EB;color:#008060;border-radius:99em;padding:.2em .8em;font-weight:600;font-size:.85em">Preorder · ships Oct 14</span>
    <b style="font-size:1.5em;font-weight:600;letter-spacing:-.02em">Waxed Trail Cap</b><span style="color:#555">$48.00</span>
    <div class="m-ln" style="width:95%"></div><div class="m-ln" style="width:80%"></div>
    <div style="display:flex;gap:.4em;margin-top:.3em">${["Pay in full","30% deposit now"].map((t,i)=>`<span style="flex:1;text-align:center;border-radius:.5em;padding:.5em .3em;font-weight:600;${i?"box-shadow:0 0 0 2px #008060;background:#F1F8F4;color:#006E52":"box-shadow:0 0 0 1px #DDD"}">${t}</span>`).join("")}</div>
    <div style="display:flex;gap:.4em">${[["12","days"],["06","hrs"],["41","min"]].map(c=>`<span style="flex:1;text-align:center;background:#F6F7F5;border-radius:.5em;padding:.4em 0"><b style="font-size:1.25em">${c[0]}</b><br><small style="color:#777">${c[1]}</small></span>`).join("")}</div>
    <span style="text-align:center;background:#008060;color:#fff;border-radius:.6em;padding:.75em;font-weight:600;margin-top:.2em">Preorder now · pay $14.40 today</span>
    <span style="color:#777;font-size:.85em;text-align:center">Balance of $33.60 is charged before shipping</span>
   </div></div>`);

/* XocialAI post editor: AI draft, generated image, networks, approval */
const mkXocialPost=()=>mk(`${appbar("XocialAI","#2950FF",'<span class="m-chip">Draft</span><span class="m-btn b">Approve &amp; schedule</span>')}
  <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:1.2em;padding:1em 1.2em;font-size:.72em">
   <div style="display:flex;flex-direction:column;gap:.7em">
    <span style="font-weight:600;color:#777;font-size:.9em">Post copy</span>
    <div style="border-radius:.6em;box-shadow:0 0 0 1px #E6E8E5;padding:.9em;line-height:1.5">Our new waxed trail cap is here. Built for wet mornings and long walks, in three colours.<br><br><span style="color:#2950FF">#outdoors #newarrival</span></div>
    <div style="display:flex;gap:.4em;flex-wrap:wrap">${[["LinkedIn","#0A66C2",1],["Instagram","#C13584",1],["Facebook","#1877F2",0],["X","#111",1]].map(n=>`<span style="display:flex;align-items:center;gap:.4em;border-radius:99em;padding:.3em .8em;box-shadow:0 0 0 1px ${n[2]?"#2950FF":"#DDD"};${n[2]?"background:#F6F8FF;font-weight:600":"color:#888"}"><i style="width:.8em;height:.8em;border-radius:.2em;background:${n[1]}"></i>${n[0]}</span>`).join("")}</div>
    <div style="display:flex;gap:.5em;margin-top:auto"><span style="background:#2950FF;color:#fff;border-radius:.5em;padding:.5em 1em;font-weight:600">Approve</span><span style="box-shadow:0 0 0 1px #DDD;border-radius:.5em;padding:.5em 1em">Edit</span><span style="box-shadow:0 0 0 1px #DDD;border-radius:.5em;padding:.5em 1em">Regenerate</span></div>
   </div>
   <div style="display:flex;flex-direction:column;gap:.7em">
    <span style="font-weight:600;color:#777;font-size:.9em">Image <span style="background:#EBEFFF;color:#2950FF;border-radius:99em;padding:.1em .6em;font-weight:600;margin-left:.4em">AI image</span></span>
    <div style="background:#EEF1FF;border-radius:.7em;display:grid;place-items:center;aspect-ratio:1">${cap("#3B4A3F","#2A362E")}</div>
    <span style="color:#777">Scheduled for <b style="color:#111">Tue 9:00</b> · needs approval</span>
   </div></div>`);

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
     <div style="display:flex;gap:.4em">${["#1F2A44","#0B0C0F","#FFFFFF","#B91C1C","#008060"].map((c,i)=>`<i style="width:1.7em;height:1.7em;border-radius:50%;background:${c};box-shadow:0 0 0 1px #CCC${i==0?",0 0 0 3px #fff,0 0 0 4.5px #0B0C0F":""}"></i>`).join("")}</div>
     <span style="margin-top:auto;background:#008060;color:#fff;text-align:center;border-radius:.45em;padding:.55em;font-weight:500">Next: sizes</span>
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


/* ---------------------------------------------------------------- service page mock-ups (round 2) */
const CAPS=[["Olive","#3B4A3F","#2A362E"],["Navy","#1F2A44","#16203A"],["Sand","#B8A27A","#9C875F"],["Rust","#9A4A2B","#7A3820"]];
const mkStorefront=()=>mk(`<div style="display:flex;align-items:center;justify-content:space-between;padding:.8em 1.3em;font-size:.62em;border-bottom:1px solid #EEF0EE"><b style="letter-spacing:.2em">HARBOR &amp; PINE</b><span style="display:flex;gap:1.4em;color:#555"><span>Shop</span><span>Headwear</span><span>Journal</span><span>About</span></span><span style="display:flex;gap:.8em">${ic("search").replace("<svg","<svg width=\"12\"")}${ic("bag").replace("<svg","<svg width=\"12\"")}</span></div>
  <div style="display:grid;grid-template-columns:1.1fr 1fr;height:13em;background:#EEE9E0"><div style="padding:1.6em 1.5em;display:flex;flex-direction:column;justify-content:center;gap:.5em"><small style="font-size:.5em;letter-spacing:.14em;color:#7A6E5E">NEW SEASON</small><div style="font-size:1.35em;font-weight:600;letter-spacing:-.03em;line-height:1.05">Made for the trail.<br>Built to last.</div><span style="align-self:flex-start;margin-top:.4em;background:#0B0C0F;color:#fff;font-size:.55em;padding:.55em 1em;border-radius:99em">Shop headwear</span></div><div style="display:grid;place-items:center">${cap("#3B4A3F","#2A362E")}</div></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:.6em;padding:.9em 1.3em">${CAPS.map(c=>`<div style="font-size:.5em"><div style="aspect-ratio:1;background:#F3F1EC;border-radius:.6em;display:grid;place-items:center">${cap(c[1],c[2])}</div><b style="display:block;margin-top:.5em;font-weight:600">${c[0]} Cap</b><span style="color:#777">$38.00</span></div>`).join("")}</div>`);

const mkThemeEditor=()=>mk(`<div style="display:grid;grid-template-columns:11em 1fr;height:100%">
  <div style="background:#F6F6F4;border-right:1px solid #E6E7E4;padding:.8em .7em;font-size:.6em;display:flex;flex-direction:column;gap:.35em"><b style="font-size:1.1em;margin-bottom:.4em">Home page</b>${["Header","Image banner","Featured collection","Bundle offer","Image with text","Reviews","Footer"].map((t,i)=>`<span style="display:flex;align-items:center;gap:.5em;padding:.45em .6em;border-radius:.5em;${i==3?"background:#fff;box-shadow:0 0 0 1.5px #008060;font-weight:600":""}"><i style="width:.9em;height:.9em;border-radius:.2em;background:${i==3?"#008060":"#CFD2CD"}"></i>${t}</span>`).join("")}<span style="margin-top:.4em;color:#008060;font-weight:600">+ Add section</span></div>
  <div style="background:#E9EAE7;padding:1em;display:grid;place-items:center"><div style="width:100%;background:#fff;border-radius:.5em;box-shadow:0 .4em 1em -.4em rgba(0,0,0,.2);overflow:hidden"><div style="height:6.5em;background:#EEE9E0;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:0 1.2em"><div style="font-size:.85em;font-weight:600;letter-spacing:-.02em">Made for the trail.</div><div style="display:grid;place-items:center">${cap("#1F2A44","#16203A").replace("<svg","<svg style=\"width:70%\"")}</div></div><div style="margin:.7em;padding:.7em;border:1.5px dashed #008060;border-radius:.5em;font-size:.55em;display:flex;gap:.6em;align-items:center"><b>Bundle &amp; save</b><span style="color:#008060;font-weight:600">Buy 2, save 15%</span><span style="margin-left:auto;background:#0B0C0F;color:#fff;padding:.3em .7em;border-radius:.4em">Add</span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.5em;padding:0 .7em .8em">${[0,1,2].map(()=>`<div style="aspect-ratio:4/3;background:#F3F1EC;border-radius:.4em"></div>`).join("")}</div></div></div></div>`);

const mkMigration=()=>mk(`${appbar("Store migration","#008060",'<span class="m-chip">WooCommerce → Shopify</span>')}
  <div style="padding:1.3em 1.4em;display:flex;flex-direction:column;gap:1em">${[["Products & variants","2,418",100],["Customers","11,962",100],["Orders (since 2019)","38,205",86],["Reviews","4,310",64],["301 redirects","3,127",40]].map(r=>`<div style="display:grid;grid-template-columns:10em 4.5em 1fr 4.5em;gap:.9em;align-items:center;font-size:.72em"><b style="font-weight:600">${r[0]}</b><span style="color:#777">${r[1]}</span><div class="m-pb" style="height:.55em"><i style="width:${r[2]}%"></i></div><span style="font-weight:600;color:${r[2]==100?"#008060":"#555"}">${r[2]==100?"✓ Done":r[2]+"%"}</span></div>`).join("")}
  <div class="m-card" style="display:flex;gap:1em;font-size:.66em;align-items:center;margin-top:.6em"><span>Test run 3 of 3</span><span style="color:#777">0 errors · 12 warnings reviewed</span><i class="bdg" style="margin-left:auto">Ready for switch-over</i></div></div>`);

const mkUptime=()=>mk(adm("Store health",`
  <div class="m-t">Store health <span class="m-chip">Growth plan · Dec</span></div>
  <div class="m-kpis" style="margin-top:.7em">${kpi("Uptime · 30 days","99.98%")}${kpi("Hours used","7.5 / 12")}${kpi("Open tickets","2")}</div>
  <div class="m-card"><div style="font-size:.6em;color:#6B7077;margin-bottom:.4em">Last 30 days</div><div style="display:flex;gap:.18em">${Array.from({length:30},(_,i)=>`<i style="flex:1;height:1.6em;border-radius:.15em;background:${i==17?"#E0A93A":"#3BB27F"}"></i>`).join("")}</div></div>
  <div class="m-card">${tbl("2.2fr 1fr 1fr",["Task","Type","Status"],[["<b>Fix cart drawer on iOS</b>","Bug",'<i class="bdg">Done</i>'],["<b>API 2026-10 upgrade</b>","Upgrade",'<i class="bdg">Done</i>'],["<b>New FAQ section</b>","Feature",'<i class="bdg a">In review</i>']])}</div>`,"HP"));

const mkFlow=()=>{const n=(x,y,c,t,s,l)=>`<div class="fl-node" style="left:${x}em;top:${y}em"><i style="background:${c}">${l}</i><span><b>${t}</b><small>${s}</small></span></div>`;
  return mk(`${appbar("n8n · New lead → CRM","#EA4B71",'<span class="m-chip">Active</span><span class="m-chip">12 runs today</span>')}
  <div style="position:relative;height:calc(100% - 2.6em);background:#F7F7F8;background-image:radial-gradient(#DCDDE1 .08em,transparent .1em);background-size:1.2em 1.2em">
   <svg viewBox="0 0 450 230" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M95 70 C130 70 120 70 155 70 M255 70 C290 70 280 70 315 70 M255 70 C285 70 280 160 315 160" stroke="#B7BAC2" stroke-width="1.6" fill="none"/></svg>
   ${n(1.2,3.8,"#EA4B71","Webhook","Form submitted","⚡")}${n(15.5,3.8,"#2950FF","AI: score lead","OpenAI","AI")}${n(31.5,3.8,"#FF7A59","HubSpot","Create deal","H")}${n(31.5,12.8,"#4A154B","Slack","Notify sales","#")}
   <div style="position:absolute;left:1.2em;bottom:1em;right:1.2em;display:flex;gap:.6em;font-size:.55em">${["Lead #482 · scored 86 · deal created","Lead #481 · scored 41 · nurture list","Lead #480 · scored 92 · deal created"].map(t=>`<span style="flex:1;background:#fff;border-radius:.5em;padding:.5em .7em;box-shadow:0 0 0 1px #E3E4E8">✓ ${t}</span>`).join("")}</div>
  </div>`);};

const mkRag=()=>mk(`<div style="display:grid;grid-template-columns:1.35fr 1fr;height:100%">
  <div style="display:flex;flex-direction:column;font-size:.62em">${appbar("Help assistant","#2950FF",'<span class="m-chip">Sources on</span>').replace('font-size:.8em','font-size:1.25em')}
   <div style="flex:1;padding:1em;display:flex;flex-direction:column;gap:.6em;background:#F6F8FF">
    <span class="msg u" style="padding:.5em .7em">Can I return a sale item?</span>
    <span class="msg a" style="padding:.6em .8em;max-width:92%">Yes, within 14 days if it’s unworn. Final-sale items marked in red can’t be returned. <span style="display:inline-flex;gap:.3em;margin-top:.4em"><b style="background:#EBEFFF;color:#2950FF;border-radius:.3em;padding:0 .4em">1</b><b style="background:#EBEFFF;color:#2950FF;border-radius:.3em;padding:0 .4em">2</b></span></span>
    <span class="msg u" style="padding:.5em .7em">And who pays return shipping?</span>
    <span class="msg a" style="padding:.6em .8em">Returns are free in the US. Other countries pay $8. <b style="background:#EBEFFF;color:#2950FF;border-radius:.3em;padding:0 .4em">3</b></span></div></div>
  <div style="border-left:1px solid #E5E8FF;padding:.9em;font-size:.55em;display:flex;flex-direction:column;gap:.55em;background:#fff"><b style="font-size:1.1em">Sources</b>${[["1","Returns policy","§2 Sale items"],["2","Final sale FAQ","Updated Nov 2026"],["3","Shipping rates","Returns table"]].map(s=>`<div style="border:1px solid #E5E8FF;border-radius:.5em;padding:.6em;display:flex;gap:.6em"><b style="width:1.6em;height:1.6em;border-radius:.4em;background:#2950FF;color:#fff;display:grid;place-items:center;flex:none">${s[0]}</b><span><b style="display:block">${s[1]}</b><span style="color:#777">${s[2]}</span></span></div>`).join("")}</div></div>`);

const mkSpeed=()=>{const g=(v,l,c,d=v)=>`<div style="text-align:center;font-size:.6em"><div style="width:4.6em;height:4.6em;margin:0 auto;border-radius:50%;background:conic-gradient(${c} ${v}%,#EEF0EE 0);display:grid;place-items:center"><b style="width:3.7em;height:3.7em;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:1.2em;color:${c}">${d}</b></div><span style="display:block;margin-top:.5em;color:#555">${l}</span></div>`;
  return mk(`${appbar("Speed report · Mobile","#0B0C0F",'<span class="m-chip">Real-user data · 28 days</span>')}
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:1em;padding:1em 1.2em">
   <div class="m-card" style="margin:0"><div style="font-size:.6em;font-weight:600;margin-bottom:.7em;color:#B91C1C">Before</div><div style="display:flex;justify-content:space-around">${g(38,"Performance","#C2410C")}${g(22,"LCP","#B91C1C","4.8s")}</div></div>
   <div class="m-card" style="margin:0"><div style="font-size:.6em;font-weight:600;margin-bottom:.7em;color:#008060">After</div><div style="display:flex;justify-content:space-around">${g(91,"Performance","#008060")}${g(88,"LCP","#008060","1.8s")}</div></div>
  </div>
  <div style="padding:0 1.2em">${tbl("2fr 1fr 1fr",["Fix","Saved","Status"],[["<b>Removed 6 unused apps</b>","1.1 s",'<i class="bdg">Done</i>'],["<b>Hero image to AVIF, preloaded</b>","0.9 s",'<i class="bdg">Done</i>'],["<b>Fonts: 7 files → 2</b>","0.4 s",'<i class="bdg">Done</i>']])}</div>`);};

const mkDash=()=>mk(adm("Reports",`
  <div class="m-t">Weekly overview <span class="m-chip">Dec 1 – Dec 7</span></div>
  <div class="m-kpis" style="margin-top:.7em;grid-template-columns:repeat(4,1fr)">${kpi("Revenue","$48.2k","+12%")}${kpi("Orders","1,284","+8%")}${kpi("Conv. rate","2.9%","+0.3")}${kpi("ROAS","4.1")}</div>
  <div style="display:grid;grid-template-columns:1.6fr 1fr;gap:.6em"><div class="m-card"><div style="font-size:.6em;color:#6B7077">Revenue by day</div><svg viewBox="0 0 200 60" style="width:100%;height:4.6em;margin-top:.3em"><path d="M0 50 L28 42 L57 46 L85 30 L114 34 L142 18 L171 22 L200 10 L200 60 L0 60Z" fill="#E3F1EC"/><path d="M0 50 L28 42 L57 46 L85 30 L114 34 L142 18 L171 22 L200 10" stroke="#008060" stroke-width="2" fill="none"/></svg></div>
  <div class="m-card"><div style="font-size:.6em;color:#6B7077;margin-bottom:.4em">By channel</div>${[["Organic",44,"#008060"],["Paid social",31,"#2950FF"],["Email",17,"#E0A93A"],["Other",8,"#9CA39B"]].map(c=>`<div style="display:flex;align-items:center;gap:.5em;font-size:.55em;margin-top:.35em"><i style="width:.7em;height:.7em;border-radius:.2em;background:${c[2]}"></i>${c[0]}<b style="margin-left:auto">${c[1]}%</b></div>`).join("")}</div></div>`,"HP"));
