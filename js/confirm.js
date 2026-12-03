/* GetAway by BUYME — checkout step 4 (order confirmation), 3 design options + secure-payment mock
   ES5 only. Depends on app.js (CART, PAYER, PAY, OPTIONS, PAX, itemTotal, money, $, toast, renderCart, cartSum, dueSum, voucherSum,
   sectionShell, expCards, SIMILAR, updateArrows). */

var ORDER = null;
var CF = {v:'b', status:'ok'};   /* option B chosen */


var CI = {
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/></svg>',
  ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c.8-3.8 3.8-6 7.5-6s6.7 2.2 7.5 6"/></svg>',
  store:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 9.5V20h16V9.5M3 9.5l1.6-5h14.8l1.6 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/></svg>',
  hash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 4L7 20M17 4l-2 16M4.5 9h16M3.5 15h16"/></svg>',
  dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
  plane:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M21 4.5L3 11l6.5 2.5L12 20l3-6.5L21 4.5z"/><path d="M9.5 13.5L21 4.5"/></svg>',
  smile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2M9 9.5h.01M15 9.5h.01"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5"/></svg>',
  print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M7 8.5V3.5h10v5M7 17H4.5V10a1.5 1.5 0 0 1 1.5-1.5h12a1.5 1.5 0 0 1 1.5 1.5v7H17"/><rect x="7" y="14" width="10" height="7"/></svg>',
  help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4.5 13v-1a7.5 7.5 0 0 1 15 0v1"/><rect x="3.5" y="12.5" width="4" height="6" rx="1.5"/><rect x="16.5" y="12.5" width="4" height="6" rx="1.5"/><path d="M18.5 18.5c0 1.5-1.5 2.5-4 2.5"/></svg>',
  swap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/></svg>',
  wait:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>'
};

/* ---------- order ---------- */
function rnd(n){ var s=''; for(var i=0;i<n;i++) s+=Math.floor(Math.random()*10); return s; }
function stamp(d){ return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+pad(d.getHours())+pad(d.getMinutes())+pad(d.getSeconds()); }

function buildOrder(items,payer,vouchers,cardAmount){
  var now=new Date(), list=[];
  for(var i=0;i<items.length;i++){
    var it=items[i];
    list.push({title:it.title, loc:it.loc, img:it.img, date:it.date, time:it.time, opt:it.opt,
      pax:{adult:it.pax.adult, infant:it.pax.infant, child:it.pax.child}, total:itemTotal(it), supplierNo:'BR-'+rnd(10)});
  }
  var sum=0; for(var j=0;j<list.length;j++) sum+=list[j].total;
  return {no:stamp(now)+rnd(5), placed:fmtDate(now)+' · '+pad(now.getHours())+':'+pad(now.getMinutes()),
    items:list, payer:payer, vouchers:vouchers.slice(0), card:cardAmount, total:Math.round(sum*10)/10};
}

function demoOrder(){   /* opening #confirm directly (design review) */
  var d=new Date(); d.setDate(d.getDate()+60);
  return buildOrder([{title:'פריז: כרטיס כניסה מלא לארמון ולגני ורסאי', loc:'פריז',
      img:'https://media.bridgify.io/images/a792f750-eb2e-400a-9def-b249593f4c27/w640q75/c8b986a122ee2c9a.webp',
      date:fmtDate(d), time:'11:30', opt:3, pax:{adult:2, infant:0, child:1}}],
    {name:'Israel Israeli', email:'israel@email.com', phone:ltr('+972 501234567'), country:'ישראל', address:'Park Ave 12, Tel Aviv'},
    [{code:'0000123456781234', amount:100}], Math.round((2*94.8-100)*10)/10);
}

function placeOrder(){
  ORDER = buildOrder(CART, PAYER||{}, PAY.vouchers, dueSum());
  CART.length=0; PAY.method=null; PAY.vouchers=[]; renderCart();
  CF.status='ok';
  location.hash='#confirm';
}

