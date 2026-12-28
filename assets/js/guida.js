/* Guida Venezia integrata nel sito 6342. I dati restano in app/data/*.json */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var lang = (document.documentElement.lang || 'it').slice(0, 2);
  if (['it', 'en', 'de', 'fr'].indexOf(lang) < 0) lang = 'it';
  var PAGE = document.body.getAttribute('data-page') || '';
  var REST = { ll: [45.43875, 12.34244], tel: '+390414768410', name: 'Spaghetteria 6342 a le Tole' };
  var LOCALE = { it: 'it-IT', en: 'en-GB', de: 'de-DE', fr: 'fr-FR' };

  var T = {
    it: {
      tideTitle: 'Marea a Venezia', tideHigh: 'Alta', tideLow: 'Bassa', tideNow: 'Punta della Salute: {c} cm',
      tideForecast: 'Previsione ufficiale emessa alle {t}', tideLink: 'Centro Maree del Comune',
      tideStale: 'Previsione non aggiornata di recente: verifica sempre sul Centro Maree.',
      tideMissing: 'Previsione maree non disponibile. Consulta il Centro Maree del Comune.',
      cdaTitle: 'Contributo di accesso', cdaToday: 'Oggi si paga il contributo di accesso',
      cdaHours: 'dalle {a} alle {b}', cdaOff: 'Oggi non si paga il contributo di accesso',
      cdaNext: 'Prossime date: dal {d}', cdaPay: 'Paga o registra l\'esenzione', cdaInfo: 'Info ufficiali',
      cdaDates: 'Date 2027', wxTitle: 'Meteo a Venezia', wxNone: 'Meteo non disponibile al momento.',
      updated: 'Aggiornato il', fToday: 'Oggi', fWeek: 'Questa settimana', fMonth: 'Prossimi 30 giorni', fAll: 'Tutti',
      cAll: 'Tutto', cMostra: 'Mostre', cMusica: 'Musica', cDanza: 'Danza', cFesta: 'Feste e tradizioni',
      none: 'Nessun evento con questi filtri.', inCorso: 'In corso', today: 'Oggi', tonight: 'Stasera', tomorrow: 'Domani',
      inDays: 'Tra {n} giorni', lastDays: 'Ultimi giorni', until: 'fino al {d}', from: 'dal {d}',
      untilApprox: 'fino a {d}', free: 'Ingresso libero', official: 'Sito ufficiale', addCal: 'Calendario',
      share: 'Condividi', source: 'Fonte', go: 'Portami lì', callShort: 'Chiama', copied: 'Link copiato',
      near: 'a {m} m in linea d\'aria', mapOffline: 'Mappa non disponibile: ecco la lista dei servizi.',
      list: 'Lista', map: 'Mappa', locating: 'Cerco la tua posizione…', noGeo: 'Posizione non disponibile',
      eventsNote: 'Date e orari dalle pagine ufficiali. Verifica sempre il link prima di andare.',
      numNote: 'Ogni numero viene da una fonte ufficiale. In caso di pericolo chiama il 112.',
      cat: { ristorante: 'Il 6342', vaporetto: 'Vaporetto', gondola: 'Gondole', taxi: 'Taxi acqueo', farmacia: 'Farmacie', ospedale: 'Ospedale', atm: 'Bancomat', wc: 'WC pubblici', info: 'Info turistiche', arte: 'Arte vicina', eventi: 'Eventi', fontana: 'Fontane', traghetto: 'Traghetto', bagagli: 'Bagagli' }
    },
    en: {
      tideTitle: 'Tide in Venice', tideHigh: 'High', tideLow: 'Low', tideNow: 'Punta della Salute: {c} cm',
      tideForecast: 'Official forecast issued at {t}', tideLink: 'City Tide Centre',
      tideStale: 'The forecast is not recent: always check the official Tide Centre.',
      tideMissing: 'Tide forecast unavailable. Check the City Tide Centre.',
      cdaTitle: 'Venice Access Fee', cdaToday: 'The access fee applies today',
      cdaHours: 'from {a} to {b}', cdaOff: 'The access fee does not apply today',
      cdaNext: 'Next dates: from {d}', cdaPay: 'Pay or register an exemption', cdaInfo: 'Official info',
      cdaDates: '2027 dates', wxTitle: 'Weather in Venice', wxNone: 'Weather unavailable right now.',
      updated: 'Updated', fToday: 'Today', fWeek: 'This week', fMonth: 'Next 30 days', fAll: 'All',
      cAll: 'All', cMostra: 'Exhibitions', cMusica: 'Music', cDanza: 'Dance', cFesta: 'Festivals',
      none: 'No events with these filters.', inCorso: 'On now', today: 'Today', tonight: 'Tonight', tomorrow: 'Tomorrow',
      inDays: 'In {n} days', lastDays: 'Last days', until: 'until {d}', from: 'from {d}',
      untilApprox: 'until {d}', free: 'Free entry', official: 'Official site', addCal: 'Calendar',
      share: 'Share', source: 'Source', go: 'Take me', callShort: 'Call', copied: 'Link copied',
      near: '{m} m as the crow flies', mapOffline: 'Map unavailable: here is the list of services.',
      list: 'List', map: 'Map', locating: 'Finding your position…', noGeo: 'Location unavailable',
      eventsNote: 'Dates and times from official pages. Always check the link before you go.',
      numNote: 'Every number comes from an official source. In danger, call 112.',
      cat: { ristorante: '6342', vaporetto: 'Waterbus', gondola: 'Gondolas', taxi: 'Water taxi', farmacia: 'Pharmacies', ospedale: 'Hospital', atm: 'ATMs', wc: 'Public toilets', info: 'Tourist info', arte: 'Art nearby', eventi: 'Events', fontana: 'Fountains', traghetto: 'Traghetto', bagagli: 'Luggage' }
    },
    de: {
      tideTitle: 'Gezeiten in Venedig', tideHigh: 'Hoch', tideLow: 'Niedrig', tideNow: 'Punta della Salute: {c} cm',
      tideForecast: 'Offizielle Vorhersage um {t}', tideLink: 'Gezeitenzentrum der Stadt',
      tideStale: 'Die Vorhersage ist nicht aktuell: bitte das Gezeitenzentrum prüfen.',
      tideMissing: 'Gezeitenvorhersage nicht verfügbar. Bitte das Gezeitenzentrum öffnen.',
      cdaTitle: 'Zugangsbeitrag', cdaToday: 'Heute gilt der Zugangsbeitrag',
      cdaHours: 'von {a} bis {b}', cdaOff: 'Heute gilt der Zugangsbeitrag nicht',
      cdaNext: 'Nächste Termine: ab {d}', cdaPay: 'Zahlen oder Befreiung melden', cdaInfo: 'Offizielle Infos',
      cdaDates: 'Termine 2027', wxTitle: 'Wetter in Venedig', wxNone: 'Wetter derzeit nicht verfügbar.',
      updated: 'Aktualisiert am', fToday: 'Heute', fWeek: 'Diese Woche', fMonth: 'Nächste 30 Tage', fAll: 'Alle',
      cAll: 'Alles', cMostra: 'Ausstellungen', cMusica: 'Musik', cDanza: 'Tanz', cFesta: 'Feste',
      none: 'Keine Veranstaltungen mit diesen Filtern.', inCorso: 'Läuft', today: 'Heute', tonight: 'Heute Abend', tomorrow: 'Morgen',
      inDays: 'In {n} Tagen', lastDays: 'Letzte Tage', until: 'bis {d}', from: 'ab {d}',
      untilApprox: 'bis {d}', free: 'Eintritt frei', official: 'Offizielle Seite', addCal: 'Kalender',
      share: 'Teilen', source: 'Quelle', go: 'Hinführen', callShort: 'Anrufen', copied: 'Link kopiert',
      near: '{m} m Luftlinie', mapOffline: 'Karte nicht verfügbar: hier die Liste der Services.',
      list: 'Liste', map: 'Karte', locating: 'Standort wird gesucht…', noGeo: 'Standort nicht verfügbar',
      eventsNote: 'Daten und Zeiten von den offiziellen Seiten. Bitte vor dem Besuch prüfen.',
      numNote: 'Jede Nummer stammt aus einer offiziellen Quelle. Im Notfall 112 wählen.',
      cat: { ristorante: '6342', vaporetto: 'Vaporetto', gondola: 'Gondeln', taxi: 'Wassertaxi', farmacia: 'Apotheken', ospedale: 'Krankenhaus', atm: 'Geldautomaten', wc: 'Toiletten', info: 'Touristinfo', arte: 'Kunst', eventi: 'Events', fontana: 'Brunnen', traghetto: 'Traghetto', bagagli: 'Gepäck' }
    },
    fr: {
      tideTitle: 'Marée à Venise', tideHigh: 'Haute', tideLow: 'Basse', tideNow: 'Punta della Salute : {c} cm',
      tideForecast: 'Prévision officielle émise à {t}', tideLink: 'Centre des marées',
      tideStale: 'La prévision n\'est pas récente : vérifiez toujours le Centre des marées.',
      tideMissing: 'Prévision de marée indisponible. Consultez le Centre des marées.',
      cdaTitle: 'Contribution d\'accès', cdaToday: 'La contribution d\'accès s\'applique aujourd\'hui',
      cdaHours: 'de {a} à {b}', cdaOff: 'La contribution d\'accès ne s\'applique pas aujourd\'hui',
      cdaNext: 'Prochaines dates : à partir du {d}', cdaPay: 'Payer ou déclarer l\'exonération', cdaInfo: 'Infos officielles',
      cdaDates: 'Dates 2027', wxTitle: 'Météo à Venise', wxNone: 'Météo indisponible pour le moment.',
      updated: 'Mis à jour le', fToday: 'Aujourd\'hui', fWeek: 'Cette semaine', fMonth: '30 prochains jours', fAll: 'Tout',
      cAll: 'Tout', cMostra: 'Expositions', cMusica: 'Musique', cDanza: 'Danse', cFesta: 'Fêtes',
      none: 'Aucun événement avec ces filtres.', inCorso: 'En cours', today: 'Aujourd\'hui', tonight: 'Ce soir', tomorrow: 'Demain',
      inDays: 'Dans {n} jours', lastDays: 'Derniers jours', until: 'jusqu\'au {d}', from: 'à partir du {d}',
      untilApprox: 'jusqu\'à {d}', free: 'Entrée libre', official: 'Site officiel', addCal: 'Calendrier',
      share: 'Partager', source: 'Source', go: 'M\'y emmener', callShort: 'Appeler', copied: 'Lien copié',
      near: 'à {m} m à vol d\'oiseau', mapOffline: 'Carte indisponible : voici la liste des services.',
      list: 'Liste', map: 'Carte', locating: 'Recherche de votre position…', noGeo: 'Position indisponible',
      eventsNote: 'Dates et horaires issus des pages officielles. Vérifiez toujours le lien avant de partir.',
      numNote: 'Chaque numéro provient d\'une source officielle. En cas de danger, appelez le 112.',
      cat: { ristorante: '6342', vaporetto: 'Vaporetto', gondola: 'Gondoles', taxi: 'Bateau-taxi', farmacia: 'Pharmacies', ospedale: 'Hôpital', atm: 'Distributeurs', wc: 'Toilettes', info: 'Infos touristiques', arte: 'Art à proximité', eventi: 'Événements', fontana: 'Fontaines', traghetto: 'Traghetto', bagagli: 'Bagages' }
    }
  };

  function t(k, v) {
    var s = (T[lang] && T[lang][k]) != null ? T[lang][k] : T.it[k];
    if (v && typeof s === 'string') Object.keys(v).forEach(function (x) { s = s.replace('{' + x + '}', v[x]); });
    return s;
  }
  function L(o) { if (!o) return ''; if (typeof o === 'string') return o; return o[lang] || o.en || o.it || ''; }
  function catName(c) { return (t('cat') && t('cat')[c]) || c; }

  var qd = new URLSearchParams(location.search).get('oggi');
  var NOW = qd ? new Date(qd + 'T' + (new URLSearchParams(location.search).get('ora') || '12:00') + ':00') : new Date();
  function day(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  var TODAY = day(ymd(NOW));
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function diffDays(a, b) { return Math.round((day(ymd(b)) - day(ymd(a))) / 864e5); }
  function fmt(d, o) { return d.toLocaleDateString(LOCALE[lang], o); }
  function fmtTime(dt) { return dt.toLocaleTimeString(LOCALE[lang], { hour: '2-digit', minute: '2-digit' }); }

  var D = {};
  function load(name) {
    return fetch(BASE + 'app/data/' + name + '.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(name);
      return r.json();
    }).then(function (j) { D[name] = j; return j; });
  }

  function evStart(e) { return e.start ? day(e.start) : null; }
  function evEnd(e) { return day(e.end || e.start); }
  function isActiveOn(e, d) { var s = evStart(e), en = evEnd(e); return (!s || s <= d) && en >= d; }
  function times(e) { return (e.times || []).map(function (x) { return new Date(x); }); }
  function nextTime(e) { return times(e).filter(function (x) { return x >= addDays(NOW, -0.08); })[0] || null; }
  function hasShowOn(e, d) {
    var ts = times(e); if (!ts.length) return null;
    for (var i = 0; i < ts.length; i++) if (ymd(ts[i]) === ymd(d)) return ts[i];
    return false;
  }
  function effDate(e) {
    var s = evStart(e);
    if (e.times) { var n = nextTime(e); if (n) return day(ymd(n)); }
    return !s || s < TODAY ? TODAY : s;
  }
  function notEnded(e) { return evEnd(e) >= TODAY; }
  function overlaps(e, a, b) {
    var s = evStart(e) || new Date(2000, 0, 1), en = evEnd(e);
    if (e.times) return times(e).some(function (x) { var dx = day(ymd(x)); return dx >= a && dx <= b; });
    return s <= b && en >= a;
  }
  function status(e) {
    var en = evEnd(e), show = hasShowOn(e, TODAY);
    if (show) return { cls: 'live', txt: (show.getHours() >= 18 ? t('tonight') : t('today')) + ' ' + fmtTime(show) };
    if (show === null && isActiveOn(e, TODAY)) {
      var left = diffDays(TODAY, en);
      if (left <= 7 && left >= 0) return { cls: 'live', txt: t('lastDays') };
      return { cls: 'live', txt: t('inCorso') };
    }
    var nd = effDate(e), n = diffDays(TODAY, nd);
    if (n === 1) return { cls: '', txt: t('tomorrow') };
    if (n > 1) return { cls: '', txt: t('inDays', { n: n }) };
    return { cls: '', txt: t('inCorso') };
  }
  function whenLine(e) {
    var s = evStart(e), en = evEnd(e);
    if (e.times && e.times.length) {
      var ts = times(e);
      return ts.map(function (x) { return fmt(x, { weekday: 'short', day: 'numeric', month: 'short' }) + ' ' + fmtTime(x); }).slice(0, 2).join(' · ') + (ts.length > 2 ? ' · +' + (ts.length - 2) : '');
    }
    if (!s || s <= TODAY) return e.end_approx ? t('untilApprox', { d: fmt(en, { month: 'long', year: 'numeric' }) }) : t('until', { d: fmt(en, { day: 'numeric', month: 'long', year: en.getFullYear() !== TODAY.getFullYear() ? 'numeric' : undefined }) });
    if (s.getTime() === en.getTime()) return fmt(s, { weekday: 'long', day: 'numeric', month: 'long' });
    return fmt(s, { day: 'numeric', month: 'short' }) + ' – ' + fmt(en, { day: 'numeric', month: 'short', year: en.getFullYear() !== s.getFullYear() ? 'numeric' : undefined });
  }
  function evT(e) { return e.titolo ? L(e.titolo) : e.title; }
  function card(e) {
    var st = status(e), nd = effDate(e);
    var d = (!e.times && isActiveOn(e, TODAY)) ? evEnd(e) : nd;
    return '<button type="button" class="ev-card" data-cat="' + esc(e.cat) + '" data-ev="' + esc(e.id) + '">' +
      '<div class="ev-band"><span class="ev-badge ' + st.cls + '">' + esc(st.txt) + '</span>' +
      '<span class="ev-date"><span class="d">' + d.getDate() + '</span><span class="m">' + esc(fmt(d, { month: 'short' })) + '</span></span></div>' +
      '<div class="ev-body"><span class="ev-title">' + esc(evT(e)) + '</span>' +
      '<span class="ev-meta">' + esc(L(e.venue)) + '</span>' +
      '<span class="ev-when">' + esc(whenLine(e)) + '</span>' +
      (e.free ? '<span class="ev-free">' + esc(t('free')) + '</span>' : '') + '</div></button>';
  }

  function tideFresh(m) {
    if (!m || !m.estremali || !m.estremali.length) return false;
    var last = new Date(m.estremali[m.estremali.length - 1].t);
    return last >= NOW;
  }
  function tideHtml(compact) {
    var m = D.maree, link = 'https://www.comune.venezia.it/it/content/centro-previsioni-e-segnalazioni-maree';
    if (!tideFresh(m)) {
      return '<p>' + esc(t('tideMissing')) + '</p><p><a class="btn btn-linea" href="' + link + '" target="_blank" rel="noopener">' + esc(t('tideLink')) + '</a></p>';
    }
    var next = m.estremali.filter(function (x) { return new Date(x.t) >= new Date(NOW.getTime() - 30 * 6e4); }).slice(0, compact ? 4 : 6);
    var age = m.aggiornato ? NOW - new Date(m.aggiornato) : Infinity;
    var stale = age > 18 * 36e5;
    var now = '';
    if (m.livello && m.livello.t && (NOW - new Date(m.livello.t)) <= 6 * 36e5) {
      now = '<p class="tide-now">' + esc(t('tideNow', { c: m.livello.cm })) + '</p>';
    }
    var html = now + '<div class="tide-row">' + next.map(function (x) {
      var d = new Date(x.t);
      var dl = ymd(d) === ymd(TODAY) ? fmtTime(d) : fmt(d, { weekday: 'short' }) + ' ' + fmtTime(d);
      return '<div class="tide-chip' + (x.tipo === 'max' ? ' hi' : '') + '"><span>' + esc(x.tipo === 'max' ? t('tideHigh') : t('tideLow')) + '</span><b>' + (x.cm > 0 ? '+' : '') + x.cm + ' cm</b><span>' + esc(dl) + '</span></div>';
    }).join('') + '</div>';
    if (m.emessa) html += '<p class="guida-updated">' + esc(t('tideForecast', { t: fmtTime(new Date(m.emessa)) })) + ' · <a href="' + link + '" target="_blank" rel="noopener">' + esc(t('tideLink')) + '</a></p>';
    if (stale) html += '<p class="fine">' + esc(t('tideStale')) + '</p>';
    if (m.mose && m.mose.stato && m.mose.stato !== 'no') {
      html += '<div class="mose-banner"><strong>MOSE · ' + esc(m.mose.stato) + '</strong></div>';
    }
    return html;
  }

  function cdaState() {
    var c = D.cda; if (!c) return null;
    var ds = c.date.map(day), td = ymd(TODAY);
    var next = ds.filter(function (d) { return d > TODAY; })[0] || null;
    return { today: c.date.indexOf(td) >= 0, next: next };
  }
  function cdaHtml(full) {
    if (!D.cda) return '';
    var c = D.cda, x = c.testi, st = cdaState();
    var state = st.today ? t('cdaToday') + ' · ' + t('cdaHours', { a: c.orario[0], b: c.orario[1] }) : L(x.stato);
    var html = '<p class="cda-state">' + esc(state) + '</p>';
    if (!st.today && st.next) html += '<p>' + esc(t('cdaNext', { d: fmt(st.next, { day: 'numeric', month: 'long', year: 'numeric' }) })) + '</p>';
    if (full) {
      var months = {};
      c.date.forEach(function (s) { var d = day(s), k = fmt(d, { month: 'short' }); (months[k] = months[k] || []).push(d.getDate()); });
      html += '<p>' + esc(L(x.date)) + '</p><p>' + esc(L(x.tariffe)) + '</p><p>' + esc(L(x.chi)) + '</p><p>' + esc(L(x.esenti)) + '</p><p>' + esc(L(x.modalita)) + '</p>';
      html += '<p class="kicker">' + esc(t('cdaDates')) + ' · ' + esc(c.orario[0] + '–' + c.orario[1]) + '</p><div class="cal">' +
        Object.keys(months).map(function (k) { return '<span><b>' + esc(k) + '</b> ' + months[k].join(' · ') + '</span>'; }).join('') + '</div>';
    }
    html += '<div class="panel-acts"><a class="btn btn-oro" href="' + esc(c.pagamento) + '" target="_blank" rel="noopener">' + esc(t('cdaPay')) + '</a>' +
      '<a class="btn btn-linea" href="' + esc(c.info[lang] || c.info.en) + '" target="_blank" rel="noopener">' + esc(t('cdaInfo')) + '</a></div>';
    return html;
  }

  function renderOggi() {
    var tide = $('#tide-box'); if (tide) tide.innerHTML = tideHtml(false);
    var cda = $('#cda-box'); if (cda) cda.innerHTML = cdaHtml(true);
    var list = $('#oggi-eventi');
    if (list && D.eventi) {
      var ev = D.eventi.eventi.filter(notEnded).filter(function (e) { return e.times ? hasShowOn(e, TODAY) : isActiveOn(e, TODAY); });
      if (!ev.length) ev = D.eventi.eventi.filter(notEnded).sort(function (a, b) { return effDate(a) - effDate(b); }).slice(0, 4);
      list.innerHTML = ev.slice(0, 4).map(card).join('') || '<p class="empty">' + esc(t('none')) + '</p>';
    }
    renderWx();
  }

  function renderHome() {
    var tide = $('#home-tide'); if (tide) tide.innerHTML = tideHtml(true);
    var cda = $('#home-cda'); if (cda) cda.innerHTML = cdaHtml(false);
  }

  var WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=45.4388&longitude=12.3424&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FRome&forecast_days=5';
  function renderWx() {
    var el = $('#wx-box'); if (!el) return;
    fetch(WX_URL).then(function (r) { if (!r.ok) throw new Error('wx'); return r.json(); }).then(function (w) {
      if (!w || !w.current) throw new Error('wx');
      var html = '<div class="wx-now"><div class="wx-t">' + Math.round(w.current.temperature_2m) + '°</div><div><strong>' + esc(t('wxTitle')) + '</strong></div></div><div class="wx-days">';
      for (var i = 1; i < Math.min(w.daily.time.length, 5); i++) {
        var d = day(w.daily.time[i]);
        html += '<div class="wx-day"><span>' + esc(fmt(d, { weekday: 'short' })) + '</span><div><b>' + Math.round(w.daily.temperature_2m_max[i]) + '°</b> ' + Math.round(w.daily.temperature_2m_min[i]) + '°</div></div>';
      }
      el.innerHTML = html + '</div>';
    }).catch(function () { el.innerHTML = '<p>' + esc(t('wxNone')) + '</p>'; });
  }

  var evWhen = 'settimana', evCat = 'all';
  function renderEvents() {
    var upd = $('#ev-updated');
    if (upd && D.eventi) upd.textContent = t('updated') + ' ' + fmt(day(D.eventi.aggiornato), { day: 'numeric', month: 'long', year: 'numeric' });
    $$('#ev-when .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.when === evWhen ? 'true' : 'false'); });
    $$('#ev-cat .chip').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cat === evCat ? 'true' : 'false'); });
    var a = TODAY, b = evWhen === 'oggi' ? TODAY : evWhen === 'settimana' ? addDays(TODAY, 6) : evWhen === 'mese' ? addDays(TODAY, 30) : addDays(TODAY, 3650);
    var list = D.eventi.eventi.filter(function (e) { return notEnded(e) && (evCat === 'all' || e.cat === evCat) && overlaps(e, a, b); });
    list.sort(function (x, y) { return effDate(x) - effDate(y); });
    var html = '', lastG = '';
    list.forEach(function (e) {
      var ed = effDate(e);
      var g = ed.getTime() === TODAY.getTime() ? t('today') : diffDays(TODAY, ed) < 7 ? fmt(ed, { weekday: 'long', day: 'numeric' }) : fmt(ed, { month: 'long', year: 'numeric' });
      if (g !== lastG) { html += '<p class="month-sep">' + esc(g.charAt(0).toUpperCase() + g.slice(1)) + '</p>'; lastG = g; }
      html += card(e);
    });
    var box = $('#ev-list'); if (box) box.innerHTML = html || '<p class="empty">' + esc(t('none')) + '</p>';
  }

  function mapsUrl(ll, q) {
    return ll ? 'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=' + ll[0] + ',' + ll[1] : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((q || '') + ', Venezia');
  }
  function openEvent(id) {
    var e = D.eventi.eventi.filter(function (x) { return x.id === id; })[0]; if (!e) return;
    var ts = times(e);
    var html = '<p class="kicker">' + esc(t('c' + e.cat.charAt(0).toUpperCase() + e.cat.slice(1))) + '</p>' +
      '<h2 id="sheet-title">' + esc(evT(e)) + '</h2>' +
      '<p class="venue">' + esc(L(e.venue)) + ' · ' + esc(L(e.area)) + '</p>' +
      '<p class="venue">' + esc(whenLine(e)) + '</p>' +
      (ts.length ? '<div class="times">' + ts.map(function (x) { return '<span>' + esc(fmt(x, { weekday: 'short', day: 'numeric', month: 'short' })) + ' · ' + esc(fmtTime(x)) + '</span>'; }).join('') + '</div>' : '') +
      '<p class="note">' + esc(L(e.note)) + '</p>' + (e.free ? '<p class="ev-free">' + esc(t('free')) + '</p>' : '') +
      '<div class="sheet-acts"><a class="btn btn-oro" href="' + esc(e.url) + '" target="_blank" rel="noopener">' + esc(t('official')) + '</a>' +
      '<a class="btn btn-linea" href="' + esc(mapsUrl(e.ll, L(e.venue))) + '" target="_blank" rel="noopener">' + esc(t('go')) + '</a>' +
      '<button class="btn btn-linea" type="button" data-ics="' + esc(e.id) + '">' + esc(t('addCal')) + '</button>' +
      '<button class="btn btn-linea" type="button" data-share="' + esc(e.id) + '">' + esc(t('share')) + '</button></div>' +
      '<p class="src">' + esc(t('source')) + ': <a href="' + esc(e.source) + '" target="_blank" rel="noopener">' + esc(String(e.source).replace(/^https?:\/\//, '').slice(0, 80)) + '</a></p>';
    sheet(html);
  }
  function ics(e) {
    var p = function (d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); };
    var pd = function (d) { return ymd(d).replace(/-/g, ''); };
    var ts = times(e), nt = ts.filter(function (x) { return x >= NOW; })[0];
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//6342 a le Tole//IT', 'BEGIN:VEVENT', 'UID:' + e.id + '@6342aletole', 'DTSTAMP:' + p(new Date())];
    if (nt) { lines.push('DTSTART:' + p(nt), 'DTEND:' + p(new Date(nt.getTime() + 2 * 36e5))); }
    else { var s = evStart(e) && evStart(e) > TODAY ? evStart(e) : TODAY; lines.push('DTSTART;VALUE=DATE:' + pd(s), 'DTEND;VALUE=DATE:' + pd(addDays(s, 1))); }
    lines.push('SUMMARY:' + evT(e).replace(/[,;]/g, ' '), 'LOCATION:' + (L(e.venue) + ', Venezia').replace(/[,;]/g, ' '), 'DESCRIPTION:' + (L(e.note) + ' ' + e.url).replace(/[,;\n]/g, ' '), 'URL:' + e.url, 'END:VEVENT', 'END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = e.id + '.ics'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function share(e) {
    var data = { title: evT(e), text: evT(e) + ' · ' + L(e.venue) + ' · ' + whenLine(e), url: e.url };
    if (navigator.share) navigator.share(data).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(data.text + ' ' + data.url).then(function () { toast(t('copied')); });
  }
  function sheet(html) {
    $('#sheet-body').innerHTML = html;
    $('#sheet').hidden = false; $('#sheet-backdrop').hidden = false;
    $('#sheet-close').focus();
  }
  function closeSheet() { $('#sheet').hidden = true; $('#sheet-backdrop').hidden = true; }
  function toast(m) {
    var el = $('#toast'); if (!el) return;
    el.textContent = m; el.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.hidden = true; }, 2200);
  }

  var CAT = { ristorante: '#e8d08c', eventi: '#d98a9a', vaporetto: '#7fb0c4', gondola: '#e3c27a', taxi: '#a5c9a0', farmacia: '#8fd19e', ospedale: '#e2786a', atm: '#c8b8e8', wc: '#b9b2a3', info: '#f0a868', arte: '#d6b06a', fontana: '#7fc4d8', traghetto: '#d9a066', bagagli: '#b8a0d8' };
  var mapCats = { ristorante: 1, eventi: 1, vaporetto: 1, gondola: 1, farmacia: 1, ospedale: 1 };
  var map = null, layers = {}, tileErrors = 0, tileOk = 0, listMode = false, userMarker = null, L_ = null;
  function dist(a, b) {
    var k = Math.PI / 180, x = (b[1] - a[1]) * k * Math.cos((a[0] + b[0]) / 2 * k), y = (b[0] - a[0]) * k;
    return Math.round(6371000 * Math.hypot(x, y));
  }
  function guPoints() {
    var pts = [], g = D.guida; if (!g) return pts;
    (g.tra && g.tra.rows || []).forEach(function (r) { pts.push({ cat: 'traghetto', name: 'Traghetto ' + r.n, ll: r.ll, m: dist(REST.ll, r.ll), note: r.tel, tel: String(r.tel || '').replace(/\s/g, '') }); });
    (g.bag && g.bag.pts || []).forEach(function (b) { if (b.ll) pts.push({ cat: 'bagagli', name: b.n, ll: b.ll, m: dist(REST.ll, b.ll), note: L(b.h), tel: b.tel ? String(b.tel).replace(/\s/g, '') : '' }); });
    if (D.fontane) D.fontane.punti.forEach(function (f) { pts.push({ cat: 'fontana', name: f.n, ll: f.ll, m: dist(REST.ll, f.ll), note: f.s }); });
    return pts;
  }
  function mapPoints() {
    var pts = [{ cat: 'ristorante', name: REST.name, ll: REST.ll, m: 0, note: 'Castello 6342 · Barbaria de le Tole', tel: REST.tel }];
    if (D.servizi) D.servizi.punti.forEach(function (p) { pts.push(p); });
    guPoints().forEach(function (p) { pts.push(p); });
    if (D.eventi) D.eventi.eventi.filter(function (e) { return e.ll && notEnded(e); }).forEach(function (e) {
      pts.push({ cat: 'eventi', name: e.titolo || e.title, ll: e.ll, m: dist(REST.ll, e.ll), note: L(e.venue) + ' · ' + whenLine(e), ev: e.id });
    });
    return pts;
  }
  function noteText(p) { return typeof p.note === 'function' ? p.note() : L(p.note); }
  function renderMapChips() {
    var pts = mapPoints(), cnt = {};
    pts.forEach(function (p) { cnt[p.cat] = (cnt[p.cat] || 0) + 1; });
    var box = $('#map-cats'); if (!box) return;
    box.innerHTML = Object.keys(CAT).filter(function (c) { return cnt[c]; }).map(function (c) {
      return '<button type="button" class="chip" data-mcat="' + c + '" aria-pressed="' + (!!mapCats[c]) + '"><span>' + esc(catName(c)) + ' · ' + cnt[c] + '</span></button>';
    }).join('');
  }
  function popupHtml(p) {
    var m = p.cat === 'ristorante' ? '' : '<div>' + esc(t('near', { m: p.m })) + '</div>';
    return '<strong>' + esc(L(p.name)) + '</strong>' + esc(noteText(p)) + m +
      '<div class="pa"><a href="' + esc(mapsUrl(p.ll)) + '" target="_blank" rel="noopener">' + esc(t('go')) + '</a>' +
      (p.tel ? '<a href="tel:' + esc(p.tel) + '">' + esc(t('callShort')) + '</a>' : '') + '</div>';
  }
  function icon(p) {
    if (p.cat === 'ristorante') return L_.divIcon({ className: 'pin-wrap', html: '<div class="pin big"><img src="' + BASE + 'assets/img/brand/logo-6342-oro-480.webp" alt=""></div>', iconSize: [48, 48], iconAnchor: [4, 48], popupAnchor: [20, -44] });
    return L_.divIcon({ className: 'pin-wrap', html: '<div class="pin" style="--c:' + (CAT[p.cat] || '#c9a84c') + '"><span>' + esc((catName(p.cat) || '?').slice(0, 1)) + '</span></div>', iconSize: [34, 34], iconAnchor: [3, 34], popupAnchor: [14, -30] });
  }
  function showList(offline) {
    listMode = true;
    var list = $('#map-list'); if (list) { list.hidden = false; list.classList.add('is-open'); }
    var btn = $('#btn-maplist'); if (btn) btn.setAttribute('aria-pressed', 'true');
    if (offline) { var off = $('#map-offline'); if (off) off.hidden = false; }
    renderMapList();
  }
  function hideList() {
    listMode = false;
    if (window.innerWidth > 900) return;
    var list = $('#map-list'); if (list) { list.classList.remove('is-open'); if (window.innerWidth <= 900) list.hidden = true; }
    var btn = $('#btn-maplist'); if (btn) btn.setAttribute('aria-pressed', 'false');
  }
  function renderMapList() {
    var pts = mapPoints().filter(function (p) { return mapCats[p.cat]; }).sort(function (a, b) { return a.m - b.m; });
    var box = $('#map-list'); if (!box) return;
    box.innerHTML = pts.map(function (p) {
      return '<div class="pl"><span class="ico" style="--c:' + (CAT[p.cat] || '#c9a84c') + '">' + esc((catName(p.cat) || '?').slice(0, 1)) + '</span><span class="t"><strong>' + esc(L(p.name)) + '</strong><span>' + esc(noteText(p)) + (p.m ? ' · ' + esc(t('near', { m: p.m })) : '') + '</span></span>' +
        (p.tel ? '<a class="go" href="tel:' + esc(p.tel) + '">' + esc(t('callShort')) + '</a>' : '') +
        '<a class="go" href="' + esc(mapsUrl(p.ll)) + '" target="_blank" rel="noopener">' + esc(t('go')) + '</a></div>';
    }).join('') + (D.servizi ? '<p class="fine">' + esc(D.servizi.attribuzione) + '</p>' : '');
  }
  function syncLayers() {
    if (!map) return;
    Object.keys(layers).forEach(function (c) { if (mapCats[c]) layers[c].addTo(map); else map.removeLayer(layers[c]); });
  }
  function initMap() {
    renderMapChips();
    if (window.innerWidth > 900) { var list = $('#map-list'); if (list) list.hidden = false; renderMapList(); }
    L_ = window.L;
    if (!L_ || !navigator.onLine) { showList(true); return; }
    if (map) { setTimeout(function () { map.invalidateSize(); }, 60); return; }
    map = L_.map('map', { zoomControl: true, attributionControl: true }).setView(REST.ll, 15);
    var tl = L_.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
    tl.on('tileerror', function () { tileErrors++; if (tileErrors > 8 && tileOk === 0) showList(true); });
    tl.on('tileload', function () { tileOk++; });
    mapPoints().forEach(function (p) {
      var mk = L_.marker(p.ll, { icon: icon(p), zIndexOffset: p.cat === 'ristorante' ? 1000 : 0, title: L(p.name) }).bindPopup(popupHtml(p), { maxWidth: 260 });
      (layers[p.cat] = layers[p.cat] || L_.layerGroup()).addLayer(mk);
    });
    syncLayers();
    setTimeout(function () { map.invalidateSize(); }, 80);
  }

  function renderNumeri() {
    var box = $('#numeri-list'); if (!box || !D.numeri) return;
    var html = '<section class="panel cda-card" id="cda-card"><h2>' + esc(t('cdaTitle')) + '</h2>' + cdaHtml(true) + '</section>';
    html += D.numeri.gruppi.map(function (g) {
      return '<section class="ngroup"><h2>' + esc(L(g.titolo)) + '</h2>' + (g.intro ? '<p class="intro">' + esc(L(g.intro)) + '</p>' : '') +
        g.voci.map(function (v) {
          var btn = v.tel ? '<a class="call' + (g.id === 'emergenza' && String(v.tel).length <= 3 ? ' sos' : '') + '" href="tel:' + esc(String(v.tel).replace(/\s/g, '')) + '">' + esc(v.tel) + '</a>' : '<a class="call link" href="' + esc(v.url) + '" target="_blank" rel="noopener">Web</a>';
          return '<div class="nrow"><span class="t"><strong>' + esc(L(v.nome)) + '</strong>' + (v.nota ? '<span>' + esc(L(v.nota)) + '</span>' : '') +
            (v.fonte ? '<span class="src"><a href="' + esc(v.fonte) + '" target="_blank" rel="noopener">' + esc(t('source').toLowerCase()) + '</a></span>' : '') +
            '</span>' + btn + '</div>';
        }).join('') + '</section>';
    }).join('');
    box.innerHTML = html;
  }

  document.addEventListener('click', function (e) {
    var c;
    if ((c = e.target.closest('[data-ev]'))) { openEvent(c.dataset.ev); return; }
    if ((c = e.target.closest('[data-when]'))) { evWhen = c.dataset.when; renderEvents(); return; }
    if ((c = e.target.closest('[data-cat]')) && c.classList.contains('chip')) { evCat = c.dataset.cat; renderEvents(); return; }
    if ((c = e.target.closest('[data-mcat]'))) { var k = c.dataset.mcat; mapCats[k] = !mapCats[k]; c.setAttribute('aria-pressed', mapCats[k] ? 'true' : 'false'); syncLayers(); renderMapList(); return; }
    if ((c = e.target.closest('[data-ics]'))) { ics(D.eventi.eventi.filter(function (x) { return x.id === c.dataset.ics; })[0]); return; }
    if ((c = e.target.closest('[data-share]'))) { share(D.eventi.eventi.filter(function (x) { return x.id === c.dataset.share; })[0]); return; }
    if (e.target.closest('#sheet-close') || e.target.closest('#sheet-backdrop')) closeSheet();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#sheet') && !$('#sheet').hidden) closeSheet(); });
  var listBtn = $('#btn-maplist');
  if (listBtn) listBtn.addEventListener('click', function () {
    if (listMode && window.innerWidth <= 900) { hideList(); if (map) map.invalidateSize(); }
    else showList(false);
  });
  var locBtn = $('#btn-locate');
  if (locBtn) locBtn.addEventListener('click', function () {
    if (!navigator.geolocation || !map) { toast(t('noGeo')); return; }
    toast(t('locating'));
    navigator.geolocation.getCurrentPosition(function (p) {
      var ll = [p.coords.latitude, p.coords.longitude];
      if (userMarker) userMarker.setLatLng(ll); else userMarker = L_.circleMarker(ll, { radius: 8, color: '#fff', weight: 3, fillColor: '#5f8ea3', fillOpacity: 1 }).addTo(map);
      map.flyTo(ll, 16, { duration: 0.8 });
    }, function () { toast(t('noGeo')); }, { enableHighAccuracy: true, timeout: 8000 });
  });

  var needed = {
    home: ['maree', 'cda'],
    oggi: ['maree', 'cda', 'eventi'],
    eventi: ['eventi'],
    mappa: ['servizi', 'eventi', 'guida', 'fontane'],
    numeri: ['numeri', 'cda']
  }[PAGE] || [];

  Promise.all(needed.map(function (name) {
    return load(name).catch(function () { D[name] = null; return null; });
  })).then(function () {
    if (PAGE === 'home') renderHome();
    if (PAGE === 'oggi') renderOggi();
    if (PAGE === 'eventi') renderEvents();
    if (PAGE === 'mappa') initMap();
    if (PAGE === 'numeri') renderNumeri();
    document.body.classList.add('guida-ready');
  });
})();
