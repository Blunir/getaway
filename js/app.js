/* GetAway by BUYME — prototype logic (ES5, no build step)
   Hash router pages: #home #versailles #cart #details #payment #confirm #shows */
/* ES5 only */
var B = 'https://media.bridgify.io/images/';
var BRAND = {
  'פריימארק':'44357579-dac8-4555-8706-9bf81432a311/original/f4c6614c04672282.jpg',
  'ספורה':'cf67ef4d-8132-483d-8f5d-992ca909e58e/original/4df82d2e9d9ded77.jpg',
  'סטארבקס':'3d5c22b0-fbd0-44b9-95dd-f05fe87669cd/original/f2fb6cb9ba932eb8.jpg',
  'מייסיז':'ad57dcf0-ca42-4dba-8f5d-5aa6322f2bb0/original/12edd9210c8e4f10.jpg',
  'ויקטוריה סיקרט':'b3da63a4-686e-43c4-abbd-19fea81c3ceb/original/a6c1cb3602e61707.jpg',
  'זארה':'36af6659-4974-4f61-8758-618f59be77a8/original/0e7a464ee375adb5.jpg',
  "אייץ' אנד אם":'1b1dc555-93a5-42bf-b6f7-70139429d46d/original/af204c385f6ca2ef.jpg',
  'לולולימון':'f9f1649b-c561-49c0-9571-79c1be1d17f1/original/74cd3beb70f488cf.jpg',
  'נייקי':'245b29b4-b243-4e1f-b403-13d0be2d8028/original/c53fe9e4a365504d.jpg',
  'מנגו':'7ce6e808-6b03-4118-9708-2d8a9724d663/original/24edf40daaf1e8ff.jpg',
  'אנדר ארמור':'a5a29c66-7560-4086-a158-fd1978918ebb/original/c98a2dfff4944dbb.jpg',
  'אולד נייבי':'02a308fb-0d11-4520-97d5-09a847a57a77/original/4b8fac3ecdf5e206.jpg',
  "באת' אנד בודי וורקס":'e3bee76c-c308-4cfb-9177-2de40a7b485a/original/46f93d783ae6f0eb.jpg',
  'ויקטוריה סיקרט פינק':'3ec2cbab-ebe6-40c0-aafb-a84ba50056ab/original/2df575cee1bd0b56.jpg',
  'אדידס':'804a187f-39c6-4a35-a6eb-8d71a43c0449/original/50b6949412e248b2.jpg',
  'בננה רפובליק':'35566e61-5b25-4065-8264-08cbbb55a199/original/0a986c9c40925d87.jpg',
  'ליוויס':'b3b739a1-5e49-443f-b82f-0b705e4f78da/original/c7c848b63cbdcaed.jpg',
  'ורו מודה':'d5a7dc91-3fa3-4283-857b-344b02f6c2cd/original/52c0a14f255d7b8b.jpg',
  'אמריקן איגל':'e55518cd-a063-47d8-a203-41b08971697a/original/e4ee54a877d8acdc.jpg',
  'פוט לוקר':'717709ac-cfd7-4e96-adee-3cc8ea0f48ff/original/d7dacdd810879f83.jpg',
  'אירי':'4aaeffae-bf65-4d10-bc72-4a0406e20a91/original/020d8978356dfed9.jpg',
  'קולומביה':'eef071ae-2899-4459-b521-b56b934a048d/original/205c29a0efb8c1c5.jpg',
  'דקתלון':'97f59b23-890c-4a7c-b01b-8672a9c221ea/original/096ae0c20073cbca.jpg',
  'נאוטיקה':'67edf2c5-239d-40ed-8e34-28ef46d0cf4a/original/cbf3a6e09a94a5b2.jpg',
  "סקצ'רס":'ab4da756-3c3d-450e-a971-6ba3028fb458/original/cd63db0af06f7d1c.jpg',
  'קרוקס':'e8a5b332-68a8-4095-860c-d63c9c3e8465/original/a3167c37d87e3179.jpg',
  'לאש':'37cf7124-d01e-41ab-bb56-a138e7761264/original/129d966f7ec5c3ce.jpg',
  'דה בודי שופ':'9a155702-70e2-43e0-a60b-68c63cc626e5/original/a7cf8eaf8775887f.jpg',
  "בד, באת' אנד ביונד":'685eba51-7df3-4bed-ac98-ca576eb9860f/original/ec226d2495cd8bb8.jpg',
  'אתלטה':'5b9e5975-b4ba-44f5-b8dd-6b77de1b6804/original/61d5aa106ed83e33.jpg',
  'ריטואלס':'ab3cbd38-4e85-4f20-9727-9fe9d81996ea/original/1d7ae067d0ebfa44.jpg',
  'סאנגלס האט':'a6df986e-6056-48ef-8dd2-ffca01f59e74/original/8e055247911fedff.jpg',
  'סברובסקי':'e8de2bda-972b-4e71-8f57-20787281616f/original/c970c1e4e8618ba4.jpg',
  "ג'ו מאלון":'5b7af1e0-11e8-4152-a244-059c0ee2fc1f/original/c2a97c89d426c8fb.jpg'
};

var BRAND_SECTIONS = {
  popular:{title:'השוברים הכי פופולרים', items:['פריימארק','ספורה','סטארבקס','מייסיז','ויקטוריה סיקרט','זארה',"אייץ' אנד אם",'לולולימון','נייקי','מנגו','אנדר ארמור','אולד נייבי',"באת' אנד בודי וורקס",'ויקטוריה סיקרט פינק','אדידס']},
  fashion:{title:'אופנה וסטייל', items:['בננה רפובליק','אולד נייבי','ליוויס','ורו מודה','אמריקן איגל','פוט לוקר','אירי','פריימארק','זארה',"אייץ' אנד אם",'מנגו']},
  sport:{title:'ספורט ואקטיב', items:['נייקי','אנדר ארמור','קולומביה','דקתלון','נאוטיקה',"סקצ'רס",'אדידס','פוט לוקר','לולולימון','קרוקס']},
  beauty:{title:'יופי ולייף סטייל', items:['לאש',"באת' אנד בודי וורקס",'דה בודי שופ',"בד, באת' אנד ביונד",'אתלטה','ריטואלס','סאנגלס האט','ספורה','סברובסקי',"ג'ו מאלון"]}
};

/* [location, title, rating, reviews, freeCancel, ticket, price, perAdult, img] */
var EUROPE = [
  ['פריז','פריז: כרטיס כניסה מלא לארמון ולגני ורסאי','4.6','48,583',0,0,'56.9',0,'a792f750-eb2e-400a-9def-b249593f4c27/w640q75/c8b986a122ee2c9a.webp','#versailles'],
  ['רומא','הוותיקן: סיור מודרך במוזיאוני הוותיקן ובקפלה הסיסטינית','4.4','1,525',1,0,'214.3',0,'624436ad-12f4-494a-be1e-66697cbf4a7e/w640q75/9c0cbfddd009b067.webp'],
  ['פריז','פריז: כרטיס כניסה למוזיאון אורסיי','4.7','28,741',0,0,'49.3',0,'3d33dc83-1161-483f-a40e-4e6d75b1a9dd/w640q75/36d6e1dfb3b213fb.webp'],
  ['פראג','פראג: כרטיס כניסה רשמי לטירת פראג','4.4','25,744',1,0,'69.9',0,'7654eeb5-5fc6-45c9-b865-7dd760b08d1a/w640q75/a29dcab15e2ca283.webp'],
  ['בריסל','אורות חג המולד בגג פתוח - סיור פנורמי של טוטבוס','','',1,0,'67.8',1,'843f0eeb-efcb-4d96-9bb9-6965eb41d91b/w640q75/af0e5005b3658cfa.webp'],
  ['בודפשט',"בודפשט: כרטיסים לסצ'ני ספא עם שדרוגים אופציונליים",'4.3','29,269',1,0,'147.9',0,'298315f5-f449-42a5-92b2-08ba1abdacfe/w640q75/c09fd7f4ded7d682.webp'],
  ['זלצבורג','זלצבורג: כרטיס כניסה למבצר הוהנזלצבורג','4.6','2,834',1,0,'72.8',0,'65f8a40c-6c07-4999-a43b-b1ad9fd629cd/w640q75/4832d9e6d928da30.webp'],
  ['לונדון','סיור אורות חג המולד של לונדון סיטי סייטסיינג - באוטובוס','','',1,0,'118.9',1,'9f9c734a-e14f-43f9-b9dd-8e091cb9c6fc/w640q75/b8e082a2561ab4e5.webp'],
  ['וינה','כרטיס ללא המתנה בתור לגלגל הענק של וינה','','',1,1,'103.8',0,'d64aff1b-9ebf-4eea-801e-ffb244299774/w640q75/9d08b60e71e77aac.webp'],
  ['וינה','וינה: ארמון שנברון וסיור רגלי בשוק חג המולד','4.7','6',1,0,'360.1',0,'b0c14af3-3fd2-4d45-9a30-a939722cdc49/w640q75/7eb09d3bdc3256a4.webp']
];
var ATTRACTIONS = [
  ['טנגלו פארק','כרטיסים ליום אחד באולפני יוניברסל אורלנדו ריזורט','','',1,1,'499.3',1,'31117578-a810-49bc-9755-e338be739422/w640q75/b57d1400d2fe6ea4.webp'],
  ['פריז','כרטיסי כניסה לפארקי דיסנילנד פריז','3.5','4,233',1,0,'245.9',0,'df348573-862a-4cb5-be19-f2e2df221d1f/w640q75/bd9d29293c6a2efb.webp'],
  ['מדריד','פארק וורנר מדריד: כרטיס כניסה','4.4','2,012',0,0,'206.8',0,'5323b932-d8eb-43cb-a8f8-24bd96ac9f7d/w640q75/c2840f342ebad45e.webp'],
  ['ברצלונה','ברצלונה: כרטיס כניסה לסגרדה פמיליה עם מדריך קולי','4.6','122,611',1,0,'128.1',0,'08a4d0e7-70f5-4970-84e3-da44d8d1a58a/w640q75/cc5e814a6dc700b0.webp'],
  ['פריז','פסגת מגדל אייפל עם גישה שמורה במעלית','4.3','210',1,1,'366.2',0,'d80f9cb9-e3d4-497f-8e7c-00ba0b65f4f3/w640q75/8252a87c3a865d2c.webp'],
  ['לונדון','לונדון: כרטיס כניסה ללונדון איי','4.6','41,136',1,0,'131.8',0,'0fbfd66f-5bcc-4bc6-a3ea-ab0c8b19947f/w640q75/aef61549ba59a78a.webp'],
  ['רומא','קולוסיאום, הפורום הרומאי והגבעה הפלטינית עם מדריך קולי + אפשרות לארנה','4.6','61',1,0,'111.4',0,'814b93a0-97a7-4225-af17-c613f9d8dcec/w640q75/98c58ed8ea854a33.webp'],
  ['אתונה','סיור רגלי באקרופוליס ובפרתנון באתונה','4.6','1,486',1,0,'129.1',0,'013c6800-0ac5-419f-b9f5-2f3de8478c75/w640q75/f6032361faf9d0da.webp'],
  ['בורגו','רומא: בזיליקת פטרוס הקדוש כרטיס כניסה ללא המתנה בתור','3.4','31',1,0,'80.4',0,'ed8a8aae-5bb6-46d5-9796-e39c48e88993/w640q75/5bb64f2994f18746.webp'],
  ['ברלין','מאדם טוסו ברלין: כרטיס כניסה','4.7','312',0,0,'88.1',0,'4fa56fdc-891f-4861-9e40-a771acb0c4d6/w640q75/9aa38a2fad4c74df.webp'],
  ['בוקרשט','תרמה בוקרשט: כרטיס כניסה והעברה','4.3','63',1,0,'197',0,'327324d4-f606-419e-bfe9-88f03d4d161e/w640q75/a45031fe2ee05dd0.webp'],
  ['לונדון','לונדון הסיור המודרך הטוב ביותר של הארי פוטר (חינם לילדים)','4.7','923',1,0,'54.2',0,'33047671-eeae-44ee-8ab2-db62e5a2419a/w640q75/c85de8e3e4aeddba.webp'],
  ['דובאי','כרטיס כניסה לגן הפרפרים דובאי עם כניסה מיידית בנייד','4.1','64',0,0,'69.6',0,'f1b1eda1-0f5a-41e6-b5d5-3c075150d5e9/w640q75/9664eed1dd691d49.webp']
];

