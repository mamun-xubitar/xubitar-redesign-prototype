/* ================================================================ ROUTER + BEHAVIOUR */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const FINE=matchMedia("(hover:hover) and (pointer:fine)").matches;
const REDUCE=matchMedia("(prefers-reduced-motion: reduce)").matches;
let io, rafs=[];

function resolve(path){
  const T=t=>t+" · Xubitar";
  const fixed={
    "/":["home",pageHome,"Xubitar · Shopify apps and AI agents, built for your store"],
    "/services":["services",pageServices,T("Services")],
    "/services/shopify-app-development":["services",pageShopify,T("Shopify App Development")],
    "/services/ai-agents-automation":["services",pageAI,T("AI Agents & Automation")],
    "/case-studies":["cases",pageCases,T("Case studies")],
    "/agencies":["agencies",pageAgencies,T("For agencies")],
    "/products":["products",pageProducts,T("Our Products")],
    "/about":["about",pageAbout,T("About")],
    "/blog":["blog",pageBlog,T("Blog")],
    "/careers":["careers",pageCareers,T("Careers")],
    "/contact":["contact",pageContact,T("Contact")],
    "/privacy":["legal",()=>pageLegal("privacy"),T("Privacy policy")],
    "/terms":["legal",()=>pageLegal("terms"),T("Terms of use")],
    "/cookies":["legal",()=>pageLegal("cookies"),T("Cookie settings")],
  };
  if(fixed[path]) return fixed[path];
  if(path==="/work") return {redirect:"#/case-studies"};
  let m;
  if((m=path.match(/^\/services\/([\w-]+)$/))){const s=S(m[1]);if(s&&!s.pillar)return["services",()=>pageService(s),T(s.name)];}
  if((m=path.match(/^\/case-studies\/([\w-]+)$/))){const c=CASES.find(c=>c.slug===m[1]);if(c)return["cases",()=>pageCase(c),T(c.short+" case study")];}
  if((m=path.match(/^\/products\/([\w-]+)$/))){const pr=C.products.find(x=>x.id===m[1]);if(pr)return["products",()=>pageProduct(pr),T(pr.name)];}
  if((m=path.match(/^\/work\/([\w-]+)$/))){const cs=caseOf(m[1]);return{redirect:cs?`#/case-studies/${cs.slug}`:"#/case-studies"};}
  if((m=path.match(/^\/blog\/([\w-]+)$/))){const p=C.posts.find(p=>p.slug===m[1]);if(p)return["blog",()=>pagePost(p),T(p.title)];}
  if((m=path.match(/^\/careers\/([\w-]+)$/))){const j=C.jobs.find(j=>j.slug===m[1]);if(j)return["careers",()=>pageJob(j),T(j.title)];}
  return ["",page404,T("Page not found")];
}

