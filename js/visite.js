/* Le Quai 57 · page de réservation de visite. Réglages : bloc CONFIG ci-dessous. */
/* ───────────── RÉGLAGES ───────────── */
var CONFIG = {
  SHEET_URL: 'https://script.google.com/macros/s/AKfycbzEpK-ZhSN2oEhNIOzOXQkktWroW7wun9wOjbRTk-eMg7q-_ugiJSVdWAP0GjzFhA5j/exec',                // URL de l'application web Google Apps Script (voir LISEZ-MOI.md). Vide = rien n'est enregistré.
  WHATSAPP: '33767910062',      // numéro WhatsApp, sans + ni espaces
  API: 'https://le-quai-57-2233b99eb69d.herokuapp.com', // back-end du site : disponibilités en direct
  SITE_URL: 'https://reserver.lequai57-altarys.com',   // adresse publique du site : sert aux liens « Partager »
  SHOW_PRICES: true,            // false = ne pas afficher les prix
  EUR_RATE: 10.8,               // dirhams pour 1 € (approximatif) : sert à afficher « ≈ … € » ; 0 = ne pas afficher
  DEPOSIT: 1,                   // 1 = la fiche dit qu’un apport est possible (sans montant) ; 0 = ne rien afficher
  PIXEL_ID: ''                  // identifiant du Pixel Meta (facultatif)
};
var ASSETS = 'https://www.lequai57-altarys.com';

