/* ---------------------------------------------------------------- booking modal + fab + review bar */
function chrome(){
  const days=[];for(let i=0;i<2;i++)days.push('<span class="d"></span>');
  for(let d=1;d<=31;d++){const dow=(d+1)%7;/* 0=Sun; Dec 1 2026 = Tue */const ok=d>=6&&dow<=4;days.push(ok?`<button data-day="${d}" aria-label="December ${d}">${d}</button>`:`<span class="d">${d}</span>`);}
  return `
<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="bk-t"><div class="modal-box" id="bk">
  <button class="modal-x" data-close aria-label="Close">${ic("x")}</button>
  <div class="bk-side"><img src="${LOGO}" alt="Xubitar"><div class="who">Xubitar team</div><h3 id="bk-t">Free intro call</h3>
    <ul><li>${ic("globe")}Google Meet</li><li>${ic("cal")}<span id="bk-when">Pick a day and time</span></li></ul>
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

<div class="vmodal" id="vmodal" role="dialog" aria-modal="true" aria-labelledby="vm-t"><div class="vm-box">
  <div class="vm-head"><div><b id="vm-t">Video</b><small id="vm-s"></small></div><button class="modal-x" data-vclose aria-label="Close video">${ic("x")}</button></div>
  <div class="vm-stage" id="vm-stage"></div>
</div></div>

<div class="fab" id="fab"><div class="fab-menu" role="menu">
  <div class="hd"><div class="hd-ag">${C.agents.slice(0,3).map(a=>avatar(a.av)).join("")}</div><b>Talk to the team</b>Usually replies within a few minutes, Mon–Fri.</div>
  <button class="fab-item" data-tawk><span class="ic tk">${ic("msg")}<i class="pulse" aria-hidden="true"></i></span><span>Live chat<small>Chat with a person now</small></span></button>
  <a class="fab-item" href="#" data-nr="Opens wa.me/&lt;number&gt; with a prefilled message. Number pending (Q7)."><span class="ic wa">${brand("whatsapp","",false)}</span><span>WhatsApp<small>Message us on WhatsApp</small></span></a>
  <a class="fab-item" href="mailto:support@xubitar.com"><span class="ic gm">${brand("gmail","",true)}</span><span>Email<small>support@xubitar.com</small></span></a>
</div>
<div class="fab-dock" id="fab-dock">
  <div class="fab-agents" role="group" aria-label="Support team online">${C.agents.slice(0,3).map(a=>`<span class="ag" role="img" aria-label="${a.name}, ${a.role}">${avatar(a.av)}<span class="tip" aria-hidden="true"><b>${a.name}</b>${a.role}</span></span>`).join("")}<span class="ag more" role="img" aria-label="${C.agents.length-3} more on the team">+${C.agents.length-3}<span class="tip" aria-hidden="true"><b>${C.agents.length-3} more on the team</b>${C.agents.slice(3).map(a=>a.name.split(" ")[0]).join(", ")}</span></span></div>
  <button class="fab-btn" id="fab-btn" data-fab aria-expanded="false" aria-label="Chat with the team"><span class="on pulse" aria-hidden="true"></span>${ic("msg")}<span class="fab-l">Chat</span></button>
</div></div>

<div class="tawk" id="tawk" role="dialog" aria-label="Live chat" aria-hidden="true">
  <div class="tk-head"><div class="tk-ag">${C.agents.slice(0,3).map(a=>avatar(a.av)).join("")}</div><div><b>Xubitar</b><small><i></i>We’re online · replies in minutes</small></div><button data-tawk-close aria-label="Minimise chat">${ic("min")}</button></div>
  <div class="tk-body"><div class="tk-msg">${avatar(0)}<span><small>Sara · Support lead</small>Hi there 👋 What can we help you with today?</span></div>
    <div class="tk-quick">${["I need a Shopify app","AI support bot","Book a call","Something else"].map(q=>`<button data-tq>${q}</button>`).join("")}</div></div>
  <form class="tk-foot" id="tk-f"><input placeholder="Type your message…" aria-label="Message"><button aria-label="Send">${ic("send")}</button></form>
  <div class="tk-note">${ic("info")}Prototype: stands in for the tawk.to widget. It loads on first click and opens above the page.</div>
</div>

<div class="ckbar" id="ckbar" role="region" aria-label="Cookie consent" aria-hidden="true"><div class="ckb-in">
  <div class="ckb-txt"><b>Cookies on this site</b><p>We use cookies to keep the site working and, only if you agree, to understand how it’s used. Nothing optional is switched on until you choose. <a class="ul" href="#/cookies">Cookie settings</a> · <a class="ul" href="#/privacy">Privacy policy</a></p></div>
  <div class="ckb-opts">${C.legal.cookies.cats.map(c=>`<label class="ckb-o"><span><b>${c[0]}</b><small>${c[1]}</small></span><span class="sw"><input type="checkbox" data-k="${ckId(c[0])}" ${c[2]?"checked disabled":""} aria-label="${c[0]} cookies"><span></span></span></label>`).join("")}</div>
  <div class="ckb-btns"><button class="btn btn-outline btn-sm" data-ckb="none">Necessary only</button><button class="btn btn-outline btn-sm ckb-cust" data-ckb="custom" aria-expanded="false">Customise</button><button class="btn btn-outline btn-sm ckb-save" data-ckb="save">Save my choices</button><button class="btn btn-outline btn-sm" data-ckb="all">Accept all</button></div>
</div></div>

<div class="toast" id="toast" role="status">${ic("info")}<span></span></div>`;
}