/* --- icons --- */
var ICON = {
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.3"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.5s-8-4.9-8-11A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8 2.9c0 6.1-8 11-8 11z"/></svg>',
  fire:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 3.5-1.5 5-1.5 7.5 0 1.4 1 2.5 2.3 2.5 1.6 0 2.4-1.4 2-3.4C17.6 10.4 19 13 19 15.5A7 7 0 0 1 5 15.5C5 10.6 10 8 12 2z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12.5l4 4 8-9M10 16.5l1 0 8-9"/></svg>',
  ticket:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3z" transform="translate(0 2)"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>'
};

function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');}

function sectionShell(id,title,cards){
  return '<section class="section">'+
    '<div class="section-head"><h2>'+title+'</h2>'+
      '<div class="arrows">'+
        '<button class="btn btn-primary btn-icon" data-dir="prev" data-track="'+id+'" aria-label="הקודם" disabled>'+ICON.prev+'</button>'+
        '<button class="btn btn-primary btn-icon" data-dir="next" data-track="'+id+'" aria-label="הבא">'+ICON.next+'</button>'+
      '</div></div>'+
    '<div class="track" id="'+id+'">'+cards+'</div></section>';
}

function brandCards(list){
  var h='';
  for(var i=0;i<list.length;i++){
    var n=list[i];
    h+='<div class="vcard"><div class="thumb"><img loading="lazy" src="'+B+BRAND[n]+'" alt="'+esc(n)+'"></div>'+
       '<div class="name">'+esc(n)+'</div>'+
       '<div class="cta"><button class="btn btn-secondary btn-sm btn-block" data-soon>קנה עכשיו</button></div></div>';
  }
  return h;
}

function expCards(list){
  var h='';
  for(var i=0;i<list.length;i++){
    var x=list[i];
    var rating = x[2] ? '<div class="rating">'+ICON.star+x[2]+' <span>('+x[3]+')</span></div>' : '';
    var tags = '';
    if(x[4]) tags+='<i>'+ICON.check+'ביטול חינם</i>';
    if(x[5]) tags+='<i>'+ICON.ticket+'כרטיס כניסה</i>';
    var lnk=x[9], soon=lnk?'':' data-soon';
    h+='<a href="'+(lnk||'#')+'" class="xcard"'+soon+'>'+
        '<div class="media"><img loading="lazy" src="'+B+x[8]+'" alt="'+esc(x[1])+'">'+
          '<span class="badge">'+ICON.fire+'פופולרי</span>'+
          '<span class="btn btn-secondary book" role="button"'+soon+'>הזמינו עכשיו</span>'+
          '<button class="fav" aria-label="אהבתי"><svg viewBox="0 0 30 30"><use href="#ic-like" xlink:href="#ic-like"></use></svg></button></div>'+
        '<div class="body">'+
          '<div class="loc">'+ICON.pin+esc(x[0])+'</div>'+
          '<h3>'+esc(x[1])+'</h3>'+ rating +
          (tags?'<div class="tags">'+tags+'</div>':'')+
          '<div class="price"><small>מ-</small><b>₪'+x[6]+'</b>'+(x[7]?'<em>למבוגר</em>':'')+'</div>'+
          '<div class="valid">'+ICON.info+'כן, ה-BUYME שלך תקף כאן</div>'+
        '</div></a>';
  }
  return h;
}

function render(){
  document.getElementById('sec-popular').innerHTML = sectionShell('t-popular',BRAND_SECTIONS.popular.title,brandCards(BRAND_SECTIONS.popular.items));
  document.getElementById('sec-fashion').innerHTML = sectionShell('t-fashion',BRAND_SECTIONS.fashion.title,brandCards(BRAND_SECTIONS.fashion.items));
  document.getElementById('sec-europe').innerHTML = sectionShell('t-europe','חורף של חוויות באירופה',expCards(EUROPE));
  document.getElementById('sec-attractions').innerHTML = sectionShell('t-attr','אטרקציות פופולריות',expCards(ATTRACTIONS));
  document.getElementById('sec-sport').innerHTML = sectionShell('t-sport',BRAND_SECTIONS.sport.title,brandCards(BRAND_SECTIONS.sport.items));
  document.getElementById('sec-beauty').innerHTML = sectionShell('t-beauty',BRAND_SECTIONS.beauty.title,brandCards(BRAND_SECTIONS.beauty.items));
}

/* --- carousels (RTL: scrollLeft is 0 at start and goes negative) --- */
function updateArrows(track){
  var pos=Math.abs(track.scrollLeft), max=track.scrollWidth-track.clientWidth-2;
  var prev=document.querySelector('[data-track="'+track.id+'"][data-dir="prev"]');
  var next=document.querySelector('[data-track="'+track.id+'"][data-dir="next"]');
  if(prev) prev.disabled = pos<=2;
  if(next) next.disabled = pos>=max;
}
function initCarousels(){
  var tracks=document.querySelectorAll('.track');
  for(var i=0;i<tracks.length;i++){
    (function(t){
      t.addEventListener('scroll',function(){updateArrows(t);});
      updateArrows(t);
    })(tracks[i]);
  }
}

/* --- delegated clicks --- */
document.addEventListener('click',function(e){
  var el=e.target;
  while(el && el!==document){
    if(el.getAttribute && el.getAttribute('data-dir')){
      var t=document.getElementById(el.getAttribute('data-track'));
      var step=t.clientWidth*0.8;
      t.scrollBy({left: el.getAttribute('data-dir')==='next' ? -step : step, behavior:'smooth'});
      return;
    }
    if(el.className && typeof el.className==='string' && el.className.indexOf('fav')===0){
      e.preventDefault(); e.stopPropagation();
      el.className = el.className.indexOf(' on')>-1 ? 'fav' : 'fav on';
      return;
    }
    if(el.hasAttribute && el.hasAttribute('data-back')){
      e.preventDefault();
      location.hash = '#'+(lastBrowse||'home');   /* back from the cart = last page before checkout */
      return;
    }
    if(el.hasAttribute && el.hasAttribute('data-soon')){
      e.preventDefault(); toast('העמוד הזה יתווסף בהמשך');
      return;
    }
    el=el.parentNode;
  }
});


/* =========================================================
   ATTRACTION PAGE — Versailles booking flow (ES5)
   ========================================================= */
var SIMILAR = [
  ['פריז','ורסאי: סיור דלג על התור בארמון וגישה לגנים','4.7','12,140',1,0,'265.9',0,'694b1e26-c45e-4d28-93e6-850cc19a3437/w640q75/f31da221ee633777.webp'],
  ['פריז','מפריז: ארמון ורסאי והגנים עם תחבורה','4.6','7,623',1,0,'240.1',0,'200dec4f-e2ef-44c0-8d2c-a139846a002a/w640q75/5a90d27d23599462.webp'],
  ['פריז','סיור בארמון ורסאי ובגנים מפריז','4.4','4,785',1,0,'243.4',0,'2ee5d5eb-dcc9-42db-96be-430245dce624/w640q75/2e0a4502407f683b.webp'],
  ['פריז','מתוך פריז: סיור מודרך בארמון ורסאי וגישה לגנים','4.7','4,018',1,0,'300.2',0,'f7fdfa66-beeb-4154-b195-6d2a4ba3841a/w640q75/b62eb5667bf4cd4d.webp'],
  ['פריז',"סיור חצי יום בז'יברני - ביתו וגניו של מונה מפריז",'4.7','3,300',1,0,'254.8',0,'d1b63d61-5697-4288-bef3-650158dce734/w640q75/92281aa61642eaca.webp'],
  ['פריז','טיול חצי יום בקבוצה קטנה לגיברני עם גני מונה מפריז','4.8','2,010',1,0,'494.5',0,'7bd07dfc-6a48-4290-96c4-1e4f2a850404/w640q75/47f7541c6877bad2.webp'],
  ['פריז','סיור אופניים בוורסאי עם שוק, גנים וסיור מודרך בארמון','5','1,419',1,0,'551.6',0,'8f369939-6afa-4995-8357-60f4fbd8177b/w640q75/7de8e3fa4c5e6463.webp']
];