/* ───────────── TEXTES ───────────── */
var EN = {
  heroAlt:'The Le Quai 57 rooftop at dusk: pool with lounge island, jacuzzi under a pergola, gym and sun loungers',
  heroMeta:'Marrakech · Delivery first quarter 2029',
  heroTitle:'An apartment in Marrakech, with the pool on the roof',
  heroSub:'57 apartments with one to three bedrooms, 5 minutes from Guéliz. On the roof: pool, jacuzzi and gym.',
  ctaBook:'Book my visit', ctaWa:'Message us on WhatsApp',
  bookTitle:'Book your visit', bookSub:'On site in Marrakech or by video call on WhatsApp. No commitment.',
  lName:'First and last name', eName:'Enter your first and last name.',
  lTel:'Phone, WhatsApp if possible', lCc:'Country code', ccOther:'Other',
  eTel:'This number looks incomplete. Check the country code and the number.',
  bNext:'Continue', note:'Your details are only used to contact you about Le Quai 57.', privacyLink:'Privacy',
  f2Title:'Let’s prepare your visit', f2Sub:'Your details are saved. Four answers so the advisor can show you the right apartment.',
  qTypo:'Apartment type', t1:'1 bedroom', t2:'2 bedrooms', t3:'3 bedrooms', t0:'Not sure yet',
  qProj:'Your project', p1:'Live there', p2:'Invest', p3:'Second home',
  qVisit:'Type of visit', v1:'On site in Marrakech', v2:'Video call on WhatsApp',
  lDate:'Preferred date', lMoment:'Time of day', m0:'Any', m1:'Morning', m2:'Afternoon', m3:'Evening',
  lEmail:'Email, to receive the brochure (optional)',
  bConfirm:'Confirm my visit request', bSkip:'Skip this step',
  doneTitle:'Visit request saved', doneTxt:'An advisor will message you on WhatsApp to confirm the time. To go faster, send them your request now.',
  doneWa:'Continue on WhatsApp',
  factsAria:'The residence at a glance', f1:'apartments', f2v:'1 to 3', f2:'bedrooms, 33 to 119 m²', f3v:'5 min', f3:'from Guéliz and Hivernage', f4:'delivery in the first quarter',
  pk1:'From a 5% deposit', pk2:'Notary fees included', pk3:'3 payment plans',
  offTitle:'Become an owner with a 5% deposit', offLede:'The launch terms of Le Quai 57, to be confirmed with the advisor for the apartment you choose.', offBtn:'Ask for the terms',
  o1:'deposit only', o2v:'Included', o2:'notary fees and appliances', o3:'payment plans to choose from', o4v:'After the keys', o4:'keep paying after handover (post-handover)', o5v:'Your choice', o5:'several kitchen and tiling options',
  filmTitle:'Le Quai 57 in one minute', filmLede:'The rooftop, the gym, the interiors and the model, floor by floor.',
  roofTitle:'The rooftop, as if you were there', roofLede:'Tap a point to get closer: the pool, the jacuzzi, the gym.', roofReset:'Full view',
  imgNote:'Artist’s impression, non-contractual.', imgsNote:'Artist’s impressions, non-contractual.',
  m3Title:'Choose your apartment in 3D', m3Lede:'Turn the building, open a floor, tap an apartment: its size, terrace and availability show up live.',
  m3Aria:'3D model of the residence: choose a floor, then an apartment', m3Loading:'Loading the 3D model…', m3Start:'Show the 3D model',
  m3View:'View', m3Building:'Building', m3Exploded:'Floor by floor', m3Side:'Side', m3Front:'Front', m3Rear:'Rear', m3Light:'Light', m3Day:'Day', m3Night:'Night', m3Floors:'Floors',
  m3ZoomIn:'Zoom in', m3ZoomOut:'Zoom out', m3Reset:'Reset the view', stD:'Available', stR:'Reserved', stV:'Sold',
  m3IdleTitle:'Tap a floor, then an apartment', m3IdleTxt:'Colours follow availability, updated live by the sales team.',
  m3Book:'Visit this apartment', m3Ask:'Ask about it on WhatsApp', m3Note:'Indicative model, non-contractual. Areas in m², excluding common areas.',
  typoTitle:'The apartments', typoLede:'From the 1st to the 5th floor, with one to three bedrooms. Some apartments have a private terrace.',
  typo1:'33 to 56 m², 1 or 2 bathrooms', typo2:'56 to 71 m², 1 or 2 bathrooms', typo3:'102 to 119 m², 2 to 4 bathrooms',
  pick1:'Visit a 1-bedroom', pick2:'Visit a 2-bedroom', pick3:'Visit a 3-bedroom',
  typoAfter:'Every apartment, its floor and its availability:', typoLink:'open the 3D model',
  resTitle:'Five floors, two façades', resP1:'On the street side, warm tones, wood-effect slats and rounded, planted balconies.',
  resP2:'At the rear, pale stone opens onto stepped terraces. At the top, the rooftop brings together the pool, jacuzzi, gym and lounges under a pergola.',
  altF1:'The street façade at the entrance', altF2:'Main façade seen from the street', altF3:'Rear façade in pale stone with stepped, planted terraces',
  capF1:'Street façade, at the entrance', capF2:'Seen from the street', capF3:'Rear façade',
  galTitle:'The interiors', galLede:'Two moods, light or olive. Tap an image to enlarge it.',
  locTitle:'3 minutes from the station', l1:'Marrakech station', l5:'Medina', locNote:'Indicative travel times, by car.', locBtn:'Directions to the residence', mapTitle:'Map: Le Quai 57 in Marrakech',
  abTitle:'Do you live in France, Belgium or elsewhere?', abTxt:'No need to fly in for a first visit. An advisor walks you through the project, the plans and the available apartments on a WhatsApp video call.', abBtn:'Request a video visit',
  altBro:'Cover of the Le Quai 57 brochure', broTitle:'The brochure, 25 pages', broTxt:'Floor plans, the surface of every apartment, interiors and location.', broBtn:'Download the brochure', broNote:'PDF, 25 pages, 28 MB',
  faqTitle:'Frequently asked questions',
  q1:'When will the residence be delivered?', a1:'Delivery is planned for the first quarter of 2029.',
  q2:'Which apartments are available?', a2:'57 apartments with one to three bedrooms, from the 1st to the 5th floor, from 33 to 119 m². Some of them have a private terrace.',
  q3:'How do I find out prices and availability?', a3:'Availability is kept up to date on the 3D model on the website. The advisor confirms the price and terms during the visit or on WhatsApp.',
  q6:'How does payment work?', a6:'A 5% deposit, then one of the three payment plans on offer. Part of it can be paid after handover. The advisor explains each plan for the apartment you choose.',
  q4:'Can I visit from abroad?', a4:'Yes. Choose “Video call on WhatsApp” in the form: an advisor presents the project by video, on the date that suits you.',
  q5:'Where is Le Quai 57?', a5:'In Marrakech, 3 minutes from the station and 5 minutes from Guéliz and Hivernage by car.',
  endTitle:'Come and see Le&nbsp;Quai&nbsp;57',
  foot1:'Le Quai 57, an Altarys Group residence in Marrakech.', foot2:'Artist’s impressions, non-contractual. Indicative travel times. Availability may change.',
  consentTxt:'We use an advertising measurement tool (Meta) to know which ads bring visits. You can decline.', cYes:'Accept', cNo:'Decline',
  prTitle:'Privacy', pr1:'The information entered in the form (name, phone, email, project) is used by Altarys Group only to contact you about the Le Quai 57 residence. It is neither sold nor shared.',
  pr2:'To access it or have it deleted, message us on WhatsApp at +33 7 67 91 00 62.', pr3:'This site measures its traffic anonymously. The advertising measurement tool is only switched on with your consent.', prClose:'Close'
};
var STR = {
  fr:{ avail:function(n){return n+(n>1?' appartements disponibles':' appartement disponible');}, av:function(n){return n+(n>1?' disponibles':' disponible');}, none:'Complet pour le moment',
       from:'à partir de ', cur:' DH', waHello:'Bonjour, je souhaite des informations sur Le Quai 57.',
       recap:'Bonjour, je viens de demander une visite du Quai 57.', rName:'Nom', rTypo:'Appartement', rProj:'Projet', rVisit:'Visite', rDate:'Date souhaitée' },
  en:{ avail:function(n){return n+(n>1?' apartments available':' apartment available');}, av:function(n){return n+' available';}, none:'Fully booked for now',
       from:'from ', cur:' MAD', waHello:'Hello, I would like information about Le Quai 57.',
       recap:'Hello, I have just requested a visit of Le Quai 57.', rName:'Name', rTypo:'Apartment', rProj:'Project', rVisit:'Visit', rDate:'Preferred date' }
};
var ROOF = [
  {x:.257,y:.66, z:1.9, fr:['Piscine de 16 m','Le bassin éclairé, au centre du toit.'], en:['16 m pool','The lit pool, at the centre of the roof.']},
  {x:.455,y:.47, z:2.5, fr:['Îlot lounge','Une terrasse posée au milieu de l’eau, tables et parasols.'], en:['Lounge island','A terrace set in the middle of the water, with tables and parasols.']},
  {x:.078,y:.53, z:2.6, fr:['Jacuzzi sous pergola','À l’écart, sous les bougainvilliers.'], en:['Jacuzzi under a pergola','Tucked away, under the bougainvillea.']},
  {x:.885,y:.42, z:2.4, fr:['Salle de sport','Sous pergola, ouverte sur la terrasse.'], en:['Gym','Under a pergola, open to the terrace.']},
  {x:.377,y:.15, z:2.6, fr:['Table à manger','Pour dîner à ciel ouvert.'], en:['Dining table','For dinner under the open sky.']},
  {x:.55, y:.09, z:2.6, fr:['Salon','Canapés et fauteuils, côté jardin.'], en:['Lounge','Sofas and armchairs, on the garden side.']},
  {x:.56, y:.9,  z:2.3, fr:['Transats et parasols','Sur la grande terrasse.'], en:['Sun loungers and parasols','On the main terrace.']},
  {x:.778,y:.745,z:2.4, fr:['Ascenseurs','Accès direct depuis les étages.'], en:['Lifts','Direct access from every floor.']}
];
var GAL = [
  ['g-sejour-clair','Séjour ouvert sur la terrasse, ambiance claire, bois et pierre','Living room opening onto the terrace, light mood, wood and stone'],
  ['g-sejour-olive','Séjour ouvert sur la terrasse, ambiance olive, velours et marbre','Living room opening onto the terrace, olive mood, velvet and marble'],
  ['g-cuisine-noyer','Cuisine ouverte, façades en bois noyer, crédence en travertin beige','Open kitchen, walnut fronts, beige travertine splashback'],
  ['g-cuisine-olive','Cuisine ouverte, façades en bois vert olive, crédence en Calacatta beige','Open kitchen, olive green wood fronts, beige Calacatta splashback'],
  ['g-chambre-dressing','Chambre claire et dressing vitré éclairé','Light bedroom with a lit glass dressing room'],
  ['g-chambre-olive','Chambre, ambiance vert olive et lames effet bois','Bedroom, olive green mood and wood-effect slats'],
  ['g-sdb-zellige-olive','Salle de bain en marbre clair, douche à l’italienne en zellige vert olive','Pale marble bathroom, walk-in shower in olive green zellige'],
  ['g-sdb-zellige-beige','Salle de bain en marbre clair, douche à l’italienne en zellige beige','Pale marble bathroom, walk-in shower in beige zellige'],
  ['g-appartement-dessus','Appartement n° 40 vu du dessus : séjour, cuisine, deux chambres, deux salles de bain et grande terrasse','Apartment no. 40 seen from above: living room, kitchen, two bedrooms, two bathrooms and a large terrace']
];

/* ───────────── OUTILS ───────────── */
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function store(kind,k,v){try{var s=window[kind];if(v===undefined)return s.getItem(k);s.setItem(k,v);}catch(e){}return null;}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,10);}
var QS = new URLSearchParams(location.search);
var lang = 'fr';

/* ───────────── LANGUE ───────────── */
var FR = {};
$$('[data-i18n]').forEach(function(el){ var k=el.dataset.i18n; if(!(k in FR)) FR[k]=el.innerHTML; });
$$('[data-i18n-attr]').forEach(function(el){ el.dataset.i18nAttr.split(';').forEach(function(p){ var a=p.split(':'); if(!(a[1] in FR)) FR[a[1]]=el.getAttribute(a[0]); }); });
function T(k){ return (lang==='en'&&EN[k])||FR[k]||''; }
function setLang(l,user){
  lang = l==='en'?'en':'fr';
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(function(el){ el.innerHTML = T(el.dataset.i18n); });
  $$('[data-i18n-attr]').forEach(function(el){ el.dataset.i18nAttr.split(';').forEach(function(p){ var a=p.split(':'); el.setAttribute(a[0],T(a[1])); }); });
  $$('.lang button').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.lang===lang)); });
  if(user) store('localStorage','lq57_lang',lang);
  renderRoofList(); renderGallery(); renderLive(); setWaLinks(); if(window.M3) M3.lang();
}