/* ---------- secure payment mock ---------- */
function openSecurePay(){
  $('sp-amount').innerHTML=money(dueSum());
  $('sp-pay').innerHTML='תשלום '+money(dueSum());
  $('sp-form').removeAttribute('hidden'); $('sp-busy').setAttribute('hidden','');
  $('sp-overlay').removeAttribute('hidden');
}
function closeSecurePay(){ $('sp-overlay').setAttribute('hidden',''); }
function initSecurePay(){
  $('sp-close').onclick=closeSecurePay;
  $('sp-overlay').onclick=function(e){ if(e.target===this && $('sp-busy').hasAttribute('hidden')) closeSecurePay(); };
  $('sp-pay').onclick=function(){
    $('sp-form').setAttribute('hidden',''); $('sp-busy').removeAttribute('hidden');
    setTimeout(function(){ closeSecurePay(); placeOrder(); },1400);
  };
}

/* ---------- shared fragments ---------- */
function paxText(it){
  var a=[]; for(var k=0;k<PAX.length;k++){ var n=it.pax[PAX[k].key]; if(n) a.push(n+' × '+PAX[k].unit); }
  return a.join(', ');
}
function statusBadge(){
  return CF.status==='ok'
    ? '<span class="cf-badge ok">'+CI.check+'הזמנה מאושרת</span>'
    : '<span class="cf-badge wait">'+CI.wait+'ממתינה לאישור הספק</span>';
}
function dlBtn(cls){
  return CF.status==='ok'
    ? '<button type="button" class="btn '+cls+' cf-dl" data-cf="dl">'+CI.dl+'הורדת הכרטיסים</button>'
    : '<button type="button" class="btn '+cls+' cf-dl" disabled>'+CI.dl+'הכרטיסים יישלחו לאחר האישור</button>';
}
function progress(allDone){
  var L=['עגלה','פרטים','תשלום','אישור'], h='<ol class="progress'+(allDone?' all-done':'')+'" aria-label="שלבי ההזמנה">';
  for(var i=0;i<4;i++){
    var c = i<3 || allDone ? 'done' : 'active';
    h+='<li class="'+c+'"><span class="pg-num">'+(i+1)+'</span><span class="pg-label">'+L[i]+'</span></li>';
  }
  return h+'</ol>';
}
function orderNo(cls){
  return '<div class="cf-no '+(cls||'')+'"><span>מספר הזמנה</span><b dir="ltr">'+ORDER.no+'</b>'+
    '<button type="button" class="cf-copy" data-cf="copy" aria-label="העתקת מספר ההזמנה" title="העתקה">'+CI.copy+'</button></div>';
}
function facts(it){
  var o=OPTIONS[it.opt];
  return '<dl class="py-facts cf-facts">'+
    '<dt>'+CI.cal+'תאריך</dt><dd>'+it.date+'</dd>'+
    '<dt>'+CI.clock+'שעת כניסה</dt><dd>'+it.time+'</dd>'+
    '<dt>'+CI.pin+'מיקום</dt><dd>ארמון ורסאי, פריז</dd>'+
    '<dt>'+CI.ticket+'סוג כרטיס</dt><dd>'+o.name+'</dd>'+
    '<dt>'+CI.user+'משתתפים</dt><dd>'+paxText(it)+'</dd>'+
    '<dt>'+CI.store+'ספק</dt><dd>Getyourguide</dd>'+
    '<dt>'+CI.hash+'מספר הזמנה אצל הספק</dt><dd dir="ltr" class="mono">'+it.supplierNo+'</dd>'+
  '</dl>';
}
function cancelNote(){ return 'דמי ביטול: פעילות זו אינה ניתנת להחזר'; }

