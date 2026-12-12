/* URL de l'application web Google Apps Script : la même que dans index.html */
var SHEET_URL = 'https://script.google.com/macros/s/AKfycbzEpK-ZhSN2oEhNIOzOXQkktWroW7wun9wOjbRTk-eMg7q-_ugiJSVdWAP0GjzFhA5j/exec';

function $(s){return document.querySelector(s);}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function mem(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return null;}
var days=30, token=mem('lq57_dash')||'', demo=false;
var ACTIONS={whatsapp:'Clics WhatsApp',bouton_visite:'Clics « Réserver ma visite »',formulaire_debut:'Formulaires commencés',rooftop:'Points du rooftop ouverts',brochure:'Brochures téléchargées',galerie:'Images agrandies',choix_type:'Types choisis',itineraire:'Itinéraires ouverts',maquette:'Maquette 3D ouverte'};

function jsonp(url,cb){
  var name='lq57cb'+Date.now(), s=document.createElement('script'), done=false;
  var t=setTimeout(function(){ if(done)return; done=true; cleanup(); cb(null); },20000);
  function cleanup(){ delete window[name]; s.remove(); clearTimeout(t); }
  window[name]=function(d){ if(done)return; done=true; cleanup(); cb(d); };
  s.onerror=function(){ if(done)return; done=true; cleanup(); cb(null); };
  s.src=url+(url.indexOf('?')<0?'?':'&')+'callback='+name; document.head.appendChild(s);
}
function load(){
  if(demo) return render(sample(days));
  $('#maj').textContent='Chargement…';
  jsonp(SHEET_URL+'?action=stats&days='+days+'&token='+encodeURIComponent(token),function(d){
    if(!d){ $('#maj').textContent='Le script du Google Sheet ne répond pas. Vérifiez SHEET_URL et le déploiement.'; return; }
    if(d.error){ mem('lq57_dash',null); token=''; show(false,'Code incorrect. Vérifiez la valeur de TOKEN dans le script.'); return; }
    mem('lq57_dash',token); render(d);
  });
}
function show(app,msg){ $('#app').hidden=!app; $('#login').hidden=app; $('#loginErr').textContent=msg||''; }