/* ───────────── SUIVI : visiteurs, sources, évènements ───────────── */
var vid = store('localStorage','lq57_vid') || uid(); store('localStorage','lq57_vid',vid);
var sid = store('sessionStorage','lq57_sid') || uid(); store('sessionStorage','lq57_sid',sid);
var utm = {};
try{ utm = JSON.parse(store('sessionStorage','lq57_utm')||'{}'); }catch(e){}
['source','medium','campaign','content','term'].forEach(function(k){ var v=QS.get('utm_'+k); if(v) utm[k]=v.slice(0,80); });
if(!utm.source){
  if(QS.get('fbclid')) utm.source='meta';
  else if(document.referrer){ try{ var h=new URL(document.referrer).hostname.replace(/^www\./,''); if(h && h!==location.hostname.replace(/^www\./,'')) utm.source=h; }catch(e){} }
}
store('sessionStorage','lq57_utm',JSON.stringify(utm));
var TZ=''; try{ TZ=Intl.DateTimeFormat().resolvedOptions().timeZone||''; }catch(e){}
var TZC={'Europe/Paris':'FR','Europe/Brussels':'BE','Europe/Amsterdam':'NL','Europe/London':'GB','Africa/Casablanca':'MA','Europe/Madrid':'ES','Europe/Rome':'IT','Europe/Berlin':'DE','Europe/Zurich':'CH','Asia/Dubai':'AE','America/Toronto':'CA','America/Montreal':'CA','America/New_York':'US'};
function base(){ return {vid:vid,sid:sid,lang:lang,tz:TZ,pays:TZC[TZ]||'',src:utm.source||'direct',med:utm.medium||'',camp:utm.campaign||'',cont:utm.content||'',dev:(matchMedia('(max-width:820px)').matches?'mobile':'ordinateur')}; }
function send(data){
  if(!CONFIG.SHEET_URL) return Promise.resolve(false);
  var b = base(); for(var k in data) b[k]=data[k];
  var body = JSON.stringify(b);
  try{
    if(data.t!=='lead' && navigator.sendBeacon) return Promise.resolve(navigator.sendBeacon(CONFIG.SHEET_URL,new Blob([body],{type:'text/plain;charset=UTF-8'})));
    return fetch(CONFIG.SHEET_URL,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=UTF-8'},body:body}).then(function(){return true;}).catch(function(){return false;});
  }catch(e){ return Promise.resolve(false); }
}
function track(name,detail){ send({t:'event',ev:name,detail:detail||''}); }
function fb(){ if(window.fbq) window.fbq.apply(null,arguments); }

/* ───────────── PIXEL META (facultatif, après accord) ───────────── */
function loadPixel(){
  if(!CONFIG.PIXEL_ID || window.fbq) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',CONFIG.PIXEL_ID); fbq('track','PageView');
}
(function(){
  if(!CONFIG.PIXEL_ID) return;
  var c = store('localStorage','lq57_consent');
  if(c==='yes') return loadPixel();
  if(c==='no') return;
  var box=$('#consent'); box.hidden=false;
  $('#cYes').onclick=function(){ store('localStorage','lq57_consent','yes'); box.hidden=true; loadPixel(); };
  $('#cNo').onclick=function(){ store('localStorage','lq57_consent','no'); box.hidden=true; };
})();

/* ───────────── WHATSAPP ───────────── */
var recap = '';
function waUrl(txt){ return 'https://wa.me/'+CONFIG.WHATSAPP+'?text='+encodeURIComponent(txt); }
function setWaLinks(){ $$('[data-wa]').forEach(function(a){ a.href = waUrl(a.dataset.wa==='recap'&&recap ? recap : STR[lang].waHello); }); }

/* ───────────── DISPONIBILITÉS EN DIRECT ───────────── */
var LIVE = null;
function fmt(n){ return Math.round(n).toLocaleString(lang==='en'?'en-GB':'fr-FR').replace(/ | /g,' '); }
function useLots(L,snap){
  if(!Array.isArray(L)||!L.length){ M3.lots(null); return; }
  var s={total:0,min:0,t:{1:{n:0,min:0},2:{n:0,min:0},3:{n:0,min:0}}};
  L.forEach(function(l){
    if(String(l.statut||'').toLowerCase().charAt(0)!=='d') return;
    var k=String(l.typologie||'').charAt(0), p=Number(l.prix)||0;
    s.total++; if(p && (!s.min||p<s.min)) s.min=p;
    if(s.t[k]){ s.t[k].n++; if(p && (!s.t[k].min||p<s.t[k].min)) s.t[k].min=p; }
  });
  LIVE=s; renderLive(); M3.lots(L,snap);
}
// Copie enregistrée dans data/lots.json : utilisée quand le back-end refuse la page
// (il n'accepte que www.lequai57-altarys.com, donc pas localhost ni un serveur du bureau).
function loadSnapshot(){
  return fetch('data/lots.json',{cache:'no-store'}).then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(d){ useLots(d.lots,d.date); }).catch(function(){ M3.lots(null); });
}
function loadLots(){
  if(!CONFIG.API){ loadSnapshot(); return; }
  var ctl = ('AbortController' in window)?new AbortController():null, timer=setTimeout(function(){ if(ctl) ctl.abort(); },7000);
  fetch(CONFIG.API.replace(/\/+$/,'')+'/api/lots',ctl?{signal:ctl.signal,cache:'no-store'}:{cache:'no-store'})
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(L){ clearTimeout(timer); if(!Array.isArray(L)||!L.length) throw 0; useLots(L,null); })
    .catch(function(){ clearTimeout(timer); loadSnapshot(); });
}
function renderLive(){
  if(!LIVE) return;
  var S=STR[lang], txt=S.avail(LIVE.total);
  if(CONFIG.SHOW_PRICES && LIVE.min) txt += ' · '+S.from+fmt(LIVE.min)+S.cur;
  if(LIVE.total){ $('#liveTxt').textContent=txt; $('#live').hidden=false; }
  $$('.typo').forEach(function(row){
    var d=LIVE.t[row.dataset.typo], box=$('.typo-live',row); if(!d) return;
    $('.av',box).textContent = d.n ? S.av(d.n) : S.none;
    $('.pr',box).innerHTML = (CONFIG.SHOW_PRICES && d.n && d.min) ? S.from+'<b>'+fmt(d.min)+'</b>'+S.cur : '';
    box.hidden=false;
  });
}

