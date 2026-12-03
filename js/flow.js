/* GetAway by BUYME — checkout flow helpers (ES5)
   1. Clickable progress steps: go back to any earlier step; go forward only to a step already reached,
      and only if nothing was changed on the way (cart / details). After payment the order is locked.
   2. Details autofill (prototype helper) — fills step 2 with sample data. */

var STEP_HASH = ['', '#cart', '#details', '#payment'];
var STEP_PAGE = {cart:1, details:2, payment:3};
var FLOW = {done:{}};   /* done[n] = snapshot of step n's data when the user continued from it */

function stepSig(n){
  if(n===1) return JSON.stringify(CART);
  if(n===2){
    var v=[], f=document.querySelectorAll('#dt-form input');
    for(var i=0;i<f.length;i++) v.push(f[i].type==='checkbox' ? f[i].checked : f[i].value);
    v.push(ddCountry && ddCountry.value, ddCode && ddCode.value);
    return JSON.stringify(v);
  }
  return '';
}
function canReach(target, cur){
  if(target===cur || target<1 || target>3) return false;
  if(target<cur) return true;
  for(var k=cur;k<target;k++){ if(!FLOW.done[k] || FLOW.done[k]!==stepSig(k)) return false; }
  return true;
}

function paintProgress(){
  var name=(location.hash||'#home').replace('#',''), cur=STEP_PAGE[name];
  if(!cur) return;
  var lis=document.querySelectorAll('#page-'+name+' .progress li');
  for(var i=0;i<lis.length;i++){
    var n=i+1, c = n<cur ? 'done' : n===cur ? 'active' : '';
    var go = canReach(n,cur);
    if(n>cur && go) c='reach';
    lis[i].className = c + (go ? ' go' : '');
    if(go){
      lis[i].setAttribute('tabindex','0'); lis[i].setAttribute('role','link');
      lis[i].setAttribute('aria-label', (n<cur?'חזרה לשלב ':'מעבר לשלב ')+n+': '+lis[i].querySelector('.pg-label').textContent);
    } else {
      lis[i].removeAttribute('tabindex'); lis[i].removeAttribute('role'); lis[i].removeAttribute('aria-label');
    }
    if(n===cur) lis[i].setAttribute('aria-current','step'); else lis[i].removeAttribute('aria-current');
  }
}

function initFlow(){
  /* step clicks */
  function onStep(e){
    if(e.type==='keydown' && e.keyCode!==13 && e.keyCode!==32) return;
    var li=e.target; while(li && li.tagName!=='LI') li=li.parentNode;
    if(!li || !li.parentNode || (li.parentNode.className||'').indexOf('progress')<0 || (li.className||'').indexOf('go')<0) return;
    e.preventDefault();
    var n=1, p=li; while((p=p.previousElementSibling)) n++;
    location.hash=STEP_HASH[n];
  }
  document.addEventListener('click',onStep);
  document.addEventListener('keydown',onStep);

  /* remember what each step looked like when the user continued */
  $('cp-checkout').addEventListener('click',function(){ FLOW.done[1]=stepSig(1); });
  $('dt-form').addEventListener('submit',function(){ if(location.hash==='#payment') FLOW.done[2]=stepSig(2); });

  /* any change on the current step updates what's reachable */
  var repaint=function(){ setTimeout(paintProgress,0); };
  $('page-cart').addEventListener('click',repaint);
  $('page-details').addEventListener('input',repaint);
  $('page-details').addEventListener('change',repaint);
  $('page-details').addEventListener('click',repaint);   /* custom country / code dropdowns */
  window.addEventListener('hashchange',paintProgress);

  /* a placed order starts a fresh flow */
  var _place=placeOrder;
  placeOrder=function(){ FLOW.done={}; _place(); };

  /* autofill (prototype helper) */
  $('dt-autofill').onclick=autofillDetails;
  paintProgress();
}

function autofillDetails(){
  var data={'f-first':'Israel','f-last':'Israeli','f-phone':'501234567','f-email':'israel@email.com','f-addr':'Park Ave 12','f-city':'Tel Aviv','f-zip':'6100000'};
  for(var id in data){ var el=$(id); el.value=data[id]; validateField(el); }
  $('f-terms').checked=true; $('terms-row').className='terms'; $('terms-err').innerHTML='';
  paintProgress();
  toast('הפרטים מולאו אוטומטית');
}

initFlow();