function payRows(){
  var s='';
  for(var i=0;i<ORDER.items.length;i++){ var it=ORDER.items[i]; s+='<div class="r"><span>'+it.title.split(':')[0]+' · '+it.date+'</span><span>'+money(it.total)+'</span></div>'; }
  s+='<div class="r sub"><span>סה״כ הזמנה</span><span>'+money(ORDER.total)+'</span></div>';
  for(var j=0;j<ORDER.vouchers.length;j++) s+='<div class="r paid"><span>שובר BUYME ···'+ORDER.vouchers[j].code.slice(-4)+'</span><span>−'+money(ORDER.vouchers[j].amount)+'</span></div>';
  if(ORDER.card>0) s+='<div class="r"><span>כרטיס אשראי ···9012</span><span>'+money(ORDER.card)+'</span></div>';
  s+='<div class="r due"><span>שולם</span><b>'+money(ORDER.total)+'</b></div>';
  return '<div class="py-sum cf-sum">'+s+'</div>';
}
function payerRows(){
  var p=ORDER.payer;
  return '<div class="cf-payer">'+
    '<div><span>שם מלא</span><b>'+(p.name||'')+'</b></div>'+
    '<div><span>אימייל</span><b dir="ltr">'+(p.email||'')+'</b></div>'+
    '<div><span>טלפון</span><b>'+(p.phone||'')+'</b></div>'+
  '</div>';
}
function nextSteps(){
  var ok=CF.status==='ok';
  return [
    [CI.mail,'אישור הזמנה במייל','תוך זמן קצר יגיע אליכם מייל עם אישור קבלת ההזמנה.'],
    [ok?CI.ticket:CI.wait, ok?'כרטיסים ומסמכים':'אישור הספק',
      ok?'הכרטיסים יישלחו ישירות מהספק במייל נפרד, בדרך כלל תוך כמה דקות.':'הזמנה זו דורשת אישור של הספק. נעדכן אתכם במייל ברגע שתאושר, והכרטיסים יישלחו מיד אחריו.'],
    [CI.smile,'נהנים מהחוויה','מציגים את הכרטיס בכניסה, מהנייד או מודפס. חופשה נעימה!']
  ];
}
function policyText(){
  return '<p>שינויים וביטולים יוכלו להתבצע בהתאם לתנאי ההזמנה, דרך <a href="#" data-soon>מרכז שירות הלקוחות</a>.</p>'+
         '<p>במקרה שבו הזמנתכם בוטלה מצד הספק, או שביצעתם ביטול בהתאם לתנאי הביטול ואתם זכאים להחזר, ההחזר הכספי יתקבל עד 90 יום מביטול ההזמנה.</p>';
}
function helpBox(){
  return '<div class="cp-box cf-help">'+CI.help+'<div><b>צריכים עזרה?</b><p>לא קיבלתם את הכרטיסים תוך שעה? <a href="#" data-soon>מרכז שירות הלקוחות</a> זמין בעברית.</p></div></div>';
}

/* ---------- option A — classic, matches steps 1–3 ---------- */
function viewA(){
  var items='';
  for(var i=0;i<ORDER.items.length;i++){
    var it=ORDER.items[i];
    items+='<div class="py-item cfa-item"><img src="'+it.img+'" alt=""><div class="pi">'+
      '<div class="cfa-ihead"><h3>'+it.title+'</h3>'+statusBadge()+'</div>'+ facts(it)+
      '<div class="cfa-ifoot"><span class="py-nr">'+cancelNote()+'</span>'+dlBtn('btn-secondary btn-sm')+'</div>'+
    '</div></div>';
  }
  var steps='', ns=nextSteps();
  for(var s=0;s<ns.length;s++) steps+='<li class="'+(s===1&&CF.status!=='ok'?'wait':'')+'"><span class="ic">'+ns[s][0]+'</span><b>'+ns[s][1]+'</b><p>'+ns[s][2]+'</p></li>';

  return progress(false)+
  '<section class="dt-card cfa-hero">'+
    '<span class="cfa-mark">'+CI.check+'</span>'+
    '<div class="cfa-htxt"><h1>תודה! ההזמנה שלכם הושלמה בהצלחה</h1>'+
      '<p>אישור הזמנה נשלח לכתובת <b dir="ltr">'+ORDER.payer.email+'</b></p></div>'+
    orderNo('cfa-no')+
  '</section>'+
  '<div class="cp-grid">'+
    '<div>'+
      '<section class="dt-card"><h2 class="dt-h">מה קורה עכשיו?</h2><ol class="cfa-steps">'+steps+'</ol></section>'+
      '<section class="dt-card"><h2 class="dt-h">פרטי ההזמנה</h2>'+items+'</section>'+
      '<section class="dt-card cf-policy"><h2 class="dt-h">שינויים וביטולים</h2>'+policyText()+'</section>'+
      '<div class="dt-actions"><button type="button" class="btn btn-secondary" data-cf="print">'+CI.print+'הדפסת אישור</button><a href="#home" class="btn btn-primary">חזרה לעמוד הבית</a></div>'+
    '</div>'+
    '<aside class="cp-side"><div class="dt-sticky">'+
      '<div class="cp-box"><h3 class="cp-why">סיכום תשלום</h3>'+payRows()+'</div>'+
      '<div class="cp-box"><h3 class="cp-why">פרטי המזמין</h3>'+payerRows()+'</div>'+
      helpBox()+
    '</div></aside>'+
  '</div>';
}