function render(){
  const raw=location.hash.replace(/^#/,"")||"/";
  const [path,anchor]=raw.split("#");
  const r=resolve(path.split("?")[0]||"/");
  if(r.redirect){location.replace(r.redirect);return;}
  const [key,fn,title]=r;
  rafs.forEach(cancelAnimationFrame);rafs=[];
  $("#app").innerHTML=fn();
  document.title=title;
  $$("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===key));
  closeMenus();
  initReveal(); initAITabs(); initTrack(); initFilters(); initCarousel(); initQuotes(); initHero(); initContact(); initCombo(); initCount(); fitMocks($("#app")); syncCookieBoxes();
  if(anchor&&$("#"+anchor)) setTimeout(()=>$("#"+anchor).scrollIntoView({behavior:"smooth"}),60); else window.scrollTo(0,0);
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
  const restart=()=>{clearInterval(aiTimer); if(REDUCE) return; aiTimer=setInterval(()=>{const i=tabs.findIndex(t=>t.getAttribute("aria-selected")==="true");show(i);},9000);};
  restart();
}
function initTrack(){
  $$("[data-track]").forEach(b=>b.addEventListener("click",()=>{const i=b.dataset.track;$$("[data-track]").forEach(x=>x.setAttribute("aria-selected",String(x===b)));$$("[data-trackp]").forEach(p=>p.classList.toggle("on",p.dataset.trackp===i));}));
}
function initFilters(){
  $$("[data-f]").forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.f;$$("[data-f]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$$("#wg .tile").forEach(t=>t.classList.toggle("hide",f!=="all"&&!t.dataset.cat.split(" ").includes(f)));}));
  $$("[data-pf]").forEach(b=>b.addEventListener("click",()=>{const f=b.dataset.pf;$$("[data-pf]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));$$("#pg .post").forEach(t=>t.classList.toggle("hide",f!=="All"&&t.dataset.cat!==f));}));
}

/* case study client feedback: more than one quote slides on its own every few seconds (one quote is just shown) */
let qcTimer;
function initQuotes(){
  clearInterval(qcTimer);
  const box=$("[data-qc]"); if(!box) return;
  const track=$(".qc-track",box), slides=$$(".qc-slide",box), dots=$$("[data-qi]",box); let i=0, hold=false;
  const go=n=>{i=(n+slides.length)%slides.length;track.style.transform=`translateX(${-i*100}%)`;slides.forEach((s,j)=>s.setAttribute("aria-hidden",String(j!==i)));dots.forEach((d,j)=>d.setAttribute("aria-selected",String(j===i)));};
  dots.forEach(d=>d.addEventListener("click",()=>go(+d.dataset.qi)));
  box.addEventListener("mouseenter",()=>hold=true); box.addEventListener("mouseleave",()=>hold=false);
  box.addEventListener("focusin",()=>hold=true); box.addEventListener("focusout",()=>hold=false);
  if(!REDUCE) qcTimer=setInterval(()=>{if(!hold&&!document.hidden)go(i+1);},6500);
}

/* reviews: slow continuous scroll, pauses on hover/focus, drag or arrows to browse */
function initCarousel(){
  const vp=$("#rv-vp"), tr=$("#rv-track"); if(!vp) return;
  const orig=[...tr.children];
  orig.forEach(n=>{const c=n.cloneNode(true);c.setAttribute("aria-hidden","true");c.setAttribute("tabindex","-1");c.removeAttribute("data-video");c.dataset.clone=n.dataset.video||"";tr.appendChild(c);});
  let x=0, last=performance.now(), hover=false, drag=null, anim=null, moved=false;
  const SPEED=26; /* px per second: slow and readable */
  /* scrollWidth forces a layout, so measure about once a second instead of every frame */
  let W=0, measured=-1e9;
  const span=t=>{if(t-measured>1000||!W){W=tr.scrollWidth/2;measured=t;}return W;};
  const step=()=>{const c=orig[0];return c.getBoundingClientRect().width+20;};
  const wrap=t=>{const w=span(t);if(x<=-w)x+=w;if(x>0)x-=w;};
  const slot=rafs.length; rafs.push(0);
  const tick=t=>{const dt=Math.min(64,t-last)/1000;last=t;
    if(anim){const k=Math.min(1,(t-anim.t0)/anim.d),e=1-Math.pow(1-k,3);x=anim.from+(anim.to-anim.from)*e;if(k>=1)anim=null;}
    else if(!hover&&!drag&&!REDUCE&&!document.hidden) x-=SPEED*dt;
    wrap(t); tr.style.transform=`translate3d(${x}px,0,0)`; rafs[slot]=requestAnimationFrame(tick);};
  rafs[slot]=requestAnimationFrame(tick);
  vp.addEventListener("mouseenter",()=>hover=true); vp.addEventListener("mouseleave",()=>hover=false);
  vp.addEventListener("focusin",()=>hover=true); vp.addEventListener("focusout",()=>hover=false);
  vp.addEventListener("pointerdown",e=>{if(e.button!==0)return;drag={sx:e.clientX,x0:x,id:e.pointerId};moved=false;anim=null;});
  vp.addEventListener("pointermove",e=>{if(!drag)return;const dx=e.clientX-drag.sx;if(Math.abs(dx)>6&&!moved){moved=true;vp.setPointerCapture(drag.id);vp.classList.add("dragging");}if(moved)x=drag.x0+dx;});
  const end=()=>{if(!drag)return;drag=null;vp.classList.remove("dragging");};
  vp.addEventListener("pointerup",end); vp.addEventListener("pointercancel",end);
  vp.addEventListener("click",e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false;return;}const c=e.target.closest("[data-clone]");if(c&&c.dataset.clone)openVideo(c.dataset.clone);},true);
  $$("[data-rv]").forEach(b=>b.addEventListener("click",()=>{anim={from:x,to:x-Number(b.dataset.rv)*step(),t0:performance.now(),d:520};}));
}

/* hero: play cursor + click anywhere (except interactive elements) opens the video */
const INTERACTIVE="a,button,input,select,textarea,label,[data-cap]";
function initHero(){
  const h=$("[data-hero]"); if(!h) return;
  h.addEventListener("click",e=>{if(e.target.closest(INTERACTIVE))return;openVideo(h.dataset.hero||"showreel");});
  if(!FINE) return;
  h.classList.add("has-cur");
  const cur=document.createElement("div");cur.className="play-cur";cur.innerHTML=`<span class="pc-b">${ic("play")}</span>`;cur.setAttribute("aria-hidden","true");h.appendChild(cur);
  /* the cursor is position:fixed, so it works in viewport coordinates: no layout reads while moving, and
     it stays under the real pointer when the page scrolls (scrolling fires no mousemove) */
  let x=0,y=0,tx=0,ty=0,raf=0,last=0,inside=false;
  const slot=rafs.length; rafs.push(0);
  const draw=()=>{cur.style.transform=`translate3d(${x}px,${y}px,0)`;};
  const frame=t=>{
    const dt=Math.min(.05,(t-last)/1000);last=t;
    const k=REDUCE?1:1-Math.exp(-dt*30);
    x+=(tx-x)*k;y+=(ty-y)*k;
    if(Math.abs(tx-x)<.1&&Math.abs(ty-y)<.1){x=tx;y=ty;raf=0;}else raf=rafs[slot]=requestAnimationFrame(frame);
    draw();};
  const go=()=>{if(!raf){last=performance.now();raf=rafs[slot]=requestAnimationFrame(frame);}};
  h.addEventListener("mouseenter",e=>{inside=true;x=tx=e.clientX;y=ty=e.clientY;draw();});
  h.addEventListener("mousemove",e=>{inside=true;tx=e.clientX;ty=e.clientY;cur.classList.toggle("on",!e.target.closest(INTERACTIVE));go();});
  h.addEventListener("mouseleave",()=>{inside=false;cur.classList.remove("on");});
  if(heroScroll) removeEventListener("scroll",heroScroll);
  heroScroll=()=>{if(!inside)return;
    const el=document.elementFromPoint(tx,ty),over=!!el&&h.contains(el);
    if(!over)inside=false;
    cur.classList.toggle("on",over&&!el.closest(INTERACTIVE));};
  addEventListener("scroll",heroScroll,{passive:true});
}
let heroScroll;

/* whole numbers count up once, when they first come into view */
let countIO;
function initCount(){
  if(countIO) countIO.disconnect();
  const els=$$("[data-count]"); if(!els.length||REDUCE||!("IntersectionObserver" in window)) return;
  countIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;countIO.unobserve(e.target);
    const el=e.target,to=+el.dataset.count,sx=el.dataset.suffix||"",t0=performance.now(),d=1400;
    const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/d)),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v+(k===1?sx:"");if(k<1)requestAnimationFrame(step);};
    requestAnimationFrame(step);}),{threshold:.6});
  els.forEach(e=>countIO.observe(e));
}