function render(d){
  show(true); $('#demoBanner').hidden=!demo;
  var t=d.totaux;
  $('#kV').textContent=t.visiteurs; $('#kL').textContent=t.leads; $('#kD').textContent=t.demandes;
  $('#kC').textContent = t.visiteurs ? (Math.round(t.leads/t.visiteurs*1000)/10+' %').replace('.',',') : '–';
  $('#maj').textContent='Mis à jour le '+d.maj;
  bars('#cV',d.serie,'visiteurs',function(n){return n+(n>1?' visiteurs':' visiteur');});
  bars('#cL',d.serie,'leads',function(n,p){return n+(n>1?' leads':' lead')+(p.demandes?' dont '+p.demandes+(p.demandes>1?' demandes de visite':' demande de visite'):'');});
  duo('#tS',d.sources,'Source'); duo('#tP',d.pays,'Pays');
  solo('#tT',d.types,function(k){return k;}); solo('#tA',d.actions,function(k){return ACTIONS[k]||k;});
  leads(d.leads);
}
function frDay(iso){ var p=iso.split('-'); return p[2]+'/'+p[1]; }
function bars(sel,serie,key,label){
  var box=$(sel), W=560,H=190,L=30,R=6,T=10,B=24, n=serie.length;
  var max=Math.max.apply(null,serie.map(function(p){return p[key];}).concat([1]));
  var top=max<=4?4:Math.ceil(max/4)*4, step=(W-L-R)/n, bw=Math.max(2,Math.min(26,step-2));
  var y=function(v){return T+(H-T-B)*(1-v/top);};
  var g='';
  [0,top/2,top].forEach(function(v){ g+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#EFE6D8"/><text x="'+(L-6)+'" y="'+(y(v)+4)+'" text-anchor="end">'+v+'</text>'; });
  var every=Math.ceil(n/6);
  serie.forEach(function(p,i){
    var x=L+i*step+(step-bw)/2, v=p[key], h=Math.max(v?2:0,H-B-y(v)), r=Math.min(4,bw/2,h);
    if(v) g+='<path class="bar" data-i="'+i+'" d="M'+x+' '+(H-B)+'V'+(H-B-h+r)+'q0 -'+r+' '+r+' -'+r+'h'+(bw-2*r)+'q'+r+' 0 '+r+' '+r+'V'+(H-B)+'z"/>';
    if(i%every===0||i===n-1) g+='<text x="'+(x+bw/2)+'" y="'+(H-6)+'" text-anchor="middle">'+frDay(p.d)+'</text>';
    g+='<rect class="hit" data-i="'+i+'" x="'+(L+i*step)+'" y="'+T+'" width="'+step+'" height="'+(H-T-B)+'"/>';
  });
  box.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc($(sel).parentNode.querySelector('h2').textContent)+'">'+g+'</svg><div class="tip"></div>';
  var tip=box.querySelector('.tip'), svg=box.querySelector('svg');
  svg.addEventListener('pointermove',function(e){
    var i=e.target.dataset&&e.target.dataset.i; if(i===undefined){ tip.style.opacity=0; return; }
    var p=serie[i], k=svg.clientWidth/W;
    tip.textContent=frDay(p.d)+' · '+label(p[key],p); tip.style.left=((L+i*step+step/2)*k)+'px'; tip.style.top=(y(p[key])*k)+'px'; tip.style.opacity=1;
    svg.querySelectorAll('.bar').forEach(function(b){ b.classList.toggle('dim',b.dataset.i!==String(i)); });
  });
  svg.addEventListener('pointerleave',function(){ tip.style.opacity=0; svg.querySelectorAll('.bar').forEach(function(b){ b.classList.remove('dim'); }); });
}
function duo(sel,rows,head){
  if(!rows.length){ $(sel).innerHTML='<p class="empty">Aucune donnée sur la période.</p>'; return; }
  var max=Math.max.apply(null,rows.map(function(r){return r.visiteurs;}).concat([1]));
  $(sel).innerHTML='<table><thead><tr><th>'+head+'</th><th class="n">Visiteurs</th><th class="n">Leads</th></tr></thead><tbody>'+rows.slice(0,10).map(function(r){
    return '<tr><td>'+esc(r.k)+'<span class="mag" style="width:'+Math.round(r.visiteurs/max*100)+'%"></span></td><td class="n">'+r.visiteurs+'</td><td class="n">'+r.leads+'</td></tr>'; }).join('')+'</tbody></table>';
}
function solo(sel,rows,name){
  if(!rows.length){ $(sel).innerHTML='<p class="empty">Aucune donnée sur la période.</p>'; return; }
  $(sel).innerHTML='<table><tbody>'+rows.map(function(r){ return '<tr><td>'+esc(name(r.k))+'</td><td class="n">'+r.n+'</td></tr>'; }).join('')+'</tbody></table>';
}
function leads(rows){
  if(!rows.length){ $('#tL').innerHTML='<p class="empty">Pas encore de lead sur la période. Dès qu’un visiteur remplit le formulaire, il apparaît ici.</p>'; return; }
  $('#tL').innerHTML='<table><thead><tr><th>Date</th><th>Nom</th><th>WhatsApp</th><th>Pays</th><th>Type</th><th>Visite</th><th>Date souhaitée</th><th>Source</th><th>Statut</th></tr></thead><tbody>'+rows.map(function(r){
    var num=String(r.tel||'').replace(/\D/g,'');
    return '<tr><td>'+esc(r.date)+'</td><td>'+esc(r.nom)+'</td><td><a class="wa" target="_blank" rel="noopener" href="https://wa.me/'+num+'">'+esc(r.tel)+'</a></td><td>'+esc(r.pays)+'</td><td>'+esc(r.type)+'</td>'+
      '<td>'+(r.etape==='Demande de visite'?'<span class="pill req">'+esc(r.visite||'Demandée')+'</span>':'<span class="pill">Contact seul</span>')+'</td><td>'+esc(r.souhait)+'</td><td>'+esc(r.source)+(r.annonce?' · '+esc(r.annonce):'')+'</td><td>'+esc(r.statut)+'</td></tr>'; }).join('')+'</tbody></table>';
}

/* Exemple : données fictives, clairement signalées par le bandeau */
function sample(n){
  var serie=[], now=Date.now(), seed=7, rnd=function(){ seed=(seed*9301+49297)%233280; return seed/233280; }, V=0,Lt=0,D=0;
  for(var i=n-1;i>=0;i--){ var d=new Date(now-i*864e5), v=Math.round(18+rnd()*40), l=rnd()<.55?Math.round(rnd()*3):0, q=Math.min(l,rnd()<.4?1:0);
    serie.push({d:d.toISOString().slice(0,10),visiteurs:v,leads:l,demandes:q}); V+=v; Lt+=l; D+=q; }
  return {maj:new Date().toLocaleString('fr-FR').slice(0,16), totaux:{visiteurs:V,leads:Lt,demandes:D}, serie:serie,
    sources:[{k:'instagram',visiteurs:Math.round(V*.72),leads:Math.round(Lt*.8)},{k:'direct',visiteurs:Math.round(V*.2),leads:Math.round(Lt*.15)},{k:'google.com',visiteurs:Math.round(V*.08),leads:Lt-Math.round(Lt*.8)-Math.round(Lt*.15)}],
    pays:[{k:'FR',visiteurs:Math.round(V*.5),leads:Math.round(Lt*.5)},{k:'BE',visiteurs:Math.round(V*.2),leads:Math.round(Lt*.2)},{k:'MA',visiteurs:Math.round(V*.3),leads:Lt-Math.round(Lt*.5)-Math.round(Lt*.2)}],
    types:[{k:'2 chambres',n:Math.round(Lt*.6)},{k:'1 chambre',n:Math.round(Lt*.25)},{k:'3 chambres',n:Lt-Math.round(Lt*.6)-Math.round(Lt*.25)}],
    actions:[{k:'whatsapp',n:Math.round(V*.06)},{k:'rooftop',n:Math.round(V*.3)},{k:'brochure',n:Math.round(V*.04)}],
    leads:[{date:'09/12 21:40',etape:'Demande de visite',nom:'Exemple A.',tel:'+33600000000',pays:'FR',type:'2 chambres',visite:'Visio WhatsApp',souhait:'2027-01-15 Soir',source:'instagram',annonce:'reel_rooftop',statut:'Nouveau'},
           {date:'09/12 18:05',etape:'Contact',nom:'Exemple B.',tel:'+32400000000',pays:'BE',type:'',visite:'',souhait:'',source:'instagram',annonce:'post_rooftop',statut:'Contacté'}]};
}

document.querySelectorAll('[data-days]').forEach(function(b){ b.onclick=function(){ days=Number(b.dataset.days); document.querySelectorAll('[data-days]').forEach(function(x){ x.setAttribute('aria-pressed',String(x===b)); }); load(); }; });
$('#refresh').onclick=load;
$('#logout').onclick=function(){ mem('lq57_dash',null); token=''; demo=false; show(false); };
$('#demoBtn').onclick=function(){ demo=true; load(); };
$('#loginForm').onsubmit=function(e){ e.preventDefault(); token=$('#code').value.trim(); demo=false;
  if(!SHEET_URL){ $('#loginErr').textContent='SHEET_URL est vide dans ce fichier. Collez-y l’URL du script (voir LISEZ-MOI).'; return; }
  if(token) load(); };
if(token && SHEET_URL) load(); else show(false);
setInterval(function(){ if(!$('#app').hidden && !demo && document.visibilityState==='visible') load(); },120000);