/* ---------- option B — celebratory, tickets with a stub ---------- */
function viewB(){
  var tk='';
  for(var i=0;i<ORDER.items.length;i++){
    var it=ORDER.items[i], o=OPTIONS[it.opt];
    tk+='<article class="tk">'+
      '<div class="tk-main">'+
        '<div class="tk-img"><img src="'+it.img+'" alt=""><span class="tk-city">'+CI.pin+it.loc+'</span></div>'+
        '<div class="tk-info"><h3>'+it.title+'</h3>'+
          '<div class="tk-grid">'+
            '<div><span>תאריך</span><b>'+it.date+'</b></div>'+
            '<div><span>שעת כניסה</span><b>'+it.time+'</b></div>'+
            '<div><span>משתתפים</span><b>'+paxText(it)+'</b></div>'+
            '<div><span>שולם</span><b>'+money(it.total)+'</b></div>'+
          '</div>'+
          '<p class="tk-type">'+CI.ticket+o.name+'</p>'+
          '<p class="tk-nr">'+cancelNote()+'</p>'+
        '</div>'+
      '</div>'+
      '<div class="tk-stub">'+statusBadge()+
        '<div class="tk-sno"><span>מספר הזמנה אצל הספק</span><b dir="ltr">'+it.supplierNo+'</b><small>Getyourguide</small></div>'+
        dlBtn('btn-primary btn-sm btn-block')+
      '</div>'+
    '</article>';
  }
  var tiles='', ns=nextSteps();
  for(var s=0;s<ns.length;s++) tiles+='<div class="cfb-tile'+(s===1&&CF.status!=='ok'?' wait':'')+'"><span class="ic">'+ns[s][0]+'</span><b>'+ns[s][1]+'</b><p>'+ns[s][2]+'</p></div>';

  return '<div class="cfb">'+progress(true)+
  '<section class="cfb-hero">'+
    '<div class="cfb-clip" aria-hidden="true"><div class="cfb-confetti" id="cfb-confetti"></div></div>'+
    '<div class="cfb-burst"><span class="cfb-mark">'+CI.check+'</span></div>'+
    '<h1>יש! ההזמנה שלכם הושלמה</h1>'+
    '<p>אישור נשלח ל-<b dir="ltr">'+ORDER.payer.email+'</b>. הכרטיסים בדרך אליכם.</p>'+
    orderNo('cfb-no')+
  '</section>'+
  '<h2 class="cfb-h">הכרטיסים שלכם</h2>'+tk+
  '<h2 class="cfb-h">מה קורה עכשיו?</h2><div class="cfb-tiles">'+tiles+'</div>'+
  '<div class="cfb-accs">'+
    '<details class="cfb-acc"><summary>סיכום תשלום<span class="sm">'+money(ORDER.total)+'</span>'+CI.chev+'</summary><div class="acc-b">'+payRows()+'</div></details>'+
    '<details class="cfb-acc"><summary>פרטי המזמין<span class="sm">'+(ORDER.payer.name||'')+'</span>'+CI.chev+'</summary><div class="acc-b">'+payerRows()+'</div></details>'+
    '<details class="cfb-acc"><summary>שינויים וביטולים<span class="sm"></span>'+CI.chev+'</summary><div class="acc-b cf-policy">'+policyText()+'</div></details>'+
  '</div>'+
  '<div class="cfb-cta"><a href="#home" class="btn btn-primary">לגלות עוד חוויות'+CI.arrow+'</a><button type="button" class="btn btn-secondary" data-cf="print">'+CI.print+'הדפסת אישור</button></div>'+
  '<p class="cfb-help">'+CI.help+'צריכים עזרה? <a href="#" data-soon>מרכז שירות הלקוחות</a></p>'+
  '</div>';
}