/* select-like trigger; the panel below holds a search box and the list. Type to filter, arrows + Enter or click to choose */
function initCombo(){
  $$("[data-combo]").forEach(box=>{
    const btn=$(".combo-btn",box), val=$(".combo-v",btn), hid=$("input[type=hidden]",box), q=$(".combo-q input",box), list=$("ul",box), opts=$$("li",list);
    let active=-1;
    const shown=()=>opts.filter(o=>!o.hidden);
    const mark=i=>{const s=shown();active=s.length?(i+s.length)%s.length:-1;opts.forEach(o=>o.classList.remove("active"));const o=s[active];if(o){o.classList.add("active");o.scrollIntoView({block:"nearest"});q.setAttribute("aria-activedescendant",o.id);}else q.removeAttribute("aria-activedescendant");};
    const filter=k=>{k=k.trim().toLowerCase();let n=0;opts.forEach(o=>{o.hidden=!!k&&!o.textContent.toLowerCase().includes(k);if(!o.hidden)n++;});
      if(!n) opts[opts.length-1].hidden=false; /* nothing matches: offer "Others" */};
    const isOpen=()=>box.classList.contains("open");
    const open=()=>{if(isOpen())return;box.classList.add("open");btn.setAttribute("aria-expanded","true");q.value="";filter("");mark(opts.findIndex(o=>o.getAttribute("aria-selected")==="true"));setTimeout(()=>q.focus(),0);};
    const close=(focus)=>{if(!isOpen())return;box.classList.remove("open");btn.setAttribute("aria-expanded","false");q.removeAttribute("aria-activedescendant");if(focus)btn.focus();};
    const pick=o=>{val.textContent=hid.value=o.textContent;opts.forEach(x=>x.setAttribute("aria-selected",String(x===o)));close(true);};
    btn.addEventListener("click",()=>isOpen()?close(true):open());
    btn.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();open();}});
    q.addEventListener("input",()=>{filter(q.value);mark(0);});
    q.addEventListener("keydown",e=>{
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();mark(active+(e.key==="ArrowDown"?1:-1));}
      else if(e.key==="Enter"){e.preventDefault();const o=shown()[Math.max(0,active)];if(o)pick(o);}
      else if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close(true);}
      else if(e.key==="Tab") close();
    });
    list.addEventListener("pointerdown",e=>e.preventDefault()); /* keep focus in the search box while choosing or scrolling */
    list.addEventListener("click",e=>{const o=e.target.closest("li");if(o)pick(o);});
    document.addEventListener("pointerdown",e=>{if(isOpen()&&!box.contains(e.target))close();});
  });
}