var ENTRY_NOTE = 'לכו ישירות לכניסה A של הארמון, בביתן דופור בפינה השמאלית העליונה של חצר הכבוד. השעה שלמעלה מאפשרת כניסה דרך השער בתוך חצי שעה מהשעה שנבחרה.';
var EEA_NOTE = 'אפשרות זו תקפה רק לתושבים/אזרחים של האזור הכלכלי האירופי (EEA). EEA: 27 מדינות האיחוד האירופי + ליכטנשטיין, איסלנד, נורווגיה. בדיקות תעודה מזהה בכניסה לארמון. התעריף תקף מ-14 בינואר עד 31 במרץ.';

/* from = "החל מ" price shown in the list; adult = price per adult ticket */
var OPTIONS = [
  {name:'אזרחי האיחוד האירופי - כרטיס כניסה לכניסה מאוחרת', from:53.5, adult:56.9, times:['15:00','15:30','16:00','16:30'], desc:[EEA_NOTE, ENTRY_NOTE]},
  {name:'אזרחים שאינם מהאיחוד האירופי - כרטיס כניסה לכניסה מאוחרת', from:64.2, adult:68.3, times:['15:00','15:30','16:00','16:30'], desc:[ENTRY_NOTE]},
  {name:'אזרחי האיחוד האירופי/EEA - כרטיס גישה ליום אחד', from:78.4, adult:83.4, times:['09:30','11:30','13:30','14:00','14:30'], desc:[EEA_NOTE, ENTRY_NOTE]},
  {name:'אזרחים שאינם מהאיחוד האירופי / אינם מ-EEA - כרטיס גישה ליום אחד', from:89.1, adult:94.8, times:['09:30','11:30','13:30','14:00','14:30'], desc:[ENTRY_NOTE]}
];
var PAX = [
  {key:'adult',  label:'מבוגרים', ages:'גיל 18–99', unit:'מבוגר'},
  {key:'infant', label:'תינוקות', ages:'גיל 0–5',  unit:'פעוט'},
  {key:'child',  label:'ילדים',   ages:'גיל 6–17', unit:'ילד'}
];
var MONTHS = ['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
var MAX_TICKETS = 100;

var bk = {date:null, opt:null, time:null, pax:{adult:0, infant:0, child:0}, view:null};
var cartCount = 0;

function $(id){return document.getElementById(id);}
function money(n){var s=(Math.round(n*10)/10).toString(); return '₪'+s;}
function pad(n){return n<10?'0'+n:''+n;}
function fmtDate(d){return pad(d.getDate())+'/'+pad(d.getMonth()+1)+'/'+d.getFullYear();}
function today0(){var t=new Date(); return new Date(t.getFullYear(),t.getMonth(),t.getDate());}
function priceFor(key){ if(bk.opt===null) return 0; return key==='adult' ? OPTIONS[bk.opt].adult : 0; }
function totalTickets(){return bk.pax.adult+bk.pax.infant+bk.pax.child;}
function totalSum(){return bk.pax.adult*priceFor('adult');}
function show(id,on){ if(on){$(id).removeAttribute('hidden');} else {$(id).setAttribute('hidden','');} }
function setDone(id,on){ var el=$(id); el.className = on ? 'step done' : 'step'; }

/* ---------- calendar ---------- */
function renderCal(){
  var v=bk.view, first=new Date(v.getFullYear(),v.getMonth(),1);
  var days=new Date(v.getFullYear(),v.getMonth()+1,0).getDate();
  var t=today0(), h='';
  $('cal-month').innerHTML = MONTHS[v.getMonth()]+' '+v.getFullYear();
  for(var i=0;i<first.getDay();i++) h+='<span></span>';
  for(var d=1; d<=days; d++){
    var dt=new Date(v.getFullYear(),v.getMonth(),d);
    var off = dt<t || dt.getDay()===1;           /* past or Monday (closed) */
    var cls = [];
    if(dt.getTime()===t.getTime()) cls.push('today');
    if(bk.date && dt.getTime()===bk.date.getTime()) cls.push('sel');
    h+='<button type="button" data-day="'+d+'" class="'+cls.join(' ')+'"'+(off?' disabled':'')+'>'+d+'</button>';
  }
  $('cal-days').innerHTML=h;
  var min=new Date(t.getFullYear(),t.getMonth(),1), max=new Date(t.getFullYear(),t.getMonth()+6,1);
  $('cal-prev').disabled = v<=min;
  $('cal-next').disabled = v>=max;
}
function toggleCal(open){
  var c=$('cal'), f=$('date-field');
  if(open===undefined) open = c.hasAttribute('hidden');
  if(open){ if(!bk.view){var t=today0(); bk.view=new Date(t.getFullYear(),t.getMonth(),1);} renderCal(); c.removeAttribute('hidden'); f.className='date-field open'+(bk.date?'':' empty'); }
  else { c.setAttribute('hidden',''); f.className='date-field'+(bk.date?'':' empty'); }
}
function pickDay(d){
  bk.date=new Date(bk.view.getFullYear(),bk.view.getMonth(),d);
  $('date-text').innerHTML=fmtDate(bk.date);
  toggleCal(false);
  setDone('step-date',true);
  /* a new date keeps the option but asks for the time again */
  bk.time=null;
  renderOpts(); show('step-option',true);
  if(bk.opt!==null){ renderTimes(); show('step-time',true); setDone('step-time',false); }
  show('step-pax',false); show('total',false);
  update();
}

/* ---------- options ---------- */
function renderOpts(){
  var h='';
  for(var i=0;i<OPTIONS.length;i++){
    var o=OPTIONS[i], sel=bk.opt===i;
    h+='<button type="button" role="radio" aria-checked="'+sel+'" class="opt'+(sel?' sel':'')+'" data-opt="'+i+'">'+
       '<div class="opt-row"><span class="radio"></span><span class="opt-name">'+o.name+'</span><span class="opt-price">החל מ-<b>'+money(o.from)+'</b></span></div>'+
       '<div class="opt-desc"><p>'+o.desc.join('</p><p>')+'</p></div></button>';
  }
  $('opts').innerHTML=h;
}
function pickOpt(i){
  var changed = bk.opt!==i;
  bk.opt=i; renderOpts(); setDone('step-option',true);
  if(changed){ bk.time=null; setDone('step-time',false); }
  renderTimes(); show('step-time',true);
  if(!bk.time){ show('step-pax',false); show('total',false); }
  else { renderPax(); }
  update();
}

/* ---------- time ---------- */
function renderTimes(){
  var ts=OPTIONS[bk.opt].times, h='';
  for(var i=0;i<ts.length;i++){
    var sel = bk.time===ts[i];
    h+='<button type="button" class="btn btn-secondary btn-sm time'+(sel?' sel':'')+'" data-time="'+ts[i]+'">'+ts[i]+'</button>';
  }
  $('times').innerHTML=h;
}
function pickTime(t){
  bk.time=t; renderTimes(); setDone('step-time',true);
  if(totalTickets()===0) bk.pax.adult=1;     /* sensible default: 1 adult */
  renderPax(); show('step-pax',true); show('total',true);
  update();
}

/* ---------- participants ---------- */
function renderPax(){
  var h='';
  for(var i=0;i<PAX.length;i++){
    var p=PAX[i], n=bk.pax[p.key];
    h+='<div class="pax-row"><div><b>'+p.label+' ('+p.ages+')</b><small>'+p.unit+'</small><div class="pp">'+money(priceFor(p.key))+' לכרטיס</div></div>'+
       '<div class="stepper">'+
         '<button type="button" class="btn btn-secondary btn-icon btn-xs" data-pax="'+p.key+'" data-d="-1" aria-label="הפחתת '+p.unit+'"'+(n<=0?' disabled':'')+'>'+
           '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12"/></svg></button>'+
         '<output>'+n+'</output>'+
         '<button type="button" class="btn btn-secondary btn-icon btn-xs" data-pax="'+p.key+'" data-d="1" aria-label="הוספת '+p.unit+'"'+(totalTickets()>=MAX_TICKETS?' disabled':'')+'>'+
           '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12M12 6v12"/></svg></button>'+
       '</div></div>';
  }
  $('pax').innerHTML=h;
}
function changePax(key,d){
  var n=bk.pax[key]+d;
  if(n<0 || (d>0 && totalTickets()>=MAX_TICKETS)) return;
  bk.pax[key]=n; renderPax(); update();
}

/* ---------- totals + sidebar summary ---------- */
function update(){
  show('added',false);
  var kids = bk.pax.infant+bk.pax.child;
  var invalid = kids>0 && bk.pax.adult===0;
  show('pax-error', invalid && bk.time);
  var ready = bk.date && bk.opt!==null && bk.time && totalTickets()>0 && !invalid;
  setDone('step-pax', !!ready);
  $('total-sum').innerHTML = money(totalSum());
  $('add-cart').disabled = !ready;
  $('add-cart').innerHTML = 'הוסף לעגלה';

  var s='';
  if(bk.date) s+='<div>תאריך: <b>'+fmtDate(bk.date)+'</b></div>';
  if(bk.opt!==null) s+='<div>'+OPTIONS[bk.opt].name+'</div>';
  if(bk.time) s+='<div>שעה: <b>'+bk.time+'</b></div>';
  if(bk.time && totalTickets()>0){
    var parts=[]; for(var i=0;i<PAX.length;i++){ var n=bk.pax[PAX[i].key]; if(n) parts.push(n+' '+PAX[i].label); }
    s+='<div>משתתפים: <b>'+parts.join(', ')+'</b></div>';
    s+='<div class="pc-total"><span>סה״כ</span><span>'+money(totalSum())+'</span></div>';
  }
  $('pc-summary').innerHTML=s; show('pc-summary', !!s);
}

function addToCart(){
  cartAdd();
  var parts=[]; for(var i=0;i<PAX.length;i++){ var n=bk.pax[PAX[i].key]; if(n) parts.push(n+' '+PAX[i].label); }
  $('added-sum').innerHTML =
    '<h4>פריז: כרטיס כניסה מלא לארמון ולגני ורסאי</h4>'+
    '<div class="as-row"><span>תאריך</span><b>'+fmtDate(bk.date)+'</b></div>'+
    '<div class="as-row"><span>שעת כניסה</span><b>'+bk.time+'</b></div>'+
    '<div class="as-row"><span>סוג כרטיס</span><b>'+OPTIONS[bk.opt].name+'</b></div>'+
    '<div class="as-row"><span>משתתפים</span><b>'+parts.join(', ')+'</b></div>'+
    '<div class="as-row as-total"><span>סה״כ</span><b>'+money(totalSum())+'</b></div>';
  $('booking').setAttribute('hidden','');
  $('added').removeAttribute('hidden');
  var y=$('added').getBoundingClientRect().top+window.pageYOffset-100;
  window.scrollTo({top:y,behavior:'smooth'});
}

function initAttraction(){
  $('ic-pop').innerHTML = ICON.fire;
  var st=''; for(var i=0;i<5;i++) st+=ICON.star; $('at-stars').innerHTML=st;
  $('sec-similar').innerHTML = sectionShell('t-similar','חוויות ואטרקציות דומות',expCards(SIMILAR));
  $('date-field').className='date-field empty';

  $('date-field').onclick=function(e){ e.stopPropagation(); toggleCal(); };
  $('cal').onclick=function(e){ e.stopPropagation(); var el=e.target; while(el && el!==this){ if(el.getAttribute && el.getAttribute('data-day')){ pickDay(+el.getAttribute('data-day')); return; } el=el.parentNode; } };
  $('cal-prev').onclick=function(){ bk.view=new Date(bk.view.getFullYear(),bk.view.getMonth()-1,1); renderCal(); };
  $('cal-next').onclick=function(){ bk.view=new Date(bk.view.getFullYear(),bk.view.getMonth()+1,1); renderCal(); };
  $('add-cart').onclick=addToCart;
  $('keep-shopping').onclick=function(){
    var y=$('sec-similar').getBoundingClientRect().top+window.pageYOffset-84;
    window.scrollTo({top:y,behavior:'smooth'});
  };
  function syncSticky(){
    var top=$('pc-top').getBoundingClientRect().bottom;
    var hasSel=!$('pc-summary').hasAttribute('hidden');
    $('pc-sticky').className = 'price-card sticky' + ((top>70 && !hasSel) ? ' off' : '');
  }
  window.addEventListener('scroll',syncSticky); window.addEventListener('hashchange',function(){setTimeout(syncSticky,30);});
  document.addEventListener('click',function(){ if(!$('cal').hasAttribute('hidden')) toggleCal(false); });

  document.getElementById('page-versailles').addEventListener('click',function(e){
    var el=e.target;
    while(el && el!==this){
      if(el.getAttribute('data-day') && el.parentNode.id==='cal-days'){ pickDay(+el.getAttribute('data-day')); return; }
      if(el.getAttribute('data-opt')!==null){ pickOpt(+el.getAttribute('data-opt')); return; }
      if(el.getAttribute('data-time')){ pickTime(el.getAttribute('data-time')); return; }
      if(el.getAttribute('data-pax')){ changePax(el.getAttribute('data-pax'), +el.getAttribute('data-d')); return; }
      if(el.hasAttribute('data-goto-booking')){
        var y=$('booking').getBoundingClientRect().top+window.pageYOffset-84;
        window.scrollTo({top:y,behavior:'smooth'});
        if(!bk.date) setTimeout(function(){toggleCal(true);},450);
        return;
      }
      el=el.parentNode;
    }
  });
}


/* =========================================================
   CART DRAWER (ES5)
   ========================================================= */
var CART = [];
var cartSeq = 0;
var TRASH = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 2C15.1046 2 16 2.89543 16 4H19C19.5523 4 20 4.44772 20 5V8C20 8.55228 19.5523 9 19 9V20C19 21.1046 18.1046 22 17 22H7C5.89543 22 5 21.1046 5 20V9C4.44772 9 4 8.55228 4 8V5C4 4.44772 4.44772 4 5 4H8C8 2.89543 8.89543 2 10 2H14ZM18 9H6V20C6 20.5523 6.44772 21 7 21H17C17.5523 21 18 20.5523 18 20V9ZM10 11V19H9V11H10ZM15 11V19H14V11H15ZM19 5H5V8H19V5ZM14 3H10C9.44772 3 9 3.44772 9 4H15C15 3.44772 14.5523 3 14 3Z"/></svg>';

function itemTotal(it){ return it.pax.adult*OPTIONS[it.opt].adult; }
function itemTickets(it){ return it.pax.adult+it.pax.infant+it.pax.child; }

function cartAdd(){
  CART.push({
    id: ++cartSeq,
    title: 'פריז: כרטיס כניסה מלא לארמון ולגני ורסאי',
    loc: 'פריז',
    img: 'https://media.bridgify.io/images/a792f750-eb2e-400a-9def-b249593f4c27/w640q75/c8b986a122ee2c9a.webp',
    date: fmtDate(bk.date), time: bk.time, opt: bk.opt,
    pax: {adult:bk.pax.adult, infant:bk.pax.infant, child:bk.pax.child}
  });
  renderCart();
}

function renderCart(){
  renderCartPage();
  var b=$('cart-badge');
  if(CART.length){ b.innerHTML=CART.length; b.removeAttribute('hidden'); } else { b.setAttribute('hidden',''); }
  $('cd-count').innerHTML = CART.length===1 ? '1 פריט' : CART.length+' פריטים';

  if(!CART.length){
    $('cd-body').innerHTML =
      '<div class="cd-empty">'+
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/></svg>'+
        '<b>העגלה שלך ריקה</b><p>זה הזמן למצוא את החוויה הבאה שלך</p>'+
        '<button class="btn btn-secondary" data-cart-close>להמשך גלישה</button></div>';
    show('cd-foot',false);
    return;
  }

  var h='', sum=0;
  for(var i=0;i<CART.length;i++){
    var it=CART[i], t=itemTotal(it); sum+=t;
    var kids=it.pax.infant+it.pax.child, tickets=itemTickets(it);
    var rows='';
    for(var k=0;k<PAX.length;k++){
      var p=PAX[k], n=it.pax[p.key];
      var minOff = n<=0 || tickets<=1 || (p.key==='adult' && n<=1 && kids>0);
      var plusOff = tickets>=MAX_TICKETS;
      rows+='<div class="cd-pax"><span>'+p.label+' <small>('+p.ages+')</small></span>'+
        '<div class="stepper sm">'+
          '<button type="button" class="btn btn-secondary btn-icon btn-xs" data-ci="'+it.id+'" data-ck="'+p.key+'" data-cd="-1" aria-label="הפחתת '+p.unit+'"'+(minOff?' disabled':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12"/></svg></button>'+
          '<output>'+n+'</output>'+
          '<button type="button" class="btn btn-secondary btn-icon btn-xs" data-ci="'+it.id+'" data-ck="'+p.key+'" data-cd="1" aria-label="הוספת '+p.unit+'"'+(plusOff?' disabled':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12M12 6v12"/></svg></button>'+
        '</div></div>';
    }
    h+='<article class="cd-item">'+
        '<div class="cd-top">'+
          '<img src="'+it.img+'" alt="">'+
          '<div class="cd-info">'+
            '<div class="cd-row"><h4>'+it.title+'</h4><b class="cd-price">'+money(t)+'</b></div>'+
            '<div class="cd-meta">'+ICON.pin+it.loc+'</div>'+
            '<div class="cd-meta">'+
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'+it.date+
              '<span class="dot">•</span>'+
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'+it.time+
            '</div>'+
            '<div class="cd-opt">'+OPTIONS[it.opt].name+'</div>'+
          '</div>'+
        '</div>'+
        '<div class="cd-paxbox">'+rows+'</div>'+
        '<div class="cd-bottom">'+
          '<span class="cd-warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.3h.01"/></svg>פעילות זו אינה ניתנת להחזר</span>'+
          '<button type="button" class="cd-remove" data-remove="'+it.id+'">'+TRASH+'הסר</button>'+
        '</div>'+
      '</article>';
  }
  $('cd-body').innerHTML=h;
  $('cd-sum').innerHTML=money(sum);
  show('cd-foot',true);
}

function cartFind(id){ for(var i=0;i<CART.length;i++) if(CART[i].id===id) return i; return -1; }

function openCart(){
  renderCart();
  $('cart-drawer').className='cart-drawer open';
  $('cart-overlay').className='cart-overlay open';
  document.body.style.overflow='hidden';
}
function closeCart(){
  $('cart-drawer').className='cart-drawer';
  $('cart-overlay').className='cart-overlay';
  document.body.style.overflow='';
}

function initCart(){
  $('cart-btn').onclick=function(e){ e.preventDefault(); openCart(); };
  $('cart-overlay').onclick=closeCart;
  $('cd-close').onclick=closeCart;
  $('cd-checkout').onclick=function(){ closeCart(); location.hash='#cart'; };
  $('go-cart').onclick=function(){ location.hash='#cart'; };   /* straight to checkout step 1 */
  document.addEventListener('keydown',function(e){ if(e.keyCode===27) closeCart(); });

  $('cd-body').onclick=function(e){
    var el=e.target;
    while(el && el!==this){
      if(el.hasAttribute('data-cart-close')){ closeCart(); return; }
      if(el.getAttribute('data-remove')){
        var idx=cartFind(+el.getAttribute('data-remove'));
        if(idx>-1){ CART.splice(idx,1); renderCart(); toast('הפריט הוסר מהעגלה'); }
        return;
      }
      if(el.getAttribute('data-ci') && !el.disabled){
        var it=CART[cartFind(+el.getAttribute('data-ci'))];
        it.pax[el.getAttribute('data-ck')] += +el.getAttribute('data-cd');
        renderCart();
        return;
      }
      el=el.parentNode;
    }
  };
  renderCart();
}


/* =========================================================
   CART PAGE (ES5) — shares CART with the drawer
   ========================================================= */
function paxStepper(it,p,small){
  var n=it.pax[p.key], kids=it.pax.infant+it.pax.child, tickets=itemTickets(it);
  var minOff = n<=0 || tickets<=1 || (p.key==='adult' && n<=1 && kids>0);
  var plusOff = tickets>=MAX_TICKETS;
  return '<div class="stepper sm">'+
    '<button type="button" class="btn btn-secondary btn-icon btn-xs" data-ci="'+it.id+'" data-ck="'+p.key+'" data-cd="-1" aria-label="הפחתת '+p.unit+'"'+(minOff?' disabled':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12"/></svg></button>'+
    '<output>'+n+'</output>'+
    '<button type="button" class="btn btn-secondary btn-icon btn-xs" data-ci="'+it.id+'" data-ck="'+p.key+'" data-cd="1" aria-label="הוספת '+p.unit+'"'+(plusOff?' disabled':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12M12 6v12"/></svg></button>'+
  '</div>';
}

function renderCartPage(){
  var box=$('cp-items'); if(!box) return;
  if(!CART.length){
    box.className='';
    box.innerHTML='<div class="cp-empty">'+
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/></svg>'+
      '<b>העגלה שלך ריקה</b><p>זה הזמן למצוא את החוויה הבאה שלך</p>'+
      '<a class="btn btn-primary" href="#home">לחיפוש חוויות</a></div>';
    $('cp-items').parentNode.className='cp-grid empty';
    $('cp-side').setAttribute('hidden','');
    return;
  }
  $('cp-items').parentNode.className='cp-grid';
  $('cp-side').removeAttribute('hidden');

  var h='', sum=0;
  for(var i=0;i<CART.length;i++){
    var it=CART[i], t=itemTotal(it); sum+=t;
    var pax='';
    for(var k=0;k<PAX.length;k++){
      var p=PAX[k];
      pax+='<div class="cp-pax"><div>'+p.unit+'<small>'+money(priceFor2(it,p.key))+' לכרטיס</small></div>'+paxStepper(it,p)+'</div>';
    }
    h+='<article class="cp-item">'+
      '<div class="cp-main">'+
        '<div class="cp-top">'+
          '<img src="'+it.img+'" alt="">'+
          '<div class="cp-info">'+
            '<h3>'+it.title+'</h3>'+
            '<div class="cp-line"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>'+it.date+
              '<span class="final"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19zm1 8h-2v6.5h2V10.5zM12 6.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z"/></svg>המועד סופי'+
              '<span class="tip">התאריך והשעה שנבחרו סופיים ולא ניתן לשנות אותם לאחר ההזמנה</span></span></div>'+
            '<div class="cp-line"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'+it.time+'</div>'+
            '<div class="cp-line">'+ICON.pin.replace('stroke-width="2"','stroke-width="1.7"')+it.loc+'</div>'+
            '<div class="cp-cancel"><b>דמי ביטול:</b>פעילות זו אינה ניתנת להחזר</div>'+
          '</div>'+
        '</div>'+
        '<button type="button" class="cd-remove cp-remove" data-remove="'+it.id+'">'+TRASH+'הסר</button>'+
      '</div>'+
      '<div class="cp-prices">'+pax+
        '<div class="cp-ptotal"><span>מחיר כולל</span><b>'+money(t)+'</b></div>'+
      '</div>'+
    '</article>';
  }
  box.innerHTML=h;
  $('cp-sum').innerHTML=money(sum);
  $('cp-count').innerHTML = CART.length===1 ? '1 פריט' : CART.length+' פריטים';
}
function priceFor2(it,key){ return key==='adult' ? OPTIONS[it.opt].adult : 0; }

function initCartPage(){
  $('cp-coupon-link').onclick=function(){
    var f=$('cp-coupon'), open=f.hasAttribute('hidden');
    if(open){ f.removeAttribute('hidden'); this.className='cp-coupon-link open'; $('cp-coupon-input').focus(); }
    else { f.setAttribute('hidden',''); this.className='cp-coupon-link'; show('cp-coupon-msg',false); }
  };
  $('cp-coupon').onsubmit=function(e){
    e.preventDefault();
    var v=$('cp-coupon-input').value.replace(/^\s+|\s+$/g,'');
    $('cp-coupon-msg').innerHTML = v ? 'קוד הקופון אינו תקף' : 'יש להזין קוד קופון';
    show('cp-coupon-msg',true);
  };
  $('cp-checkout').onclick=function(){ location.hash='#details'; };

  $('cp-items').onclick=function(e){
    var el=e.target;
    while(el && el!==this){
      if(el.getAttribute('data-remove')){
        var idx=cartFind(+el.getAttribute('data-remove'));
        if(idx>-1){ CART.splice(idx,1); renderCart(); toast('הפריט הוסר מהעגלה'); }
        return;
      }
      if(el.getAttribute('data-ci') && !el.disabled){
        var it=CART[cartFind(+el.getAttribute('data-ci'))];
        it.pax[el.getAttribute('data-ck')] += +el.getAttribute('data-cd');
        renderCart();
        return;
      }
      el=el.parentNode;
    }
  };
  renderCartPage();
}


/* =========================================================
   DETAILS PAGE (ES5)
   ========================================================= */
var COUNTRIES = [
  ['IL','🇮🇱','Israel','+972'],['US','🇺🇸','United States','+1'],['GB','🇬🇧','United Kingdom','+44'],['FR','🇫🇷','France','+33'],
  ['DE','🇩🇪','Germany','+49'],['IT','🇮🇹','Italy','+39'],['ES','🇪🇸','Spain','+34'],['NL','🇳🇱','Netherlands','+31'],
  ['BE','🇧🇪','Belgium','+32'],['CH','🇨🇭','Switzerland','+41'],['AT','🇦🇹','Austria','+43'],['PT','🇵🇹','Portugal','+351'],
  ['GR','🇬🇷','Greece','+30'],['CY','🇨🇾','Cyprus','+357'],['CZ','🇨🇿','Czechia','+420'],['HU','🇭🇺','Hungary','+36'],
  ['PL','🇵🇱','Poland','+48'],['RO','🇷🇴','Romania','+40'],['BG','🇧🇬','Bulgaria','+359'],['HR','🇭🇷','Croatia','+385'],
  ['IE','🇮🇪','Ireland','+353'],['DK','🇩🇰','Denmark','+45'],['SE','🇸🇪','Sweden','+46'],['NO','🇳🇴','Norway','+47'],
  ['FI','🇫🇮','Finland','+358'],['CA','🇨🇦','Canada','+1'],['AU','🇦🇺','Australia','+61'],['AE','🇦🇪','United Arab Emirates','+971'],
  ['TH','🇹🇭','Thailand','+66'],['GE','🇬🇪','Georgia','+995'],['TR','🇹🇷','Türkiye','+90'],['RU','🇷🇺','Russia','+7'],
  ['UA','🇺🇦','Ukraine','+380'],['AR','🇦🇷','Argentina','+54'],['BR','🇧🇷','Brazil','+55'],['MX','🇲🇽','Mexico','+52']
];

var RULES = {
  en:    {re:/^[A-Za-z][A-Za-z0-9 .,'\-\/]*$/, empty:'שדה חובה', bad:'יש להזין באותיות באנגלית בלבד'},
  email: {re:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,   empty:'שדה חובה', bad:'כתובת האימייל אינה תקינה'},
  phone: {re:/^0?\d{7,10}$/,                    empty:'שדה חובה', bad:'מספר הטלפון אינו תקין'},
  zip:   {re:/^[A-Za-z0-9 \-]{3,10}$/,          empty:'שדה חובה', bad:'המיקוד אינו תקין'}
};

function validateField(inp){
  var r=RULES[inp.getAttribute('data-rule')], v=inp.value.replace(/^\s+|\s+$/g,'');
  var fld=inp.parentNode.className.indexOf('phone')>-1 ? inp.parentNode.parentNode : inp.parentNode;
  if(!v && inp.hasAttribute('data-optional')){ var f0=inp.parentNode; f0.className='fld'; f0.querySelector('.err').innerHTML=''; return true; }
  var test = inp.getAttribute('data-rule')==='phone' ? v.replace(/[\s\-]/g,'') : v;
  var msg = !v ? r.empty : (!r.re.test(test) ? r.bad : '');
  fld.className = 'fld ' + (msg ? 'bad' : 'ok');
  fld.querySelector('.err').innerHTML = msg;
  return !msg;
}

function renderDetails(){
  var h='', sum=0, lines='';
  for(var i=0;i<CART.length;i++){
    var it=CART[i], t=itemTotal(it); sum+=t;
    var parts=[]; for(var k=0;k<PAX.length;k++){ var n=it.pax[PAX[k].key]; if(n) parts.push(n+' '+PAX[k].label); }
    h+='<div class="dt-item"><img src="'+it.img+'" alt="">'+
       '<div class="di"><b>'+it.title+'</b><small>'+it.date+' • '+it.time+' • '+parts.join(', ')+'</small></div>'+
       '<span class="dp">'+money(t)+'</span></div>';
    lines+='<div><span>'+it.title.split(':')[0]+' · '+it.date+'</span><span>'+money(t)+'</span></div>';
  }
  $('dt-items').innerHTML=h;
  $('dt-sum').innerHTML=money(sum);
  $('dt-count').innerHTML = CART.length===1 ? '1 פריט' : CART.length+' פריטים';
  $('dt-sum-lines').innerHTML=lines;
}

function initDetails(){
  /* custom dropdowns with real flag images (emoji flags don't render on Windows) */
  ddCountry = makeDD($('dd-country'),'country','IL',function(v){ ddCode.set(v); });
  ddCode    = makeDD($('dd-code'),'code','IL',null);

  var inputs=document.querySelectorAll('#dt-form [data-rule]');
  for(var j=0;j<inputs.length;j++){
    inputs[j].onblur=function(){ if(this.value) validateField(this); };
    inputs[j].oninput=function(){ var f=this.parentNode.className.indexOf('phone')>-1?this.parentNode.parentNode:this.parentNode; if(f.className.indexOf('bad')>-1) validateField(this); };
  }
  $('f-terms').onchange=function(){ if(this.checked){ $('terms-row').className='terms'; $('terms-err').innerHTML=''; } };

  $('dt-form').onsubmit=function(e){
    e.preventDefault();
    var first=null, ok=true;
    for(var k=0;k<inputs.length;k++){ if(!validateField(inputs[k])){ ok=false; if(!first) first=inputs[k]; } }
    if(!$('f-terms').checked){
      ok=false; $('terms-row').className='terms bad';
      $('terms-err').innerHTML='יש לאשר את התנאים כדי להמשיך';
      if(!first) first=$('f-terms');
    }
    if(!ok){
      var y=(first.type==='checkbox'?$('terms-row'):first).getBoundingClientRect().top+window.pageYOffset-140;
      window.scrollTo({top:y,behavior:'smooth'});
      if(first.type!=='checkbox') setTimeout(function(){first.focus();},350);
      return false;
    }
    capturePayer(); location.hash='#payment';
    return false;
  };
}


/* ---------- flag dropdown (ES5) ---------- */
var ddCountry, ddCode, ddOpen=null;
function flagImg(cc){ return '<img class="flag" src="https://flagcdn.com/w40/'+cc.toLowerCase()+'.png" alt="" width="20" height="15">'; }
function countryBy(cc){ for(var i=0;i<COUNTRIES.length;i++) if(COUNTRIES[i][0]===cc) return COUNTRIES[i]; return COUNTRIES[0]; }
function ltr(t){ return '\u2066'+t+'\u2069'; }   /* keep "+972" from flipping to "972+" in RTL */
function ddLabel(kind,c){ return kind==='code' ? ltr(c[3]) : c[2]; }

function makeDD(root,kind,val,onChange){
  var api={value:val};
  var list='';
  if(kind==='country') list+='<div class="dd-search"><input type="text" placeholder="חיפוש מדינה" autocomplete="off"></div>';
  list+='<ul class="dd-list" role="listbox">';
  for(var i=0;i<COUNTRIES.length;i++){
    var c=COUNTRIES[i];
    list+='<li role="option" data-v="'+c[0]+'" data-q="'+c[2].toLowerCase()+'">'+flagImg(c[0])+
      '<span class="dd-name">'+(kind==='code' ? c[2]+' <span class="dd-dim">'+ltr(c[3])+'</span>' : c[2])+'</span></li>';
  }
  list+='</ul>';
  root.innerHTML='<button type="button" class="dd-btn" aria-haspopup="listbox"><span class="dd-cur"></span></button><div class="dd-pop" hidden>'+list+'</div>';
  var btn=root.querySelector('.dd-btn'), pop=root.querySelector('.dd-pop'), search=root.querySelector('.dd-search input');

  api.set=function(v){
    api.value=v; var c=countryBy(v);
    root.querySelector('.dd-cur').innerHTML=flagImg(c[0])+'<span>'+ddLabel(kind,c)+'</span>';
    var lis=root.querySelectorAll('li'); for(var k=0;k<lis.length;k++) lis[k].className = lis[k].getAttribute('data-v')===v ? 'sel' : '';
  };
  api.close=function(){ pop.setAttribute('hidden',''); root.className=root.className.replace(' open',''); if(ddOpen===api) ddOpen=null; };
  api.open=function(){
    if(ddOpen && ddOpen!==api) ddOpen.close();
    pop.removeAttribute('hidden'); root.className+=' open'; ddOpen=api;
    if(search){ search.value=''; filter(''); search.focus(); }
    var s=root.querySelector('li.sel'); if(s) root.querySelector('.dd-list').scrollTop = s.offsetTop-60;
  };
  function filter(q){
    q=q.toLowerCase(); var lis=root.querySelectorAll('li');
    for(var k=0;k<lis.length;k++) lis[k].style.display = lis[k].getAttribute('data-q').indexOf(q)>-1 ? '' : 'none';
  }
  if(search) search.oninput=function(){ filter(this.value); };
  btn.onclick=function(e){ e.stopPropagation(); if(pop.hasAttribute('hidden')) api.open(); else api.close(); };
  pop.onclick=function(e){
    e.stopPropagation(); var el=e.target;
    while(el && el!==pop){ if(el.getAttribute && el.getAttribute('data-v')){ api.set(el.getAttribute('data-v')); api.close(); if(onChange) onChange(api.value); return; } el=el.parentNode; }
  };
  api.set(val);
  return api;
}
document.addEventListener('click',function(){ if(ddOpen) ddOpen.close(); });
document.addEventListener('keydown',function(e){ if(e.keyCode===27 && ddOpen) ddOpen.close(); });


/* =========================================================
   PAYMENT PAGE (ES5)
   ========================================================= */
var PAYER = null;
var PAY = {method:null, vouchers:[]};    /* vouchers: [{code, amount}] */
var DEMO_VOUCHER_BALANCE = 100;           /* prototype: every valid code holds ₪100 */

function cartSum(){ var s=0; for(var i=0;i<CART.length;i++) s+=itemTotal(CART[i]); return Math.round(s*10)/10; }
function voucherSum(){ var s=0; for(var i=0;i<PAY.vouchers.length;i++) s+=PAY.vouchers[i].amount; return Math.round(s*10)/10; }
function dueSum(){ return Math.max(0, Math.round((cartSum()-voucherSum())*10)/10); }

function capturePayer(){
  var c=countryBy(ddCountry.value), k=countryBy(ddCode.value);
  PAYER={
    name: $('f-first').value+' '+$('f-last').value,
    email: $('f-email').value,
    phone: ltr(k[3]+' '+$('f-phone').value),
    country: c[2],
    address: $('f-addr').value+', '+$('f-city').value+($('f-zip').value?' '+$('f-zip').value:'')
  };
}

function renderPayment(){
  var h='';
  for(var i=0;i<CART.length;i++){
    var it=CART[i], o=OPTIONS[it.opt], lines='';
    for(var k=0;k<PAX.length;k++){
      var n=it.pax[PAX[k].key]; if(!n) continue;
      var pp = PAX[k].key==='adult' ? o.adult : 0;
      lines+='<div><span>'+n+' × '+PAX[k].unit+' ('+money(pp)+')</span><span>'+money(n*pp)+'</span></div>';
    }
    h+='<div class="py-item"><img src="'+it.img+'" alt=""><div class="pi">'+
        '<h3>'+it.title+'</h3>'+
        '<dl class="py-facts">'+
          '<dt><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>תאריך</dt><dd>'+it.date+'</dd>'+
          '<dt><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>שעת כניסה</dt><dd>'+it.time+'</dd>'+
          '<dt>'+ICON.pin+'מיקום</dt><dd>ארמון ורסאי, פריז</dd>'+
          '<dt><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V6H3z"/></svg>סוג כרטיס</dt><dd>'+o.name+'</dd>'+
        '</dl>'+
        '<div class="py-lines">'+lines+'<div class="t"><span>סה״כ לפריט</span><span>'+money(itemTotal(it))+'</span></div></div>'+
        '<div class="py-nr"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.3h.01"/></svg>פעילות זו אינה ניתנת להחזר · השובר יישלח למייל</div>'+
      '</div></div>';
  }
  $('py-items').innerHTML=h;

  var p=PAYER||{};
  $('py-payer').innerHTML=
    '<div><span>שם מלא</span><b>'+(p.name||'')+'</b></div>'+
    '<div><span>אימייל (לכאן יישלחו השוברים)</span><b dir="ltr">'+(p.email||'')+'</b></div>'+
    '<div><span>טלפון</span><b>'+(p.phone||'')+'</b></div>'+
    '<div><span>כתובת</span><b>'+(p.address||'')+', '+(p.country||'')+'</b></div>';
  renderPaySummary();
}

function renderPaySummary(){
  var s='';
  for(var i=0;i<CART.length;i++) s+='<div class="r"><span>'+CART[i].title.split(':')[0]+' · '+CART[i].date+'</span><span>'+money(itemTotal(CART[i]))+'</span></div>';
  for(var j=0;j<PAY.vouchers.length;j++) s+='<div class="r paid"><span>שובר BUYME ···'+PAY.vouchers[j].code.slice(-4)+'</span><span>−'+money(PAY.vouchers[j].amount)+'</span></div>';
  s+='<div class="r due"><span>נותר לתשלום</span><b>'+money(dueSum())+'</b></div>';
  $('py-sum').innerHTML=s;

  var chips='';
  for(var v=0;v<PAY.vouchers.length;v++) chips+='<div class="bm-chip"><span>שובר ···'+PAY.vouchers[v].code.slice(-4)+' · <b>מומש '+money(PAY.vouchers[v].amount)+'</b></span><button type="button" class="x" data-unv="'+v+'">ביטול</button></div>';
  $('bm-applied').innerHTML=chips;

  var due=dueSum();
  $('py-submit').innerHTML = due===0 && PAY.vouchers.length ? 'אישור ההזמנה' : 'לתשלום '+money(due);
}

function pickMethod(m){
  PAY.method=m;
  $('pm-buyme').className='pm'+(m==='buyme'?' sel':'');
  $('pm-card').className='pm'+(m==='card'?' sel':'');
  $('pm-err').innerHTML='';
  if(m==='buyme') setTimeout(function(){ $('bm-code').focus(); },50);
}

function applyVoucher(){
  var code=$('bm-code').value.replace(/\s/g,''), fld=$('bm-code').parentNode.parentNode;
  var msg='';
  if(!code) msg='יש להזין את קוד השובר';
  else if(!/^\d{6,16}$/.test(code)) msg='קוד השובר אינו תקין';
  else { for(var i=0;i<PAY.vouchers.length;i++) if(PAY.vouchers[i].code===code) msg='השובר הזה כבר מומש בהזמנה'; }
  if(!msg && dueSum()===0) msg='הסכום כבר שולם במלואו';
  if(msg){ fld.className='fld bad'; $('bm-err').innerHTML=msg; return; }
  fld.className='fld'; $('bm-err').innerHTML='';
  PAY.vouchers.push({code:code, amount:Math.min(DEMO_VOUCHER_BALANCE, dueSum())});
  $('bm-code').value='';
  renderPaySummary();
  toast('השובר מומש בהצלחה');
}

function initPayment(){
  $('page-payment').addEventListener('click',function(e){
    var el=e.target;
    while(el && el!==this){
      if(el.getAttribute('data-pm')){ pickMethod(el.getAttribute('data-pm')); return; }
      if(el.getAttribute('data-unv')!==null && el.getAttribute('data-unv')!==undefined && el.hasAttribute('data-unv')){
        PAY.vouchers.splice(+el.getAttribute('data-unv'),1); renderPaySummary(); return;
      }
      el=el.parentNode;
    }
  });
  $('bm-apply').onclick=applyVoucher;
  $('bm-code').onkeydown=function(e){ if(e.keyCode===13){ e.preventDefault(); applyVoucher(); } };
  $('py-submit').onclick=function(){
    var due=dueSum();
    if(due===0 && PAY.vouchers.length){ placeOrder('buyme'); return; }
    if(PAY.method!=='card'){
      $('pm-err').innerHTML = PAY.vouchers.length ? 'נותרה יתרה לתשלום – בחרו כרטיס אשראי להשלמת התשלום' : 'יש לבחור אמצעי תשלום';
      var y=$('pm-buyme').getBoundingClientRect().top+window.pageYOffset-160; window.scrollTo({top:y,behavior:'smooth'});
      return;
    }
    openSecurePay();
  };
}

var SHOWS = [{"city": "בפריז", "items": [["פריז", "beabadoobee", "", "30 נוב׳ 2026", "20:00", "512.6", "1440842e-1915-4b74-bfd9-baab106725ca/w640q75/a4871abd83d18e24.webp"], ["פריז", "ביבדובי", "beabadoobee", "30 נוב׳ 2026", "20:00", "601.9", "ff0b8acc-1781-4db6-abe5-a34f1578d96d/w640q75/aa6075067fc5689b.webp"], ["פריז", "Thirty Seconds To Mars", "", "26 אפר׳ 2027", "20:00", "481.5", "2bbec21a-d0ed-44a3-9932-7343f464a47a/w640q75/01412202b5026ba9.webp"], ["פריז", "Weezer", "", "25 מאי 2027", "20:00", "481.5", "3b1671e4-6880-480e-8b81-e928e53d7bf8/w640q75/9bad804e1236fb5d.webp"], ["פריז", "בריאן אדמס", "Bryan Adams", "3 דצמ׳ 2026", "19:30", "722.3", "27e0f527-adee-4fe9-bfec-5a9a78546ee4/w640q75/9bad804e1236fb5d.webp"], ["פריז", "Role Model", "", "19 פבר׳ 2027", "20:00", "722.3", "45014107-04a8-4e73-b667-0173191831f9/w640q75/aa6075067fc5689b.webp"], ["פריז", "אנדרה ריו", "Andre Rieu", "19 פבר׳ 2027", "19:30", "722.3", "58ba113e-30f5-4faf-91ff-6e27fb291c65/w640q75/9bad804e1236fb5d.webp"]]}, {"city": "בלונדון", "items": [["לונדון", "ABBA Voyage", "", "19 נוב׳ 2026", "19:45", "299.8", "f9c5bb38-9c6c-48a1-98f6-a46a15f2c24e/w640q75/e3747dbdb1cb5406.webp"], ["לונדון", "ABBA Voyage", "", "22 נוב׳ 2026", "18:00", "300.2", "bfe4d547-8f47-4aca-b703-8aed4a0650ef/w640q75/a4871abd83d18e24.webp"], ["לונדון", "ABBA Voyage", "", "25 נוב׳ 2026", "19:45", "299.8", "e1f44a77-2b76-4df7-81b2-a7d919fce0f9/w640q75/aa6075067fc5689b.webp"], ["לונדון", "ABBA Voyage", "", "26 נוב׳ 2026", "19:45", "264.5", "5c1aecc8-0651-4d7b-9b28-c8f2a60ae046/w640q75/6eaab6627f65ef94.webp"], ["לונדון", "ABBA Voyage", "", "29 נוב׳ 2026", "18:00", "299.8", "c8abd422-c0ae-4f18-85ff-6eeced101ede/w640q75/f1e2afcf7357e73d.webp"], ["לונדון", "ABBA Voyage", "", "2 דצמ׳ 2026", "19:45", "264.5", "f43d9762-7b8e-46de-85f1-b38bbae2ac5b/w640q75/a4871abd83d18e24.webp"], ["לונדון", "ABBA Voyage", "", "3 דצמ׳ 2026", "19:45", "264.5", "26e9b95c-b7e5-4c11-b78f-82bf1f92005f/w640q75/6eaab6627f65ef94.webp"]]}, {"city": "בברלין", "items": [["ברלין", "John Summit", "", "18 פבר׳ 2027", "20:00", "329", "fd35e45b-9f09-4bbc-ac77-8e581b2c1214/w640q75/7809a2648c517cef.webp"], ["ברלין", "beabadoobee", "", "6 דצמ׳ 2026", "20:00", "552.6", "854d5e00-e1c4-4b4f-90d3-0dc09df1901a/w640q75/fe32f538f87ea2d6.webp"], ["ברלין", "ביבדובי", "beabadoobee", "6 דצמ׳ 2026", "20:00", "529.7", "a7ff1387-a458-44b5-87f0-c5cbf2ece388/w640q75/2a521d45a3d64504.webp"], ["ברלין", "Role Model", "", "11 פבר׳ 2027", "20:00", "505.6", "f27cfa5d-f185-4540-86e2-df4c6751beee/w640q75/aaaf91086cf55bea.webp"], ["ברלין", "דומיניק פייק", "Dominic Fike", "20 פבר׳ 2027", "20:00", "601.9", "0e574e37-0daa-4097-9fc5-ae5595270ab0/w640q75/7809a2648c517cef.webp"], ["ברלין", "Thirty Seconds To Mars", "", "18 אפר׳ 2027", "20:00", "650", "daff867e-e529-4909-ae0d-8614a0e26c89/w640q75/e5ba951ea7a7868d.webp"], ["ברלין", "Ashe-Berlin, Germany", "Ashe live in concert at Tempodrom, Berlin, Germany", "19 אפר׳ 2027", "20:00", "493.6", "80f46c40-d467-4594-8e79-356065e4d6b1/w640q75/7809a2648c517cef.webp"]]}, {"city": "בברצלונה", "items": [["ברצלונה", "Gracie Abrams", "", "28 מאי 2027", "21:00", "671.4", "ff7f786b-02b0-48f5-a9c0-ae67a27e7fdd/w640q75/5eca65fd604896ff.webp"], ["ברצלונה", "Karol G", "", "3 יוני 2027", "20:00", "642.8", "562af989-7063-4ff3-b6cd-005d11e0d6ea/w640q75/a4871abd83d18e24.webp"], ["ברצלונה", "Karol G-Barcelona, Spain", "Karol G live in concert at Estadi Olimpic Lluis Companys, Barcelona, Spain", "4 יוני 2027", "20:00", "651.4", "390e85b8-333a-433d-8762-22fa270b579d/w640q75/7809a2648c517cef.webp"], ["ברצלונה", "Karol G", "", "4 יוני 2027", "20:00", "563.3", "fd026963-2745-43ca-a05d-deaa3ceb5270/w640q75/6eaab6627f65ef94.webp"], ["ברצלונה", "ארוס רמזוטי", "Eros Ramazzotti", "30 אפר׳ 2028", "20:30", "481.5", "01d12918-ff66-40ab-a48d-a5c33f3cab03/w640q75/a4871abd83d18e24.webp"], ["ברצלונה", "Olivia Rodrigo & Die Spitz", "", "2 מאי 2027", "20:30", "937.3", "13a4863f-3cb3-414f-8f87-87ae053e3997/w640q75/faa1552bcdb9a2cc.webp"], ["ברצלונה", "Olivia Rodrigo-Barcelona, Spain", "Olivia Rodrigo vs Die Spitz live in concert at Palau Sant Jordi, Barcelona, Spain", "2 מאי 2027", "20:30", "946.7", "4485799f-7fe0-42b9-bd14-12be667b1bc8/w640q75/7809a2648c517cef.webp"]]}, {"city": "במדריד", "items": [["מדריד", "Muse", "", "19 ינו׳ 2027", "08:30", "630.9", "5f6f29b2-cb12-4691-96db-be65afb5c923/w640q75/7809a2648c517cef.webp"], ["מדריד", "Thirty Seconds To Mars", "", "8 אפר׳ 2027", "20:30", "529.7", "05f6c142-d432-4941-a69b-eb67252e5a2f/w640q75/9bad804e1236fb5d.webp"], ["מדריד", "Karol G", "", "24 יוני 2027", "20:00", "585.8", "fc621e31-9dc9-4051-adad-4c96994cdbe5/w640q75/60d7fa91af069d6f.webp"], ["מדריד", "Karol G-Madrid, Spain", "Karol G live in concert at Estadio Metropolitano Madrid, Madrid, Spain", "25 יוני 2027", "20:00", "606.9", "3136d0d4-e393-44e8-b105-9e9d6aee2af2/w640q75/7809a2648c517cef.webp"], ["מדריד", "Karol G", "", "25 יוני 2027", "20:00", "540.5", "8052a50b-9bac-4576-bc61-1af81406ca82/w640q75/60d7fa91af069d6f.webp"], ["מדריד", "Karol G", "", "26 יוני 2027", "20:00", "540.7", "24b23e86-041a-4929-b613-8eef8d8577e0/w640q75/e5ba951ea7a7868d.webp"], ["מדריד", "Harry Styles", "", "30 יולי 2027", "20:45", "484.4", "029c7710-e77d-4fcb-94db-a470227ec3b3/w640q75/aaaf91086cf55bea.webp"]]}, {"city": "במילאנו", "items": [["מילאנו", "דומיניק פייק", "Dominic Fike", "15 פבר׳ 2027", "20:30", "481.5", "e50ad91b-0309-4e98-bf95-964777de2ca7/w640q75/7809a2648c517cef.webp"], ["מילאנו", "Thirty Seconds To Mars", "", "11 אפר׳ 2027", "20:30", "601.9", "3db2a572-b88c-4a01-b1bd-bcecc2468ab6/w640q75/faa1552bcdb9a2cc.webp"], ["מילאנו", "Gracie Abrams-Milan, Italy", "Gracie Abrams live in concert at Unipol Dome, Milan, Italy", "23 מאי 2027", "20:00", "590.7", "f7c0bff1-90e7-47c2-9ec7-3514efe3c86e/w640q75/7809a2648c517cef.webp"], ["מילאנו", "Gracie Abrams-Milan, Italy", "Gracie Abrams live in concert at Unipol Dome, Milan, Italy", "24 מאי 2027", "20:00", "534.1", "80cb0fce-3675-4575-9ad5-49f63f4d70d0/w640q75/7809a2648c517cef.webp"], ["מילאנו", "ניקלבק", "Nickelback", "23 יוני 2027", "20:45", "601.9", "43f8edef-e9a2-4618-b542-d2665a05016a/w640q75/7809a2648c517cef.webp"], ["מילאנו", "Karol G-Milan, Italy", "Karol G live in concert at Stadio San Siro (Giuseppe Meazza), Milan, Italy", "24 יולי 2027", "20:00", "530", "8c416124-15f2-49f4-9fa1-6f8bb4f9d7ea/w640q75/7809a2648c517cef.webp"], ["מילאנו", "Il Volo-Milan, Italy", "Il Volo live in concert at Unipol Forum, Milan, Italy", "7 דצמ׳ 2026", "21:00", "700", "3bb73929-920b-4327-a5d1-459c024cf9ba/w640q75/7809a2648c517cef.webp"]]}, {"city": "בניו יורק סיטי", "items": [["ניו יורק", "Radio City Christmas Spectacular", "", "30 דצמ׳ 2026", "22:00", "332.1", "3ce57942-df08-4c38-9bda-31f8a876208a/w640q75/e17a32cdcd62a5cf.webp"], ["ניו יורק", "Pouya", "", "19 נוב׳ 2026", "19:00", "115.3", "476993f9-3cd8-4730-aacb-1cf561d016b6/w640q75/0d46cafe20179014.webp"], ["ניו יורק", "Metropolitan Opera: Medea", "", "19 נוב׳ 2026", "20:00", "227.3", "793d0c5c-ae70-422d-a7a5-a01505b43563/w640q75/faa1552bcdb9a2cc.webp"], ["ניו יורק", "Weston Estate", "", "19 נוב׳ 2026", "20:00", "303.9", "f41564ac-2300-45e1-b2a0-67ae9633fd68/w640q75/7809a2648c517cef.webp"], ["ניו יורק", "CupcakKe", "", "20 נוב׳ 2026", "20:00", "292.2", "0680cb24-2c2c-4c9d-aaa1-96a6bcdda95d/w640q75/e3747dbdb1cb5406.webp"], ["ניו יורק", "Aneesa Strings", "", "20 נוב׳ 2026", "20:00", "257.1", "172734bb-c595-4766-a364-a1ea312f2f5a/w640q75/7809a2648c517cef.webp"], ["ניו יורק", "The Birdland Big Band", "", "20 נוב׳ 2026", "17:30", "244.2", "469d6903-d878-4c83-a2d6-a81f1a84adeb/w640q75/9bad804e1236fb5d.webp"]]}, {"city": "באמסטרדם", "items": [["אמסטרדם", "Westlife-Amsterdam, Netherlands", "Westlife live in concert at Ziggo Dome, Amsterdam, Netherlands", "23 נוב׳ 2026", "20:00", "598.8", "f9fb66b6-57b2-4673-ae8d-3b6d815166f2/w640q75/7809a2648c517cef.webp"], ["אמסטרדם", "Muse-Amsterdam, Netherlands", "Muse live in concert at Ziggo Dome, Amsterdam, Netherlands", "29 נוב׳ 2026", "20:00", "647.4", "3a56db49-f005-4675-9aa6-d3257fe89559/w640q75/7809a2648c517cef.webp"], ["אמסטרדם", "ביבדובי", "beabadoobee", "3 דצמ׳ 2026", "20:00", "481.5", "ca442a4f-8caa-4585-8c91-100865006b2f/w640q75/cb05110119d3882f.webp"], ["אמסטרדם", "Role Model", "", "14 פבר׳ 2027", "20:00", "481.5", "ac8b56fb-98d8-429a-bb1c-dd400ed5cc58/w640q75/faa1552bcdb9a2cc.webp"], ["אמסטרדם", "Charli XCX", "", "22 פבר׳ 2027", "20:00", "648.9", "e4bbb13a-631d-4f72-b0ca-c075b8ba8b35/w640q75/7809a2648c517cef.webp"], ["אמסטרדם", "Teddy Swims", "", "16 מרץ 2027", "20:00", "589.2", "2b1e7692-8b05-48bb-9c2f-6160e0ff7bd4/w640q75/6eaab6627f65ef94.webp"], ["אמסטרדם", "Teddy Swims-Amsterdam, Netherlands", "Teddy Swims live in concert at Ziggo Dome, Amsterdam, Netherlands", "16 מרץ 2027", "20:00", "615", "c8a3cd74-faa1-45f1-93c8-af0fdb6b723c/w640q75/7809a2648c517cef.webp"]]}];

/* =========================================================
   SHOWS PAGE (ES5) — same card component as the home page
   ========================================================= */
var CAL_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>';
var CLOCK_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>';

/* show = [location, title, subtitle, date, time, price, img] */
function showCards(list){
  var h='';
  for(var i=0;i<list.length;i++){
    var x=list[i];
    h+='<a href="#" class="xcard" data-soon>'+
        '<div class="media"><img loading="lazy" src="'+B+x[6]+'" alt="'+esc(x[1])+'">'+
          '<span class="badge">'+ICON.fire+'פופולרי</span>'+
          '<span class="btn btn-secondary book" role="button" data-soon>הזמינו עכשיו</span>'+
          '<button class="fav" aria-label="אהבתי"><svg viewBox="0 0 30 30"><use href="#ic-like" xlink:href="#ic-like"></use></svg></button></div>'+
        '<div class="body">'+
          '<div class="loc">'+ICON.pin+esc(x[0])+'</div>'+
          '<h3>'+esc(x[1])+'</h3>'+
          (x[2]?'<div class="sub" dir="auto">'+esc(x[2])+'</div>':'')+
          '<div class="when">'+CAL_ICON+x[3]+'<span class="sep"></span>'+CLOCK_ICON+x[4]+'</div>'+
          '<div class="price"><small>מ-</small><b>₪'+x[5]+'</b></div>'+
          '<div class="valid">'+ICON.info+'כן, ה-BUYME שלך תקף כאן</div>'+
        '</div></a>';
  }
  return h;
}
function initShows(){
  var h='';
  for(var i=0;i<SHOWS.length;i++) h+=sectionShell('t-show-'+i,'כרטיסים להופעות '+SHOWS[i].city,showCards(SHOWS[i].items));
  $('sh-sections').innerHTML=h;
}

/* --- simple hash router: add pages as <main class="page" id="page-NAME"> --- */
var lastBrowse='home';
function route(){
  var name=(location.hash||'#home').replace('#','');
  if(name==='details' && !CART.length){ location.hash='#cart'; return; }
  if(name==='details') renderDetails();
  if(name==='payment' && !CART.length){ location.hash='#cart'; return; }
  if(name==='payment' && !PAYER){ location.hash='#details'; return; }
  if(name==='payment') renderPayment();
  if(typeof showProtoBar==='function') showProtoBar(name==='confirm');
  if(name==='confirm' && typeof renderConfirm==='function') renderConfirm();
  if(name!=='cart' && name!=='details' && name!=='payment' && name!=='confirm' && document.getElementById('page-'+name)) lastBrowse=name;
  var page=document.getElementById('page-'+name) || document.getElementById('page-home');
  var all=document.querySelectorAll('.page');
  for(var i=0;i<all.length;i++) all[i].className='page';
  page.className='page active';
  var navs=document.querySelectorAll('.nav a');
  for(var n=0;n<navs.length;n++) navs[n].className = navs[n].getAttribute('data-route')===page.id.replace('page-','') ? 'active' : '';
  window.scrollTo(0,0);
  var tr=document.querySelectorAll('.track'); for(var k=0;k<tr.length;k++) updateArrows(tr[k]);
}
window.addEventListener('hashchange',route);

var toastTimer;
function toast(msg){
  var t=document.getElementById('toast'); t.innerHTML=msg; t.className='toast show';
  clearTimeout(toastTimer); toastTimer=setTimeout(function(){t.className='toast';},1800);
}
function closeCookie(){document.getElementById('cookie').className='cookie hide';}
function onSearch(e){e.preventDefault();toast('עמוד תוצאות החיפוש יתווסף בהמשך');return false;}

render(); initShows(); initAttraction(); initCart(); initCartPage(); initDetails(); initPayment(); initCarousels(); route();