/* ---------- option C — status tracker + receipt + cross-sell ---------- */
function viewC(){
  var ok=CF.status==='ok', cards='';
  var trk=[['ההזמנה התקבלה','done'],['אישור הספק', ok?'done':'cur'],['הכרטיסים נשלחו', ok?'done':'todo']];
  for(var i=0;i<ORDER.items.length;i++){
    var it=ORDER.items[i], t='';
    for(var k=0;k<trk.length;k++) t+='<li class="'+trk[k][1]+'"><span class="dot">'+(trk[k][1]==='done'?CI.check:'')+'</span><b>'+trk[k][0]+'</b></li>';
    cards+='<article class="dt-card cfc-item">'+
      '<div class="cfc-ihead"><img src="'+it.img+'" alt=""><div><h3>'+it.title+'</h3>'+statusBadge()+'</div></div>'+
      '<ol class="cfc-track">'+t+'</ol>'+
      (ok?'':'<div class="cfc-note">'+CI.wait+'<span>רוב ההזמנות מאושרות מיד, אך הזמנה זו דורשת אישור של הספק. נעדכן אתכם במייל ברגע שתאושר.</span></div>')+
      facts(it)+
      '<div class="cfa-ifoot"><span class="py-nr">'+cancelNote()+'</span>'+dlBtn('btn-primary btn-sm')+'</div>'+
    '</article>';
  }
  var p=ORDER.payer;
  var receipt='<div class="rc">'+
    '<div class="rc-head"><b>קבלה</b><span>GetAway by BUYME</span></div>'+
    '<div class="rc-kv"><span>מספר הזמנה</span><b dir="ltr">'+ORDER.no+'</b></div>'+
    '<div class="rc-kv"><span>תאריך הזמנה</span><b>'+ORDER.placed+'</b></div>'+
    '<div class="rc-kv"><span>שם המזמין</span><b>'+(p.name||'')+'</b></div>'+
    '<div class="rc-kv"><span>אימייל</span><b dir="ltr">'+(p.email||'')+'</b></div>'+
    '<div class="rc-cut"></div>'+ payRows()+
    '<button type="button" class="rc-print" data-cf="print">'+CI.print+'הדפסה / שמירה כ-PDF</button>'+
  '</div>';

  return progress(false)+
  '<section class="cfc-banner">'+
    '<span class="cfc-mark">'+CI.check+'</span>'+
    '<div class="cfc-btxt"><h1>תודה! ההזמנה שלכם הושלמה בהצלחה</h1>'+
      '<p>מספר הזמנה <b dir="ltr">'+ORDER.no+'</b><button type="button" class="cf-copy" data-cf="copy" aria-label="העתקת מספר ההזמנה" title="העתקה">'+CI.copy+'</button><span class="dotsep"></span>אישור נשלח ל-<b dir="ltr">'+p.email+'</b></p></div>'+
    '<a href="#home" class="btn btn-secondary btn-sm">חזרה לעמוד הבית</a>'+
  '</section>'+
  '<div class="cp-grid cfc-grid">'+
    '<div>'+cards+
      '<div class="cp-box cfc-policy">'+CI.swap+'<div><b>שינויים וביטולים</b>'+policyText()+'</div></div>'+
    '</div>'+
    '<aside class="cp-side"><div class="dt-sticky">'+receipt+helpBox()+'</div></aside>'+
  '</div>'+
  '<div class="cfc-more">'+sectionShell('t-cf-more','משלימים את החופשה בפריז',expCards(SIMILAR))+'</div>';
}