function initContact(){
  const f=$("#cf"); if(!f) return;
  f.addEventListener("submit",e=>{e.preventDefault();if(!$$("[required]",f).every(i=>i.reportValidity()))return;$("#cform").classList.add("done");$("#cform").scrollIntoView({behavior:"smooth",block:"center"});});
}

/* ---------------------------------------------------------------- video modal (stand-in player, or YouTube when an id is set) */
let vp=null;
function openVideo(key){
  const v=C.videos[key]||C.videos.showreel, st=$("#vm-stage");
  $("#vm-t").textContent=v.title; $("#vm-s").textContent=v.sub;
  closeMenus(); $("#vmodal").classList.add("open");
  if(v.yt){st.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;fitVideo();return;}
  /* client video reviews: the person speaking with subtitles, and the work they talk about */
  const RVMK={bundles:mkBundlesAdmin,store:mkStorefront,studio:mkStudio};
  const talk=q=>`<div class="sc sc-talk"><div class="st-cam">${avatar(v.av||0)}<span class="st-rec"><i></i>${v.sub}</span></div><p class="st-sub">“${q}”</p></div>`;
  const scenes=v.q?[
    `<div class="sc sc-title sc-rv"><span class="st-av">${avatar(v.av||0)}</span>${stars}<h3>Client video review</h3><p>${v.sub}</p></div>`,
    talk(v.q[0]),
    `<div class="sc"><div class="sc-dev">${device(RVMK[v.mk]||mkStorefront)}</div><span class="sc-cap">What we built for them</span></div>`,
    talk(v.q[1]),
    `<div class="sc sc-title"><img src="${LOGO}" alt=""><h3>Tell us what your store needs.</h3><p>Book a free call at xubitar.com</p></div>`]:[
    `<div class="sc sc-title"><img src="${LOGO}" alt=""><h3>${v.title}</h3><p>${v.sub}</p></div>`,
    `<div class="sc"><div class="sc-dev">${device(mkStorefront)}</div><span class="sc-cap">Shopify stores and apps</span></div>`,
    `<div class="sc sc-ai"><div class="sc-chat">${AI_PANELS[1].html()}</div><span class="sc-cap">AI that helps shoppers buy</span></div>`,
    `<div class="sc"><div class="sc-dev">${device(mkBundlesAdmin)}</div><span class="sc-cap">Built, tested and supported by our team</span></div>`,
    `<div class="sc sc-title"><h3>Tell us what your store needs.</h3><p>Book a free call at xubitar.com</p></div>`];
  st.innerHTML=`<div class="vp" id="vp"><div class="vp-screen"><div class="vp-canvas">${scenes.map((s,i)=>`<div class="vp-scene${i?"":" on"}">${s}</div>`).join("")}</div><span class="vp-ph">Placeholder video</span><button class="vp-big" data-vp="toggle" aria-label="Play">${ic("play")}</button></div>
    <div class="vp-bar"><button data-vp="toggle" aria-label="Pause">${ic("pause")}</button><span class="vp-time">0:00 / ${fmt(v.dur)}</span><div class="vp-prog" data-vp="seek"><i></i></div><button data-vp="mute" aria-label="Mute">${ic("vol")}</button></div></div>`;
  vp={t:0,dur:v.dur,playing:true,last:performance.now(),n:scenes.length};
  const loop=t=>{if(!vp)return;const dt=(t-vp.last)/1000;vp.last=t;if(vp.playing){vp.t=Math.min(vp.dur,vp.t+dt);if(vp.t>=vp.dur)setPlay(false);}
    const k=vp.t/vp.dur,si=Math.min(vp.n-1,Math.floor(k*vp.n));$$(".vp-scene").forEach((s,i)=>s.classList.toggle("on",i===si));
    $(".vp-prog i").style.width=k*100+"%";$(".vp-time").textContent=`${fmt(vp.t)} / ${fmt(vp.dur)}`;vp.raf=requestAnimationFrame(loop);};
  vp.raf=requestAnimationFrame(loop);fitVideo();fitMocks(st);
  setTimeout(()=>$("[data-vclose]").focus(),50);
}
/* keep the whole player (title bar + 16:9 picture + controls) inside the viewport on any screen */
function fitVideo(){
  const m=$("#vmodal"); if(!m.classList.contains("open")) return;
  const b=$(".vm-box",m), cs=getComputedStyle(m);
  const padY=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom), padX=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
  const vh=window.visualViewport?visualViewport.height:innerHeight;
  for(let n=0;n<2;n++){ /* twice: the title bar can wrap at narrow widths */
    const bar=$(".vp-bar",m), chrome=$(".vm-head",m).offsetHeight+(bar?bar.offsetHeight:0);
    b.style.width=Math.max(220,Math.min(1040,innerWidth-padX,(vh-padY-chrome)*16/9))+"px";
  }
  const s=$(".vp-screen",m); if(s) s.style.setProperty("--vk",s.clientWidth/960);
}
const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
function setPlay(p){if(!vp)return;if(p&&vp.t>=vp.dur)vp.t=0;vp.playing=p;$("#vp").classList.toggle("paused",!p);$('.vp-bar [data-vp="toggle"]').innerHTML=ic(p?"pause":"play");}
function closeVideo(){if(vp){cancelAnimationFrame(vp.raf);vp=null;}$("#vmodal").classList.remove("open");$("#vm-stage").innerHTML="";}