/* ───────────── MAQUETTE 3D (celle du site, lue sur www.lequai57-altarys.com) ───────────── */
var M3 = (function(){
  var view=$('#m3dView'), canvas=$('#m3dCanvas'), load=$('#m3dLoad'), loadTxt=$('#m3dLoadTxt'), tip=$('#m3dTip');
  var api=null, LOTS=null, SNAP=null, BYN={}, sel=null, started=false, lotsWait=[], lotsDone=false;
  var COARSE = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
  var TX={
    fr:{ st:{disponible:'Disponible',reserve:'Réservé',vendu:'Vendu'}, stp:{disponible:'disponibles',reserve:'réservés',vendu:'vendus'}, no:'Appartement n° ', fl:function(f){return f===1?'1er étage':f+'e étage';},
         int:'Intérieur', ter:'Terrasse', cat:'Gamme', tot:'Surface totale', m2:' m²', price:'Prix : ', fail:'La maquette 3D n’a pas pu se charger. Rechargez la page.',
         nogl:'Ce navigateur n’affiche pas la 3D.', match:function(n){ return n ? '<b>'+n+'</b> '+(n>1?'appartements disponibles correspondent':'appartement disponible correspond')+' : ils restent en couleur sur la maquette.' : 'Aucun appartement disponible ne correspond. Élargissez le budget ou le nombre de chambres.'; },
         proof:function(k,t){ return k+' appartements sur '+t+' déjà réservés ou vendus.'; }, apport:'<b>Avec apport</b> : le conseiller vous donne le montant et les 3 plans de paiement pour cet appartement.', eur:'soit environ ', more:function(n){ return 'Voir les '+n+' autres'; }, ch:function(t){ return t.charAt(0)+' ch.'; },
         snap:function(d){ return 'Disponibilités au '+d.split('-').reverse().join('/')+', à confirmer avec le conseiller.'; }, apt:function(n){return n+(n>1?' appartements':' appartement');},
         wa:function(l){return 'Bonjour, je suis intéressé(e) par l’appartement n° '+l.n+' du Quai 57 ('+l.typologie+', '+TX.fr.fl(l.etage)+').';} },
    en:{ st:{disponible:'Available',reserve:'Reserved',vendu:'Sold'}, stp:{disponible:'available',reserve:'reserved',vendu:'sold'}, no:'Apartment no. ', fl:function(f){return f===1?'1st floor':f===2?'2nd floor':f===3?'3rd floor':f+'th floor';},
         int:'Interior', ter:'Terrace', cat:'Range', tot:'Total area', m2:' m²', price:'Price: ', fail:'The 3D model could not load. Reload the page.',
         nogl:'This browser cannot display 3D.', match:function(n){ return n ? '<b>'+n+'</b> available '+(n>1?'apartments match':'apartment matches')+': they stay in colour on the model.' : 'No available apartment matches. Widen the budget or the number of bedrooms.'; },
         proof:function(k,t){ return k+' of '+t+' apartments already reserved or sold.'; }, apport:'<b>With a deposit</b>: the advisor gives you the amount and the 3 payment plans for this apartment.', eur:'about ', more:function(n){ return 'See the other '+n; }, ch:function(t){ return t.charAt(0)+' bd'; },
         snap:function(d){ return 'Availability as of '+d.split('-').reverse().join('/')+', to be confirmed with the advisor.'; }, apt:function(n){return n+(n>1?' apartments':' apartment');},
         wa:function(l){return 'Hello, I am interested in apartment no. '+l.n+' at Le Quai 57 ('+l.typologie+', '+TX.en.fl(l.etage)+').';} }
  };
  function tx(){ return TX[lang]; }
  function stKey(s){ s=String(s||'').toLowerCase(); return s.charAt(0)==='d'?'disponible':s.charAt(0)==='r'?'reserve':'vendu'; }
  function typoEN(t){ return lang==='en' ? String(t||'').replace('chambres','bedrooms').replace('chambre','bedroom').replace(/SDB/g,'bath') : String(t||''); }
  function num(v){ return (Math.round(v*10)/10).toLocaleString(lang==='en'?'en-GB':'fr-FR'); }
  function setLoad(t,idle){ loadTxt.textContent=t; load.classList.toggle('idle',!!idle); }
  function loadScript(src){ return new Promise(function(ok,ko){ var s=document.createElement('script'); s.src=src; s.async=false; s.onload=ok; s.onerror=function(){ ko(new Error(src)); }; document.head.appendChild(s); }); }
  function getJSON(u){ return fetch(u).then(function(r){ if(!r.ok) throw new Error(u); return r.json(); }); }
  function lotsReady(){ return new Promise(function(ok){ if(lotsDone) ok(LOTS); else lotsWait.push(ok); }); }

  function counts(){
    var box=$('#m3dCounts'); if(!LOTS){ box.innerHTML=''; return; }
    var c={disponible:0,reserve:0,vendu:0}; LOTS.forEach(function(l){ c[stKey(l.statut)]++; });
    var pr=$('#m3dProof'); if(pr){ var k=c.reserve+c.vendu; pr.hidden=!k; pr.textContent=tx().proof(k,LOTS.length); }
    box.innerHTML=['disponible','reserve','vendu'].map(function(k){ return '<li><i class="dot st-'+k+'"></i><b>'+c[k]+'</b> '+(c[k]>1?tx().stp[k]:tx().st[k].toLowerCase())+'</li>'; }).join('');
  }
  function card(){
    var l = sel!==null ? BYN[sel] : null;
    $('#m3dIdle').hidden = !!l; $('#m3dApt').hidden = !l;
    if(!l){ counts(); favUI(); return; }
    var T=tx(), k=stKey(l.statut);
    $('#m3dNo').textContent = T.no+l.n+' · '+T.fl(l.etage);
    $('#m3dTypo').textContent = typoEN(l.typologie);
    $('#m3dStatus').innerHTML = '<i class="dot st-'+k+'"></i>'+T.st[k];
    var rows=[];
    if(l.interieur) rows.push([T.int, num(l.interieur)+T.m2]);
    if(l.terrasse) rows.push([T.ter, num(l.terrasse)+T.m2]);
    if(l.interieur && l.terrasse) rows.push([T.tot, num(l.interieur+l.terrasse)+T.m2]);
    if(l.categorie) rows.push([T.cat, l.categorie]);
    $('#m3dDl').innerHTML = rows.map(function(r){ return '<dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'; }).join('');
    var pr=$('#m3dPrice'), p=Number(l.prix)||0;
    pr.hidden = !(CONFIG.SHOW_PRICES && p && k==='disponible');
    if(!pr.hidden) pr.textContent = T.price+fmt(p)+STR[lang].cur;
    var eu=$('#m3dEur'), ap=$('#m3dApport');
    eu.hidden = pr.hidden || !CONFIG.EUR_RATE; if(!eu.hidden) eu.textContent = T.eur+fmt(Math.round(p/CONFIG.EUR_RATE/100)*100)+' €';
    ap.hidden = k!=='disponible' || !CONFIG.DEPOSIT; if(!ap.hidden) ap.innerHTML = T.apport;
    $$('#m3dList button').forEach(function(b){ b.setAttribute('aria-current',String(Number(b.dataset.n)===l.n)); });
    var b=$('#m3dBook'); b.setAttribute('aria-disabled', String(k==='vendu'));
    $('#m3dWa').href = waUrl(T.wa(l)); favUI();
  }
  function sync(m){
    if(!api) return;
    var st=api.mode(), v=api.view();
  
  $$('[data-m3mode]').forEach(function(b){ b.setAttribute('aria-pressed', String(st.mode==='floor' ? b.dataset.m3mode==='exploded' : b.dataset.m3mode===st.mode)); });
    $$('[data-m3view]').forEach(function(b){ b.setAttribute('aria-pressed', String(b.dataset.m3view===v)); });
    $$('[data-m3floor]').forEach(function(b){ b.setAttribute('aria-pressed', String(st.mode==='floor' && Number(b.dataset.m3floor)===st.floor)); });
  }
  function start(){
    if(started) return; started=true;
    $('#m3dStart').hidden=true; setLoad(T('m3Loading'));
    var fonts=(document.fonts&&document.fonts.load)?document.fonts.load('600 44px Montserrat').catch(function(){ return null; }):Promise.resolve();
    var data=Promise.all([getJSON(ASSETS+'/data/building.json'),getJSON(ASSETS+'/data/contours.json'),lotsReady()]);
    data.catch(function(){});   // l'erreur est traitée plus bas
    loadScript('js/three.min.js')
      .then(function(){ return loadScript(ASSETS+'/js/OrbitControls.js'); })
      .then(function(){ return loadScript(ASSETS+'/js/maquette3d.js'); })
      .then(function(){ return Promise.all([data,fonts]); })
      .then(function(r){
        if(!r[0][2]) throw new Error('disponibilités introuvables');
        // les plans des étages (tex/…webp) sont écrits en chemins relatifs dans building.json : on les lit sur le site principal
        var bld=JSON.parse(JSON.stringify(r[0][0]), function(k,v){ return (typeof v==='string' && /^(tex|img)\//.test(v)) ? ASSETS+'/'+v : v; });
        var res = window.LQ3D.start({canvas:canvas,building:bld,contours:r[0][1],lots:LOTS,touch:COARSE,logo:ASSETS+'/img/le-quai-57-clair.svg',
          status:function(t){ if(t) setLoad(t,true); },
          ready:function(a){ api=a; load.classList.add('done'); sync(); find(false); deep(); track('maquette','ouverte'); },
          onSelect:function(n){ sel=n; card(); if(n!==null) track('maquette','n'+n); },
          onMode:function(){ if(api){ sync(); tip.hidden=true; } },
          onHover:function(h){
            if(!h||COARSE){ tip.hidden=true; return; }
            var T=tx();
            if(h.kind==='floor'){ var L=LOTS.filter(function(l){ return l.etage===h.f; }), d=L.filter(function(l){ return stKey(l.statut)==='disponible'; }).length;
              tip.innerHTML='<b>'+T.fl(h.f)+'</b> · '+T.apt(L.length)+' · '+d+' '+(d>1?T.stp.disponible:T.st.disponible.toLowerCase()); }
            else { var l=BYN[h.n]; if(!l){ tip.hidden=true; return; } tip.innerHTML='<b>'+(lang==='en'?'No. ':'N° ')+l.n+'</b> · '+typoEN(l.typologie)+' · '+T.st[stKey(l.statut)]; }
            tip.hidden=false; var x=h.x, w=tip.offsetWidth; if(x+14+w>window.innerWidth-8) x=x-w-28; tip.style.left=x+'px'; tip.style.top=h.y+'px';
          },
          onInteract:function(){}, onWheelHint:function(){} });
        if(!res && !api) setLoad(tx().nogl,true);
      })
      .catch(function(e){ setLoad(tx().fail,true); if(window.console) console.error(e); });
  }
  var F={ch:'all',max:0,ter:false}, SHOWN=12;
  function matches(l){
    if(stKey(l.statut)!=='disponible') return false;
    if(F.ch!=='all' && String(l.typologie||'').charAt(0)!==F.ch) return false;
    if(F.max && !(Number(l.prix) && Number(l.prix)<=F.max)) return false;
    if(F.ter && !(Number(l.terrasse)>0)) return false;
    return true;
  }
  function find(track_){
    if(!LOTS) return;
    var any = F.ch!=='all' || F.max || F.ter, list=LOTS.filter(matches);
    list.sort(function(a,b){ return (Number(a.prix)||9e9)-(Number(b.prix)||9e9) || a.n-b.n; });
    $('#m3dMatch').innerHTML = any ? tx().match(list.length) : '';
    if(api){ if(any){ var k={}; list.forEach(function(l){ k[l.n]=true; }); api.setFilter(k); } else api.setFilter(null); }
    var rail=$('#m3dRail'), ul=$('#m3dList'), more=$('#m3dMore');
    rail.hidden = !list.length;
    ul.innerHTML = list.slice(0,SHOWN).map(function(l){
      var T=tx(), p=Number(l.prix)||0, area=(Number(l.interieur)||0)+(Number(l.terrasse)||0);
      return '<li><button type="button" data-n="'+l.n+'" aria-current="'+(l.n===sel)+'"><span class="rn">N° '+l.n+' · '+T.fl(l.etage)+'</span><span class="rt">'+typoEN(l.typologie)+'</span><span class="rs">'+num(area)+T.m2+(Number(l.terrasse)>0?' · '+T.ter.toLowerCase()+' '+num(l.terrasse)+T.m2:'')+'</span>'+
        ((CONFIG.SHOW_PRICES&&p)?'<span class="rp">'+fmt(p)+STR[lang].cur+'</span>':'')+'</button></li>';
    }).join('');
    more.hidden = list.length<=SHOWN; if(!more.hidden) more.textContent=tx().more(list.length-SHOWN);
    favUI();
    if(track_ && any) track('recherche', (F.ch==='all'?'tous':F.ch+'ch')+(F.max?'_'+F.max:'')+(F.ter?'_terrasse':'')+'_'+list.length);
  }
  $$('[data-fch]').forEach(function(b){ b.addEventListener('click',function(){ F.ch=b.dataset.fch;
    $$('[data-fch]').forEach(function(x){ x.setAttribute('aria-pressed',String(x===b)); }); SHOWN=12; find(true); }); });
  $('#m3dBudget').addEventListener('change',function(e){ F.max=Number(e.target.value)||0; SHOWN=12; find(true); });
  $('#m3dTer').addEventListener('click',function(e){ F.ter=!F.ter; e.currentTarget.setAttribute('aria-pressed',String(F.ter)); SHOWN=12; find(true); });
  $('#m3dMore').addEventListener('click',function(){ SHOWN=999; find(false); });
  $('#m3dList').addEventListener('click',function(e){ var b=e.target.closest('button[data-n]'); if(!b) return; var n=Number(b.dataset.n);
    if(api) api.select(n); else { sel=n; card(); }
    track('choix_liste','n'+n);
    if(window.innerWidth<900) $('#m3dCard').scrollIntoView({behavior:'smooth',block:'start'}); });
  function budgetLabels(){ $$('#m3dBudget option').forEach(function(o){ var v=Number(o.value); if(!v) return;
    o.textContent = fmt(v)+STR[lang].cur+(CONFIG.EUR_RATE?' (≈ '+fmt(Math.round(v/CONFIG.EUR_RATE/1000)*1000)+' €)':''); }); }
  budgetLabels();
  if(!CONFIG.SHOW_PRICES) $('.m3d-budget').hidden=true;

  /* favoris, comparaison, partage */
  var FAV=[]; try{ FAV=JSON.parse(localStorage.getItem('lq57_fav')||'[]').filter(function(n){ return typeof n==='number'; }); }catch(e){}
  function saveFav(){ try{ localStorage.setItem('lq57_fav',JSON.stringify(FAV)); }catch(e){} }
  function isFav(n){ return FAV.indexOf(n)>=0; }
  function favUI(){
    var b=$('#m3dFav'); if(b){ var on=sel!==null&&isFav(sel); b.setAttribute('aria-pressed',String(on)); b.querySelector('span').textContent = on ? (lang==='en'?'Saved':'Ajouté') : (lang==='en'?'Favourite':'Favori'); }
    var pill=$('#favPill'), n=LOTS?FAV.filter(function(x){ return BYN[x]; }).length:0;
    pill.hidden=!n; if(n) $('#favPillTxt').textContent = n+' '+(lang==='en'?(n>1?'favourites':'favourite'):(n>1?'favoris':'favori'))+' · '+(n>1?(lang==='en'?'Compare':'Comparer'):(lang==='en'?'See':'Voir'));
    $$('#m3dList button').forEach(function(x){ var f=x.querySelector('.rf'); var on=isFav(Number(x.dataset.n));
      if(on&&!f){ x.insertAdjacentHTML('beforeend','<svg class="rf" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>'); }
      if(!on&&f) f.remove(); });
  }
  $('#m3dFav').addEventListener('click',function(){ if(sel===null) return; var i=FAV.indexOf(sel);
    if(i>=0) FAV.splice(i,1); else { FAV.push(sel); if(FAV.length>6) FAV.shift(); track('favori','n'+sel); }
    saveFav(); favUI(); });
  function aptUrl(n){ var base=/^https?:\/\/(localhost|127\.|192\.168\.|10\.)/.test(location.href)&&CONFIG.SITE_URL ? CONFIG.SITE_URL+'/' : location.origin+location.pathname; return base+'?apt='+n+'&utm_source=partage&utm_medium=lien'; }
  $('#m3dShare').addEventListener('click',function(){ var l=BYN[sel]; if(!l) return; var T=tx();
    var txt=(lang==='en'?'Le Quai 57, Marrakech: ':'Le Quai 57, Marrakech : ')+typoEN(l.typologie)+', '+T.fl(l.etage)+', '+num((Number(l.interieur)||0)+(Number(l.terrasse)||0))+T.m2, url=aptUrl(l.n);
    track('partage','n'+l.n);
    if(navigator.share){ navigator.share({title:'Le Quai 57',text:txt,url:url}).catch(function(){}); }
    else window.open('https://wa.me/?text='+encodeURIComponent(txt+'\n'+url),'_blank','noopener'); });
  function cmpOpen(){
    var L=FAV.map(function(n){ return BYN[n]; }).filter(Boolean); if(!L.length) return; var T=tx(), cur=STR[lang].cur;
    var rows=[[lang==='en'?'Floor':'Étage',function(l){ return T.fl(l.etage); }],
      [lang==='en'?'Layout':'Typologie',function(l){ return typoEN(l.typologie); }],
      [T.int,function(l){ return l.interieur?num(l.interieur)+T.m2:'–'; }],
      [T.ter,function(l){ return Number(l.terrasse)>0?num(l.terrasse)+T.m2:'–'; }],
      [T.tot,function(l){ return '<b>'+num((Number(l.interieur)||0)+(Number(l.terrasse)||0))+T.m2+'</b>'; }],
      [T.cat,function(l){ return l.categorie||'–'; }],
      [lang==='en'?'Status':'Statut',function(l){ var k=stKey(l.statut); return '<i class="dot st-'+k+'"></i> '+T.st[k]; }],
      [lang==='en'?'Price':'Prix',function(l){ var p=Number(l.prix)||0; return (CONFIG.SHOW_PRICES&&p&&stKey(l.statut)==='disponible')?'<b>'+fmt(p)+cur+'</b>'+(CONFIG.EUR_RATE?'<br><small>≈ '+fmt(Math.round(p/CONFIG.EUR_RATE/100)*100)+' €</small>':''):'–'; }]];
    var html='<thead><tr><th></th>'+L.map(function(l){ return '<th>N° '+l.n+'</th>'; }).join('')+'</tr></thead><tbody>'+
      rows.map(function(r){ return '<tr><th>'+r[0]+'</th>'+L.map(function(l){ return '<td>'+r[1](l)+'</td>'; }).join('')+'</tr>'; }).join('')+
      '<tr><th></th>'+L.map(function(l){ return '<td><button type="button" class="rm" data-rm="'+l.n+'">'+(lang==='en'?'Remove':'Retirer')+'</button></td>'; }).join('')+'</tr></tbody>';
    $('#cmpTable').innerHTML=html; var d=$('#cmpDlg'); if(!d.open) d.showModal(); track('comparaison',L.map(function(l){ return l.n; }).join('-'));
  }
  $('#favPill').addEventListener('click',cmpOpen);
  $('#cmpTable').addEventListener('click',function(e){ var b=e.target.closest('[data-rm]'); if(!b) return; var i=FAV.indexOf(Number(b.dataset.rm)); if(i>=0) FAV.splice(i,1); saveFav(); favUI();
    if(FAV.filter(function(x){ return BYN[x]; }).length) cmpOpen(); else $('#cmpDlg').close(); });
  $('#cmpBook').addEventListener('click',function(){ var L=FAV.map(function(n){ return BYN[n]; }).filter(Boolean); if(!L.length) return;
    var t=String(L[0].typologie||'').charAt(0); pick('typo', t==='1'?'1 chambre':t==='2'?'2 chambres':t==='3'?'3 chambres':'Indécis');
    lead.appart=L.map(function(l){ return l.n; }).join(', '); track('choix_appartement','n'+lead.appart);
    $('#cmpDlg').close(); $('#visite').scrollIntoView({behavior:'smooth',block:'start'}); });
  // lien direct vers un appartement : ?apt=21
  var DEEP=Number(QS.get('apt'))||0, deepDone=false;
  function deep(){ if(deepDone||!DEEP||!LOTS||!BYN[DEEP]) return;
    if(api){ deepDone=true; api.select(DEEP); track('lien_appartement','n'+DEEP); }
    else if(!started){ $('#maquette').scrollIntoView({block:'start'}); }
  }
  $$('[data-m3mode]').forEach(function(b){ b.addEventListener('click',function(){ if(api){ api.setMode(b.dataset.m3mode); sync(); } }); });
  $$('[data-m3view]').forEach(function(b){ b.addEventListener('click',function(){ if(api){ api.setView(b.dataset.m3view); sync(); } }); });
  $$('[data-m3light]').forEach(function(b){ b.addEventListener('click',function(){ if(!api||!api.setLight) return; api.setLight(b.dataset.m3light);
    $$('[data-m3light]').forEach(function(x){ x.setAttribute('aria-pressed',String(x===b)); }); }); });
  $$('[data-m3floor]').forEach(function(b){ b.addEventListener('click',function(){ if(api){ api.setMode('floor',Number(b.dataset.m3floor)); sync(); } }); });
  $$('[data-m3zoom]').forEach(function(b){ b.addEventListener('click',function(){ if(api) api.zoom(b.dataset.m3zoom==='in'?0.8:1.25); }); });
  $('[data-m3reset]').addEventListener('click',function(){ if(api){ api.reset(); sync(); } });
  $('#m3dBook').addEventListener('click',function(){ var l=BYN[sel]; if(!l) return;
    var t=String(l.typologie||'').charAt(0); pick('typo', t==='1'?'1 chambre':t==='2'?'2 chambres':t==='3'?'3 chambres':'Indécis');
    lead.appart=l.n; track('choix_appartement','n'+l.n); });
  $('#m3dStart').addEventListener('click',start);
  window.addEventListener('scroll',function(){ if(!tip.hidden) tip.hidden=true; },{passive:true});
  // chargement quand la section approche de l'écran ; si l'utilisateur économise ses données, on attend un clic
  var save = navigator.connection && navigator.connection.saveData;
  if(save){ $('#m3dStart').hidden=false; setLoad('',true); }
  else if('IntersectionObserver' in window){ var io=new IntersectionObserver(function(es){ if(es.some(function(e){ return e.isIntersecting; })){ io.disconnect(); start(); } },{rootMargin:'400px 0px'}); io.observe(view); }
  else start();
  return {
    lots:function(L,snap){ SNAP=snap||null; if(L){ LOTS=L.slice().sort(function(a,b){ return a.n-b.n; }); LOTS.forEach(function(l){ BYN[l.n]=l; }); }
      lotsDone=true; lotsWait.splice(0).forEach(function(f){ f(LOTS); }); counts(); find(false); favUI(); deep();
      var n=$('#m3dSnap'); if(n){ n.hidden=!SNAP; if(SNAP) n.textContent=tx().snap(SNAP); } },
    lang:function(){ card(); find(false); budgetLabels(); var n=$('#m3dSnap'); if(n&&SNAP) n.textContent=tx().snap(SNAP); }
  };
})();

/* ───────────── ROOFTOP : approche d'un point ───────────── */
var roofFrame=$('#roofFrame'), roofCanvas=$('#roofCanvas'), roofSel=-1, IW=1672, IH=941;
function roofLayout(){
  var W=roofFrame.clientWidth, H=roofFrame.clientHeight; if(!W) return;
  var s0=Math.max(W/IW,H/IH), cw=IW*s0, ch=IH*s0;
  roofCanvas.style.width=cw+'px'; roofCanvas.style.height=ch+'px';
  var p = roofSel<0 ? {x:.42,y:.55,z:1} : ROOF[roofSel];
  var z = roofSel<0 ? 1 : p.z*(W<560?.82:1);
  var tx=Math.min(0,Math.max(W-cw*z, W/2-p.x*cw*z)), ty=Math.min(0,Math.max(H-ch*z, H/2-p.y*ch*z));
  roofCanvas.style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')';
  roofCanvas.style.setProperty('--inv',1/z);
}
function roofGo(i,user){
  roofSel = (i===roofSel)?-1:i;
  $$('[data-roof]').forEach(function(b){ b.setAttribute('aria-pressed',String(Number(b.dataset.roof)===roofSel)); });
  $('#roofReset').hidden = roofSel<0;
  var cap=$('#roofCap'), c = roofSel<0 ? ['',''] : ROOF[roofSel][lang];
  $('b',cap).textContent=c[0]; $('span',cap).textContent=c[1]; cap.style.opacity = roofSel<0?0:1;
  roofLayout();
  if(user && roofSel>=0) track('rooftop',ROOF[roofSel].fr[0]);
}
function renderRoofList(){
  var ul=$('#roofList'); ul.innerHTML='';
  $$('.pin',roofCanvas).forEach(function(p){ p.remove(); });
  ROOF.forEach(function(p,i){
    var li=document.createElement('li'), b=document.createElement('button');
    b.type='button'; b.dataset.roof=i; b.setAttribute('aria-pressed',String(i===roofSel));
    b.innerHTML='<i>'+(i+1)+'</i>'+p[lang][0]; b.onclick=function(){ roofGo(i,true); };
    li.appendChild(b); ul.appendChild(li);
    var pin=document.createElement('button'); pin.type='button'; pin.className='pin'; pin.dataset.roof=i;
    pin.style.left=(p.x*100)+'%'; pin.style.top=(p.y*100)+'%'; pin.textContent=i+1;
    pin.setAttribute('aria-label',p[lang][0]); pin.setAttribute('aria-pressed',String(i===roofSel));
    pin.onclick=function(){ roofGo(i,true); }; roofCanvas.appendChild(pin);
  });
  if(roofSel>=0){ var c=ROOF[roofSel][lang]; $('#roofCap b').textContent=c[0]; $('#roofCap span').textContent=c[1]; }
}
$('#roofReset').onclick=function(){ roofGo(roofSel,false); };
window.addEventListener('resize',roofLayout);

/* ───────────── GALERIE ───────────── */
function renderGallery(){
  var rail=$('#rail'); rail.innerHTML='';
  GAL.forEach(function(g){
    var cap=g[lang==='en'?2:1], f=document.createElement('figure');
    f.innerHTML='<button type="button"><img loading="lazy" width="720" height="480" src="'+ASSETS+'/img/'+g[0]+'-s.webp" alt=""></button><figcaption></figcaption>';
    $('img',f).alt=cap; $('figcaption',f).textContent=cap;
    $('button',f).onclick=function(){ $('#lbImg').src=ASSETS+'/img/'+g[0]+'.webp'; $('#lbImg').alt=cap; $('#lbCap').textContent=cap; $('#lb').showModal(); track('galerie',g[0]); };
    rail.appendChild(f);
  });
}
$('#lb').addEventListener('click',function(e){ if(e.target===this) this.close(); });
$$('[data-open]').forEach(function(b){ b.onclick=function(){ $('#'+b.dataset.open).showModal(); }; });

/* ───────────── FORMULAIRE EN DEUX ÉTAPES ───────────── */
var lead = {id:uid(), t0:Date.now()};
var CC_BY_TZ={FR:'+33',BE:'+32',MA:'+212',NL:'+31',GB:'+44',ES:'+34',IT:'+39',DE:'+49',CH:'+41',AE:'+971',US:'+1',CA:'+1'};
if(CC_BY_TZ[TZC[TZ]]) $('#cc').value=CC_BY_TZ[TZC[TZ]];
function digits(s){ return String(s||'').replace(/\D/g,''); }
var started=false;
$('#f1').addEventListener('focusin',function(){ if(!started){ started=true; track('formulaire_debut'); } });
$('#f1').addEventListener('submit',function(e){
  e.preventDefault();
  var name=$('#name').value.trim(), cc=$('#cc').value, num=digits($('#tel').value).replace(/^0+/,'');
  if(cc==='+' ){ var raw=$('#tel').value.trim(); num=digits(raw); cc='+'; }
  var okN = name.length>=3, okT = num.length>=7 && num.length<=13;
  $('#fdName').classList.toggle('bad',!okN); $('#fdTel').classList.toggle('bad',!okT);
  if(!okN){ $('#name').focus(); return; } if(!okT){ $('#tel').focus(); return; }
  if($('#hp').value || Date.now()-lead.t0<1500){ showStep(2); return; }   // robot probable : on n'enregistre rien
  lead.name=name; lead.tel=(cc==='+'?'+':cc)+num; lead.pays=$('#cc').selectedOptions[0].dataset.c||'';
  send({t:'lead',id:lead.id,etape:1,nom:lead.name,tel:lead.tel,pays:lead.pays,type:(lead.typo||'')+(lead.appart?' · N° '+lead.appart:''),visite:lead.visite||''});
  fb('track','Lead'); buildRecap(); showStep(2);
});
$('#f2').addEventListener('submit',function(e){
  e.preventDefault();
  var F=new FormData(this);
  lead.typo=F.get('typo')||''; lead.projet=F.get('projet')||''; lead.visite=F.get('visite')||''; lead.date=F.get('date')||''; lead.moment=F.get('moment')||''; lead.email=String(F.get('email')||'').trim();
  if(lead.name) send({t:'lead',id:lead.id,etape:2,nom:lead.name,tel:lead.tel,pays:lead.pays,type:(lead.typo||'')+(lead.appart?' · N° '+lead.appart:''),projet:lead.projet,visite:lead.visite,date:lead.date,moment:lead.moment,email:lead.email});
  fb('track','Schedule'); buildRecap(); showStep(3);
});
$('#skip').onclick=function(){ buildRecap(); showStep(3); };
function showStep(n){
  $('#f1').hidden = n!==1; $('#f2').hidden = n!==2; $('#done').hidden = n!==3;
  var t = n===2?$('#f2Title'):n===3?$('#doneTitle'):null; if(t) t.focus({preventScroll:true});
  $('#visite').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function buildRecap(){
  var S=STR[lang], L=[S.recap, S.rName+' : '+(lead.name||'')];
  if(lead.typo) L.push(S.rTypo+' : '+lead.typo+(lead.appart?' (n° '+lead.appart+')':''));
  if(lead.projet) L.push(S.rProj+' : '+lead.projet);
  if(lead.visite) L.push(S.rVisit+' : '+lead.visite);
  if(lead.date) L.push(S.rDate+' : '+lead.date+(lead.moment?' ('+lead.moment+')':''));
  recap=L.join('\n'); setWaLinks();
}
function pick(name,val){ var r=$('#f2 input[name="'+name+'"][value="'+val+'"]'); if(r) r.checked=true; lead[name==='typo'?'typo':'visite']=val; }
$$('[data-pick]').forEach(function(a){ a.addEventListener('click',function(){ lead.appart=null; pick('typo',a.dataset.pick); track('choix_type',a.dataset.pick); }); });
$$('[data-visit]').forEach(function(a){ a.addEventListener('click',function(){ pick('visite',a.dataset.visit); }); });
$('#date').min = new Date().toISOString().slice(0,10);

/* ───────────── BROCHURE : le visiteur laisse son numéro, puis elle s'ouvre ───────────── */
(function(){
  var dlg=$('#broDlg'), PDF=ASSETS+'/brochure/Brochure-Le-Quai-57.pdf';
  if(!dlg) return;
  $('#bCc').innerHTML=$('#cc').innerHTML;
  $('#broLink').href=PDF;
  function openPdf(){ window.open(PDF,'_blank','noopener'); track('brochure','ouverte'); }
  $$('[data-ev="brochure"]').forEach(function(a){ a.addEventListener('click',function(e){
    if(lead.name&&lead.tel) return;                     // déjà connu : la brochure s'ouvre directement
    e.preventDefault(); e.stopImmediatePropagation();
    $('#bCc').value=$('#cc').value; $('#bName').value=$('#name').value; $('#bTel').value=$('#tel').value;
    $('#broForm').hidden=false; $('#broDone').hidden=true; dlg.showModal(); track('brochure','formulaire');
  },true); });
  $('#broForm').addEventListener('submit',function(e){
    e.preventDefault();
    var name=$('#bName').value.trim(), cc=$('#bCc').value, num=digits($('#bTel').value).replace(/^0+/,'');
    var okN=name.length>=3, okT=num.length>=7&&num.length<=13;
    $('#bfName').classList.toggle('bad',!okN); $('#bfTel').classList.toggle('bad',!okT);
    if(!okN){ $('#bName').focus(); return; } if(!okT){ $('#bTel').focus(); return; }
    lead.name=name; lead.tel=(cc==='+'?'+':cc)+num; lead.pays=$('#bCc').selectedOptions[0].dataset.c||'';
    $('#name').value=name; $('#cc').value=cc; $('#tel').value=$('#bTel').value;     // le formulaire de visite est déjà rempli
    send({t:'lead',id:lead.id,etape:1,nom:lead.name,tel:lead.tel,pays:lead.pays,type:'Brochure',visite:''});
    fb('track','Lead'); buildRecap();
    $('#broForm').hidden=true; $('#broDone').hidden=false; openPdf();
  });
})();


/* ───────────── CLICS SUIVIS ───────────── */
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a,button'); if(!a) return;
  if(a.dataset.wa!==undefined){ track('whatsapp',a.dataset.wa||'bouton'); fb('track','Contact'); }
  else if(a.dataset.cta){ track('bouton_visite',a.dataset.cta); }
  else if(a.dataset.ev){ track(a.dataset.ev); }
  if(a.dataset.lang){ setLang(a.dataset.lang,true); }
});

var hv=$('.hero-vid');
if(hv){ var showHv=function(){ hv.classList.add('on'); }; if(hv.readyState>=3) showHv(); else hv.addEventListener('canplay',showHv,{once:true});
  if(navigator.connection&&navigator.connection.saveData){ hv.removeAttribute('autoplay'); hv.pause(); } }
var filmV=$('#film video'), filmSeen=false;
filmV.addEventListener('play',function(){ if(!filmSeen){ filmSeen=true; track('film'); } });

/* ───────────── BARRE BASSE (mobile) + CARTE ───────────── */
if('IntersectionObserver' in window){
  var bar=$('#bar'), seen={};
  var io=new IntersectionObserver(function(es){ es.forEach(function(en){ seen[en.target.id]=en.isIntersecting; }); bar.classList.toggle('show', !seen.visite && window.scrollY>300); },{threshold:.15});
  io.observe($('#visite'));
  window.addEventListener('scroll',function(){ bar.classList.toggle('show', !seen.visite && window.scrollY>300); },{passive:true});
  var mio=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ var f=en.target; f.src=f.dataset.src; mio.disconnect(); } }); },{rootMargin:'400px'});
  mio.observe($('.map iframe'));
  var rio=new IntersectionObserver(function(es){ if(es[0].isIntersecting){ roofLayout(); rio.disconnect(); } }); rio.observe(roofFrame);
}else{ $('.map iframe').src=$('.map iframe').dataset.src; }

/* ───────────── DÉMARRAGE ───────────── */
var want = QS.get('lang') || store('localStorage','lq57_lang') || (/^en/i.test(navigator.language||'')?'en':'fr');
setLang(want,false);
roofGo(-1,false); roofSel=-1; roofLayout();
loadLots();
send({t:'hit',page:location.pathname,ref:(document.referrer||'').slice(0,120)});