/* ---------- render + prototype bar ---------- */
function renderConfirm(){
  if(!ORDER) ORDER=demoOrder();
  var root=$('cf-root');
  root.className='container cp cf-'+CF.v;
  root.innerHTML = CF.v==='b' ? viewB() : CF.v==='c' ? viewC() : viewA();
  var t=$('t-cf-more');
  if(t){ t.addEventListener('scroll',function(){updateArrows(t);}); updateArrows(t); }
  setTimeout(playConfetti,30);   /* after route() shows the page, so it can be measured */
  syncProtoBar();
}

/* confetti burst (Lottie) — option B hero, plays once each time the screen opens */
var confettiAnim=null;
function playConfetti(){
  if(confettiAnim){ confettiAnim.destroy(); confettiAnim=null; }
  var box=$('cfb-confetti');
  if(!box || !window.lottie || typeof CONFETTI_ANIM==='undefined') return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* size: 200% of the original burst, same proportions (360x640 art -> 506x900 on desktop).
     A clip window runs from the box's bottom edge up to the top of the progress steps, so the confetti
     appears to shoot out of the box's bottom edge. The art sits so its confetti cloud
     (rows 7%–50% of the art) fills that window. */
  var clip=box.parentNode, hero=clip.parentNode, prog=$('cf-root').querySelector('.progress');
  var hr=hero.getBoundingClientRect(), top=prog ? prog.getBoundingClientRect().top - hr.top : -140;
  clip.style.top=Math.round(top)+'px';
  var h=Math.round(900*Math.min(1, hero.offsetWidth/700)), w=Math.round(h*360/640);
  box.style.width=w+'px'; box.style.height=h+'px'; box.style.bottom=Math.round(-0.486*h)+'px';
  box.className='cfb-confetti';
  confettiAnim=lottie.loadAnimation({container:box, renderer:'svg', loop:false, autoplay:true,
    animationData:JSON.parse(JSON.stringify(CONFETTI_ANIM)),
    rendererSettings:{preserveAspectRatio:'xMidYMid meet'}});
  confettiAnim.addEventListener('complete',function(){ box.className='cfb-confetti done'; });
}
function syncProtoBar(){
  var b=document.querySelectorAll('#pb-variant button'), s=document.querySelectorAll('#pb-status button');
  for(var i=0;i<b.length;i++) b[i].className = b[i].getAttribute('data-v')===CF.v ? 'on' : '';
  for(var j=0;j<s.length;j++) s[j].className = s[j].getAttribute('data-s')===CF.status ? 'on' : '';
}
function showProtoBar(on){ var b=$('proto-bar'); if(on) b.removeAttribute('hidden'); else b.setAttribute('hidden',''); }

function copyText(txt){
  try{ if(navigator.clipboard){ navigator.clipboard.writeText(txt); toast('מספר ההזמנה הועתק'); return; } }catch(e){}
  var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select();
  try{ document.execCommand('copy'); }catch(e2){}
  document.body.removeChild(ta); toast('מספר ההזמנה הועתק');
}

function initConfirm(){
  $('proto-bar').addEventListener('click',function(e){
    var el=e.target;
    while(el && el!==this){
      if(el.getAttribute('data-v')){ CF.v=el.getAttribute('data-v'); try{localStorage.setItem('ga-cf-v',CF.v);}catch(x){} renderConfirm(); window.scrollTo(0,0); return; }
      if(el.getAttribute('data-s')){ CF.status=el.getAttribute('data-s'); renderConfirm(); return; }
      el=el.parentNode;
    }
  });
  $('cf-root').addEventListener('click',function(e){
    var el=e.target;
    while(el && el!==this){
      var a=el.getAttribute && el.getAttribute('data-cf');
      if(a==='copy'){ copyText(ORDER.no); return; }
      if(a==='print'){ window.print(); return; }
      if(a==='dl'){ toast('מורידים את הכרטיסים (הדמיה)'); return; }
      el=el.parentNode;
    }
  });
  initSecurePay();
}

initConfirm();
if((location.hash||'').replace('#','')==='confirm') route();