/* scale fixed-canvas mock-ups to their container */
const mkRO=("ResizeObserver" in window)?new ResizeObserver(es=>es.forEach(e=>fitMock(e.target))):null;
function fitMock(m){const w=m.clientWidth,i=m.firstElementChild;if(!w||!i)return;const k=w/720;i.style.setProperty("--k",k);if(i.classList.contains("auto"))m.style.height=i.offsetHeight*k+"px";}
function fitMocks(root=document){$$(".mk",root).forEach(m=>{if(m.dataset.fit)return;m.dataset.fit=1;fitMock(m);mkRO&&mkRO.observe(m);});}

/* ---------------------------------------------------------------- shared UI */
let toastT;
/* cookie consent: the bar shows on the first visit only. The choice is kept in localStorage (xb-consent) and
   read again by the Cookie settings page. Nothing optional is on until the visitor says so. */
const CK_KEY="xb-consent";
const ckId=n=>n.toLowerCase().replace(/[^a-z]+/g,"-").replace(/^-|-$/g,"");
function getConsent(){try{return JSON.parse(localStorage.getItem(CK_KEY));}catch(e){return null;}}
function saveConsent(on){
  const v={ts:Date.now()};
  C.legal.cookies.cats.forEach(c=>{const k=ckId(c[0]);v[k]=!!c[2]||!!on[k];});
  try{localStorage.setItem(CK_KEY,JSON.stringify(v));}catch(e){}
  hideCookieBar(); syncCookieBoxes();
}
function ckBoxes(root){return $$("input[data-k]:not([disabled])",root);}
function ckRead(root){const o={};ckBoxes(root).forEach(b=>o[b.dataset.k]=b.checked);return o;}
function syncCookieBoxes(){const v=getConsent()||{};ckBoxes(document).forEach(b=>b.checked=!!v[b.dataset.k]);}
function placeCookieBar(){const b=$("#ckbar");if(b.classList.contains("on"))document.body.style.setProperty("--ck-h",b.offsetHeight+"px");}
function showCookieBar(){const b=$("#ckbar");b.setAttribute("aria-hidden","false");b.classList.add("on");document.body.classList.add("ck-open");placeCookieBar();}
function hideCookieBar(){const b=$("#ckbar");b.classList.remove("on","custom");b.setAttribute("aria-hidden","true");document.body.classList.remove("ck-open");document.body.style.removeProperty("--ck-h");}

