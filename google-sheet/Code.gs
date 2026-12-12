/**
 * LE QUAI 57 · Google Sheet des visiteurs, des leads et des demandes de visite
 * --------------------------------------------------------------------------
 * Ce script reçoit ce que le site envoie et le range dans trois onglets :
 *   « Leads »      une ligne par personne qui a rempli le formulaire
 *   « Visiteurs »  une ligne par ouverture du site
 *   « Actions »    les clics suivis (WhatsApp, brochure, rooftop, etc.)
 * Il sert aussi les chiffres du tableau de bord (dashboard.html).
 *
 * Installation : voir LISEZ-MOI.md (5 minutes).
 */

/* ───────── RÉGLAGES ───────── */
var TOKEN = 'CODE-A-CHANGER';   // code demandé par le tableau de bord : mettre le même que dans le script Google
var NOTIFY_EMAIL = 'auto';       // e-mail prévenu à chaque nouveau lead : 'auto' = le compte Google propriétaire du Sheet, '' = pas d'e-mail
var TZ = 'Africa/Casablanca';

var STATUTS = ['Nouveau', 'Contacté', 'Visite planifiée', 'Visite faite', 'Réservé', 'Sans suite'];
var TABS = {
  leads:  { name: 'Leads',     head: ['Date', 'ID', 'Étape', 'Nom', 'Téléphone', 'Pays', 'E-mail', 'Type', 'Projet', 'Visite', 'Date souhaitée', 'Moment', 'Source', 'Campagne', 'Annonce', 'Langue', 'Appareil', 'Statut', 'Notes'] },
  hits:   { name: 'Visiteurs', head: ['Date', 'Visiteur', 'Session', 'Pays (estimé)', 'Source', 'Campagne', 'Annonce', 'Appareil', 'Langue', 'Page', 'Provenance'] },
  events: { name: 'Actions',   head: ['Date', 'Visiteur', 'Action', 'Détail', 'Source', 'Campagne'] }
};

/* ───────── À LANCER UNE FOIS : crée les onglets ───────── */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(TABS).forEach(function (k) { tab_(ss, TABS[k]); });
  var leads = ss.getSheetByName(TABS.leads.name);
  var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUTS, true).setAllowInvalid(true).build();
  leads.getRange(2, 18, leads.getMaxRows() - 1, 1).setDataValidation(rule);
  var first = ss.getSheetByName('Feuille 1') || ss.getSheetByName('Sheet1');
  if (first && first.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(first);
  ss.setSpreadsheetTimeZone(TZ);
}

function tab_(ss, def) {
  var sh = ss.getSheetByName(def.name) || ss.insertSheet(def.name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, def.head.length).setValues([def.head]).setFontWeight('bold').setBackground('#2B2420').setFontColor('#F2E8DA');
    sh.setFrozenRows(1);
    // tout en texte brut sauf la date : un numéro « +336… » reste tel quel, rien n'est lu comme une formule
    sh.getRange(1, 2, sh.getMaxRows(), def.head.length - 1).setNumberFormat('@');
    sh.getRange(2, 1, sh.getMaxRows() - 1, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  }
  return sh;
}

/* ───────── RÉCEPTION DES ENVOIS DU SITE ───────── */
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try { route_(d); } finally { lock.releaseLock(); }
  } catch (err) {
    console.error(err);
  }
  return ContentService.createTextOutput('ok');
}

function route_(d) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), now = new Date();
  if (d.t === 'hit') {
    tab_(ss, TABS.hits).appendRow([now, s_(d.vid), s_(d.sid), s_(d.pays), s_(d.src), s_(d.camp), s_(d.cont), s_(d.dev), s_(d.lang), s_(d.page), s_(d.ref)]);
  } else if (d.t === 'event') {
    tab_(ss, TABS.events).appendRow([now, s_(d.vid), s_(d.ev), s_(d.detail), s_(d.src), s_(d.camp)]);
  } else if (d.t === 'lead') {
    lead_(ss, d, now);
  }
}

function lead_(ss, d, now) {
  var sh = tab_(ss, TABS.leads), id = s_(d.id), row = 0;
  if (!id || !d.nom || !d.tel) return;
  if (sh.getLastRow() > 1) {
    var hit = sh.getRange(2, 2, sh.getLastRow() - 1, 1).createTextFinder(id).matchEntireCell(true).findNext();
    if (hit) row = hit.getRow();
  }
  var etape = Number(d.etape) === 2 ? 'Demande de visite' : 'Contact';
  var tel = '+' + String(d.tel).replace(/\D/g, '').slice(0, 15);
  if (!row) {
    var vals = [now, id, etape, s_(d.nom), tel, s_(d.pays), s_(d.email), s_(d.type), s_(d.projet), s_(d.visite), s_(d.date), s_(d.moment),
      s_(d.src), s_(d.camp), s_(d.cont), s_(d.lang), s_(d.dev), 'Nouveau', ''];
    row = sh.getLastRow() + 1;
    // la ligne est passée en texte avant d'écrire : « +33… » garde son +, « 2026-12-20 » reste tel quel
    sh.getRange(row, 2, 1, vals.length - 1).setNumberFormat('@');
    sh.getRange(row, 1).setNumberFormat('dd/MM/yyyy HH:mm');
    sh.getRange(row, 1, 1, vals.length).setValues([vals]);
  } else {
    sh.getRange(row, 3).setValue(etape);
    sh.getRange(row, 7, 1, 6).setValues([[s_(d.email), s_(d.type), s_(d.projet), s_(d.visite), s_(d.date), s_(d.moment)]]);
  }
  var to = NOTIFY_EMAIL === 'auto' ? Session.getEffectiveUser().getEmail() : NOTIFY_EMAIL;
  if (to) {
    try {
      MailApp.sendEmail(to,
        'Le Quai 57 · ' + (etape === 'Contact' ? 'nouveau contact' : 'demande de visite') + ' : ' + s_(d.nom),
        [s_(d.nom), tel, 'WhatsApp : https://wa.me/' + tel.slice(1), '',
          'Type : ' + s_(d.type), 'Projet : ' + s_(d.projet), 'Visite : ' + s_(d.visite),
          'Date souhaitée : ' + s_(d.date) + ' ' + s_(d.moment), 'E-mail : ' + s_(d.email), '',
          'Source : ' + s_(d.src) + ' / ' + s_(d.camp) + ' / ' + s_(d.cont)].join('\n'));
    } catch (err) { console.error(err); }
  }
}