function toast(msg){const t=$("#toast");$("span",t).innerHTML=msg;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),3600);}
function closeMega(except){$$(".mdd").forEach(d=>{if(d!==except){d.classList.remove("open");$(".nav-link",d).setAttribute("aria-expanded","false");}});if(!$(".mdd.open"))document.body.classList.remove("mega-open");}
function closeMenus(){
  closeMega();
  $("#mnav")?.classList.remove("open");const bg=$("#burger");if(bg){bg.setAttribute("aria-expanded","false");bg.innerHTML=ic("menu");}
  $("#fab")?.classList.remove("open");$("#fab-btn")?.setAttribute("aria-expanded","false");
}
function openBooking(){
  const m=$("#modal"),b=$("#bk");b.className="modal-box";$("#bk-when").textContent="Pick a day and time";$("#bk-h").textContent="Select a date & time";$("#slots").innerHTML='<span class="sd">Pick a day</span>';$$(".cal button").forEach(x=>x.classList.remove("sel"));
  m.classList.add("open");closeMenus();setTimeout(()=>$(".cal button")?.focus(),50);
}
function openTawk(){closeMenus();$("#tawk").classList.add("open");$("#tawk").setAttribute("aria-hidden","false");$("#fab").classList.add("hid");setTimeout(()=>$("#tk-f input").focus(),60);}
function closeTawk(){$("#tawk").classList.remove("open");$("#tawk").setAttribute("aria-hidden","true");$("#fab").classList.remove("hid");}
function tawkSay(text){const b=$(".tk-body");b.insertAdjacentHTML("beforeend",`<div class="tk-msg me"><span>${text.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</span></div><div class="tk-msg typing-m">${avatar(0)}<span class="typing"><i></i><i></i><i></i></span></div>`);$(".tk-quick")?.remove();b.scrollTop=b.scrollHeight;
  setTimeout(()=>{$(".typing-m")?.remove();b.insertAdjacentHTML("beforeend",`<div class="tk-msg">${avatar(0)}<span><small>Sara · Support lead</small>Thanks! I’ll reply here in a moment. You can also book a free call.</span></div>`);b.scrollTop=b.scrollHeight;},1400);}

function initMega(){
  $$(".mdd").forEach(dd=>{const btn=$(".nav-link",dd);let t;
    const open=()=>{clearTimeout(t);closeMega(dd);dd.classList.add("open");btn.setAttribute("aria-expanded","true");document.body.classList.add("mega-open");};
    const later=()=>{clearTimeout(t);t=setTimeout(()=>{dd.classList.remove("open");btn.setAttribute("aria-expanded","false");if(!$(".mdd.open"))document.body.classList.remove("mega-open");},160);};
    if(FINE){dd.addEventListener("mouseenter",()=>{clearTimeout(t);t=setTimeout(open,70);});dd.addEventListener("mouseleave",later);}
    /* a click goes to the page; on touch screens the first tap opens the menu, the second follows the link */
    btn.addEventListener("click",e=>{if(!FINE&&!dd.classList.contains("open")){e.preventDefault();open();}});
    btn.addEventListener("keydown",e=>{if(e.key==="ArrowDown"){e.preventDefault();open();const f=$(".mega a,.mega button",dd);f&&f.focus();}});
  });
}

/* FAQ answers open and close with a height animation instead of jumping */
function toggleFaq(d){
  const a=$(".faq-a",d); if(!a||REDUCE||!a.animate){d.open=!d.open;return;}
  const opening=!d.open||d.classList.contains("closing");
  const from=d.open?a.getBoundingClientRect().height:0;
  if(d._an){d._an.onfinish=null;d._an.cancel();}
  d.classList.remove("closing");
  if(opening){
    d.open=true; const to=a.scrollHeight;
    d._an=a.animate([{height:from+"px",opacity:from?1:0},{height:to+"px",opacity:1}],{duration:340,easing:"cubic-bezier(.2,.7,.2,1)"});
    d._an.onfinish=()=>{d._an=null;};
  }else{
    d.classList.add("closing");
    d._an=a.animate([{height:from+"px",opacity:1},{height:"0px",opacity:0}],{duration:280,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
    d._an.onfinish=()=>{d.open=false;d.classList.remove("closing");d._an.cancel();d._an=null;};
  }
}

function boot(){
  document.documentElement.classList.add("js");
  document.body.insertAdjacentHTML("afterbegin",header()+`<div class="mega-scrim" aria-hidden="true"></div>`);
  document.body.insertAdjacentHTML("beforeend",footer()+chrome());
  initMega();fitMocks();
  /* prototype: the bar shows on every load so it can always be reviewed. The real site shows it only when no choice is stored (see getConsent). */
  setTimeout(showCookieBar,500);
  addEventListener("resize",placeCookieBar);
  addEventListener("resize",fitVideo); window.visualViewport&&visualViewport.addEventListener("resize",fitVideo);

  document.addEventListener("click",e=>{
    const sm=e.target.closest(".faq summary"); if(sm){e.preventDefault();toggleFaq(sm.parentElement);return;}
    const nr=e.target.closest("[data-nr]"); if(nr){e.preventDefault();toast(nr.dataset.nr);closeMenus();return;}
    if(e.target.closest("[data-book]")){e.preventDefault();openBooking();return;}
    const vd=e.target.closest("[data-video]"); if(vd){e.preventDefault();openVideo(vd.dataset.video);return;}
    if(e.target.closest("[data-vclose]")||e.target.id==="vmodal"){closeVideo();return;}
    const vpb=e.target.closest("[data-vp]"); if(vpb&&vp){const a=vpb.dataset.vp;if(a==="toggle")setPlay(!vp.playing);if(a==="mute"){vpb.classList.toggle("m");vpb.innerHTML=ic(vpb.classList.contains("m")?"mute":"vol");}if(a==="seek"){const r=vpb.getBoundingClientRect();vp.t=vp.dur*Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));}return;}
    if(e.target.closest("[data-close]")||e.target.id==="modal"){$("#modal").classList.remove("open");return;}
    if(e.target.closest("[data-tawk]")){e.preventDefault();openTawk();return;}
    if(e.target.closest("[data-tawk-close]")){closeTawk();return;}
    const tq=e.target.closest("[data-tq]"); if(tq){tawkSay(tq.textContent);return;}
    if(!e.target.closest(".mdd")) closeMega();
    const acc=e.target.closest("[data-acc]"); if(acc){const g=acc.parentElement;const o=g.classList.toggle("open");acc.setAttribute("aria-expanded",String(o));return;}
    const bg=e.target.closest("#burger"); if(bg){const o=$("#mnav").classList.toggle("open");bg.setAttribute("aria-expanded",String(o));bg.innerHTML=ic(o?"x":"menu");return;}
    const fb=e.target.closest("[data-fab]"); if(fb){const o=$("#fab").classList.toggle("open");$("#fab-btn").setAttribute("aria-expanded",String(o));return;}
    if(!e.target.closest("#fab")) $("#fab").classList.remove("open");
    const cp=e.target.closest("[data-cap]"); if(cp){const c=CAPS[cp.dataset.cap],im=$("#pdp-img");$$("[data-cap]").forEach(x=>{x.classList.toggle("on",x===cp);x.setAttribute("aria-pressed",String(x===cp));});im.classList.remove("swap");void im.offsetWidth;im.innerHTML=cap(c[1],c[2]);im.classList.add("swap");$("#cap-name").textContent=c[0];return;}
    const ck=e.target.closest("[data-ck]"); if(ck){const boxes=$$(".ck input:not([disabled])");if(ck.dataset.ck==="all")boxes.forEach(b=>b.checked=true);if(ck.dataset.ck==="none")boxes.forEach(b=>b.checked=false);saveConsent(ckRead($(".ck-list")));toast("Cookie choices saved.");return;}
    const kb=e.target.closest("[data-ckb]"); if(kb){const bar=$("#ckbar"),a=kb.dataset.ckb;
      if(a==="custom"){bar.classList.add("custom");kb.setAttribute("aria-expanded","true");placeCookieBar();$(".ckb-opts input:not([disabled])",bar).focus();return;}
      if(a==="all")ckBoxes(bar).forEach(b=>b.checked=true);if(a==="none")ckBoxes(bar).forEach(b=>b.checked=false);
      saveConsent(ckRead(bar));return;}
    const day=e.target.closest("[data-day]"); if(day){$$(".cal button").forEach(x=>x.classList.toggle("sel",x===day));const d=day.dataset.day;const dn=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][(+d+1)%7];$("#slots").innerHTML=`<span class="sd">${dn}, Dec ${d}</span>`+["10:00","10:30","11:00","14:00","14:30","15:30","16:00"].map(t=>`<button class="slot" data-slot="${dn}, Dec ${d} · ${t}">${t}</button>`).join("");return;}
    const sl=e.target.closest("[data-slot]"); if(sl){$("#bk").classList.add("bk-step2");$("#bk-when").textContent=sl.dataset.slot;$("#bk-h").textContent="Enter details";setTimeout(()=>$("#bk-n").focus(),30);return;}
    const ina=e.target.closest('a[href^="#"]:not([href^="#/"])'); if(ina&&ina.getAttribute("href").length>1){e.preventDefault();const t=$(ina.getAttribute("href"));if(t)t.scrollIntoView({behavior:"smooth",block:"start"});return;}
    const same=e.target.closest('a[href^="#/"]');
    if(same&&!e.defaultPrevented){closeMenus();const h=same.getAttribute("href");if(h===location.hash&&h.indexOf("#",1)>0){e.preventDefault();$("#"+h.split("#")[2])?.scrollIntoView({behavior:"smooth"});}}
  });
  document.addEventListener("submit",e=>{
    if(e.target.id==="bk-form"){e.preventDefault();$("#bk").classList.add("bk-step3");$("#bk-done-t").textContent=$("#bk-when").textContent+" (your time zone)";}
    if(e.target.id==="tk-f"){e.preventDefault();const i=$("input",e.target);if(i.value.trim()){tawkSay(i.value.trim());i.value="";}}
    if(e.target.dataset.fake){e.preventDefault();toast(e.target.dataset.fake);e.target.reset();}
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){$("#modal").classList.remove("open");if($("#vmodal").classList.contains("open"))closeVideo();closeMenus();}});
  const hdr=$("#hdr");addEventListener("scroll",()=>hdr.classList.toggle("scrolled",scrollY>8),{passive:true});
  addEventListener("hashchange",render);
  render();
}
document.readyState==="loading"?document.addEventListener("DOMContentLoaded",boot):boot();