/** Texte court, sans caractère de début qui pourrait être lu comme une formule. */
function s_(v) {
  return String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').replace(/^[=+\-@\s]+/, '').slice(0, 200);
}

/* ───────── CHIFFRES POUR LE TABLEAU DE BORD ───────── */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action !== 'stats') return ContentService.createTextOutput('Le Quai 57 : script actif.');
  var res = (p.token && p.token === TOKEN) ? stats_(Math.min(365, Math.max(1, Number(p.days) || 30))) : { error: 'code' };
  var txt = JSON.stringify(res);
  if (p.callback && /^[A-Za-z_$][\w$]*$/.test(p.callback)) {
    return ContentService.createTextOutput(p.callback + '(' + txt + ')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
}

function stats_(days) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var now = new Date(), DAY = 86400000;
  var day = function (d) { return Utilities.formatDate(d, TZ, 'yyyy-MM-dd'); };
  var isDate = function (v) { return Object.prototype.toString.call(v) === '[object Date]' && !isNaN(v); };
  var series = {}, i;
  for (i = days - 1; i >= 0; i--) { var k0 = day(new Date(now.getTime() - i * DAY)); series[k0] = { d: k0, visiteurs: 0, leads: 0, demandes: 0 }; }
  var rows = function (def) {
    var sh = ss.getSheetByName(def.name);
    if (!sh || sh.getLastRow() < 2) return [];
    return sh.getRange(2, 1, sh.getLastRow() - 1, def.head.length).getValues()
      .filter(function (r) { return isDate(r[0]) && series[day(r[0])]; });
  };
  var bump = function (o, k, f) { k = k || '(inconnu)'; o[k] = o[k] || { visiteurs: 0, leads: 0 }; o[k][f]++; };

  var seenDay = {}, seenAll = {}, sessions = {}, bySrc = {}, byPays = {};
  rows(TABS.hits).forEach(function (r) {
    var k = day(r[0]), v = r[1];
    sessions[r[2]] = 1;
    if (!seenDay[k + v]) { seenDay[k + v] = 1; if (series[k]) series[k].visiteurs++; }
    if (!seenAll[v]) { seenAll[v] = 1; bump(bySrc, r[4], 'visiteurs'); bump(byPays, r[3], 'visiteurs'); }
  });

  var byType = {}, byStatut = {}, leads = [], demandes = 0;
  rows(TABS.leads).forEach(function (r) {
    var k = day(r[0]), isReq = r[2] === 'Demande de visite';
    if (series[k]) { series[k].leads++; if (isReq) series[k].demandes++; }
    if (isReq) demandes++;
    bump(bySrc, r[12], 'leads'); bump(byPays, r[5], 'leads');
    var ty = String(r[7] || '').split(' · ')[0] || '(non précisé)';   // « 2 chambres · N° 23 » compte comme « 2 chambres »
    byType[ty] = (byType[ty] || 0) + 1;
    byStatut[r[17] || 'Nouveau'] = (byStatut[r[17] || 'Nouveau'] || 0) + 1;
    leads.push({ date: Utilities.formatDate(r[0], TZ, 'dd/MM HH:mm'), etape: r[2], nom: r[3], tel: r[4], pays: r[5], type: r[7], projet: r[8],
      visite: r[9], souhait: (r[10] + ' ' + r[11]).trim(), source: r[12], campagne: r[13], annonce: r[14], statut: r[17] || 'Nouveau' });
  });

  var actions = {};
  rows(TABS.events).forEach(function (r) { actions[r[2]] = (actions[r[2]] || 0) + 1; });

  var list = function (o) { return Object.keys(o).map(function (k) { return { k: k, visiteurs: o[k].visiteurs, leads: o[k].leads }; }).sort(function (a, b) { return (b.leads - a.leads) || (b.visiteurs - a.visiteurs); }); };
  var count = function (o) { return Object.keys(o).map(function (k) { return { k: k, n: o[k] }; }).sort(function (a, b) { return b.n - a.n; }); };
  var visiteurs = Object.keys(seenAll).length;
  return {
    ok: true, maj: Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy HH:mm'), jours: days,
    totaux: { visiteurs: visiteurs, sessions: Object.keys(sessions).length, leads: leads.length, demandes: demandes },
    serie: Object.keys(series).sort().map(function (k) { return series[k]; }),
    sources: list(bySrc), pays: list(byPays), types: count(byType), statuts: count(byStatut), actions: count(actions),
    leads: leads.reverse().slice(0, 200)
  };
}
