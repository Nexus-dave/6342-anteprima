#!/usr/bin/env python3
"""Genera le pagine guida e aggiorna navigazione/SEO del sito unificato."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LANGS = ("it", "en", "de", "fr")
PAGES = ("index.html", "menu.html", "gioco.html", "venezia-oggi.html", "eventi.html", "mappa.html", "numeri.html")

COPY = {
    "it": {
        "skip": "Vai al contenuto",
        "nav_label": "Sezioni del sito",
        "home": "Ristorante",
        "menu": "Menù",
        "oggi": "Venezia oggi",
        "eventi": "Eventi",
        "mappa": "Mappa",
        "numeri": "Numeri utili",
        "gioco": "Pizza-Man",
        "open_menu": "Apri il menu",
        "lang": "Lingua",
        "ig": "Instagram spaghetteria6342aletole",
        "book": "Prenota un tavolo",
        "call": "Chiama 041 476 8410",
        "footer": "© 2026 Spaghetteria 6342 a le Tole · Barbaria de le Tole 6342, Venezia",
        "legal": "HR SRL • P.Iva IT04380810277",
        "oggi_title": "Venezia oggi · maree e contributo di accesso · 6342 a le Tole",
        "oggi_desc": "Marea a Venezia, contributo di accesso e agenda del giorno, offerti da Spaghetteria 6342 a le Tole in Barbaria de le Tole.",
        "oggi_h1": "Venezia <em>oggi.</em>",
        "oggi_lead": "Marea, contributo di accesso e cosa succede in città, con i dati aggiornati del Comune e delle fonti ufficiali.",
        "oggi_events": "Oggi e in corso",
        "oggi_all": "Tutti gli eventi",
        "eventi_title": "Eventi a Venezia · 6342 a le Tole",
        "eventi_desc": "Mostre, concerti, danza e feste a Venezia, con filtri per data e categoria, dettaglio, calendario e condivisione.",
        "eventi_h1": "Eventi <em>a Venezia.</em>",
        "eventi_lead": "L'agenda culturale della settimana, dalle pagine ufficiali di musei, teatri e Comune.",
        "mappa_title": "Mappa di Venezia e Castello · 6342 a le Tole",
        "mappa_desc": "Mappa interattiva di Venezia e Castello: ristorante, vaporetti, gondole, farmacie, servizi utili e lista di riserva.",
        "mappa_h1": "Mappa <em>di Venezia.</em>",
        "mappa_lead": "Castello, servizi utili e luoghi intorno a Barbaria de le Tole. Se la mappa non si carica, resta la lista.",
        "numeri_title": "Numeri utili a Venezia · 6342 a le Tole",
        "numeri_desc": "Numeri di emergenza e servizi pratici a Venezia, più il contributo di accesso, da Spaghetteria 6342 a le Tole.",
        "numeri_h1": "Numeri <em>utili.</em>",
        "numeri_lead": "Emergenze, farmacie, trasporti e contributo di accesso, sempre a portata di mano.",
        "home_oggi_kicker": "Guida di Venezia",
        "home_oggi_title": "Venezia, <em>oggi.</em>",
        "home_oggi_lead": "Marea, contributo di accesso e l'agenda della città, nello stesso sito del ristorante.",
        "locate": "La mia posizione",
        "site_name": "Spaghetteria 6342 a le Tole",
    },
    "en": {
        "skip": "Skip to content",
        "nav_label": "Site sections",
        "home": "Restaurant",
        "menu": "Menu",
        "oggi": "Venice today",
        "eventi": "Events",
        "mappa": "Map",
        "numeri": "Useful numbers",
        "gioco": "Pizza-Man",
        "open_menu": "Open menu",
        "lang": "Language",
        "ig": "Instagram spaghetteria6342aletole",
        "book": "Book a table",
        "call": "Call 041 476 8410",
        "footer": "© 2026 Spaghetteria 6342 a le Tole · Barbaria de le Tole 6342, Venice",
        "legal": "HR SRL • VAT IT04380810277",
        "oggi_title": "Venice today · tides and access fee · 6342 a le Tole",
        "oggi_desc": "Venice tide, access fee and today's agenda, from Spaghetteria 6342 a le Tole in Barbaria de le Tole.",
        "oggi_h1": "Venice <em>today.</em>",
        "oggi_lead": "Tide, access fee and what is on in the city, with official updates.",
        "oggi_events": "Today and ongoing",
        "oggi_all": "All events",
        "eventi_title": "Events in Venice · 6342 a le Tole",
        "eventi_desc": "Exhibitions, concerts, dance and festivals in Venice, with date and category filters, details, calendar and sharing.",
        "eventi_h1": "Events <em>in Venice.</em>",
        "eventi_lead": "The week's cultural agenda, from official museum, theatre and City pages.",
        "mappa_title": "Map of Venice and Castello · 6342 a le Tole",
        "mappa_desc": "Interactive map of Venice and Castello: restaurant, waterbuses, gondolas, pharmacies, useful services and a list fallback.",
        "mappa_h1": "Map <em>of Venice.</em>",
        "mappa_lead": "Castello, useful services and places around Barbaria de le Tole. If the map cannot load, the list remains.",
        "numeri_title": "Useful numbers in Venice · 6342 a le Tole",
        "numeri_desc": "Emergency and practical numbers in Venice, plus the access fee, from Spaghetteria 6342 a le Tole.",
        "numeri_h1": "Useful <em>numbers.</em>",
        "numeri_lead": "Emergencies, pharmacies, transport and the access fee, always at hand.",
        "home_oggi_kicker": "Venice guide",
        "home_oggi_title": "Venice, <em>today.</em>",
        "home_oggi_lead": "Tide, access fee and the city agenda, on the same site as the restaurant.",
        "locate": "My position",
        "site_name": "Spaghetteria 6342 a le Tole",
    },
    "de": {
        "skip": "Zum Inhalt",
        "nav_label": "Bereiche der Website",
        "home": "Restaurant",
        "menu": "Karte",
        "oggi": "Venedig heute",
        "eventi": "Events",
        "mappa": "Karte",
        "numeri": "Nützliche Nummern",
        "gioco": "Pizza-Man",
        "open_menu": "Menü öffnen",
        "lang": "Sprache",
        "ig": "Instagram spaghetteria6342aletole",
        "book": "Tisch reservieren",
        "call": "041 476 8410 anrufen",
        "footer": "© 2026 Spaghetteria 6342 a le Tole · Barbaria de le Tole 6342, Venedig",
        "legal": "HR SRL • USt-IdNr. IT04380810277",
        "oggi_title": "Venedig heute · Gezeiten und Zugangsbeitrag · 6342 a le Tole",
        "oggi_desc": "Gezeiten in Venedig, Zugangsbeitrag und Tagesprogramm von der Spaghetteria 6342 a le Tole.",
        "oggi_h1": "Venedig <em>heute.</em>",
        "oggi_lead": "Gezeiten, Zugangsbeitrag und das Programm der Stadt, mit offiziellen Aktualisierungen.",
        "oggi_events": "Heute und laufend",
        "oggi_all": "Alle Events",
        "eventi_title": "Veranstaltungen in Venedig · 6342 a le Tole",
        "eventi_desc": "Ausstellungen, Konzerte, Tanz und Feste in Venedig, mit Filtern, Details, Kalender und Teilen.",
        "eventi_h1": "Events <em>in Venedig.</em>",
        "eventi_lead": "Das Kulturprogramm der Woche von den offiziellen Seiten.",
        "mappa_title": "Karte von Venedig und Castello · 6342 a le Tole",
        "mappa_desc": "Interaktive Karte von Venedig und Castello mit Restaurant, Vaporetti, Gondeln und nützlichen Services.",
        "mappa_h1": "Karte <em>von Venedig.</em>",
        "mappa_lead": "Castello, nützliche Services und Orte um die Barbaria de le Tole. Wenn die Karte fehlt, bleibt die Liste.",
        "numeri_title": "Nützliche Nummern in Venedig · 6342 a le Tole",
        "numeri_desc": "Notrufnummern und praktische Services in Venedig, plus Zugangsbeitrag.",
        "numeri_h1": "Nützliche <em>Nummern.</em>",
        "numeri_lead": "Notfälle, Apotheken, Verkehr und Zugangsbeitrag, immer zur Hand.",
        "home_oggi_kicker": "Venedig-Guide",
        "home_oggi_title": "Venedig, <em>heute.</em>",
        "home_oggi_lead": "Gezeiten, Zugangsbeitrag und das Stadtprogramm, auf derselben Website wie das Restaurant.",
        "locate": "Mein Standort",
        "site_name": "Spaghetteria 6342 a le Tole",
    },
    "fr": {
        "skip": "Aller au contenu",
        "nav_label": "Sections du site",
        "home": "Restaurant",
        "menu": "Menu",
        "oggi": "Venise aujourd'hui",
        "eventi": "Agenda",
        "mappa": "Carte",
        "numeri": "Numéros utiles",
        "gioco": "Pizza-Man",
        "open_menu": "Ouvrir le menu",
        "lang": "Langue",
        "ig": "Instagram spaghetteria6342aletole",
        "book": "Réserver une table",
        "call": "Appeler le 041 476 8410",
        "footer": "© 2026 Spaghetteria 6342 a le Tole · Barbaria de le Tole 6342, Venise",
        "legal": "HR SRL • TVA IT04380810277",
        "oggi_title": "Venise aujourd'hui · marées et contribution d'accès · 6342 a le Tole",
        "oggi_desc": "Marée à Venise, contribution d'accès et agenda du jour, par la Spaghetteria 6342 a le Tole.",
        "oggi_h1": "Venise <em>aujourd'hui.</em>",
        "oggi_lead": "Marée, contribution d'accès et programme de la ville, avec les mises à jour officielles.",
        "oggi_events": "Aujourd'hui et en cours",
        "oggi_all": "Tous les événements",
        "eventi_title": "Événements à Venise · 6342 a le Tole",
        "eventi_desc": "Expositions, concerts, danse et fêtes à Venise, avec filtres, détail, calendrier et partage.",
        "eventi_h1": "Agenda <em>à Venise.</em>",
        "eventi_lead": "L'agenda culturel de la semaine, d'après les pages officielles.",
        "mappa_title": "Carte de Venise et Castello · 6342 a le Tole",
        "mappa_desc": "Carte interactive de Venise et Castello : restaurant, vaporetti, gondoles et services utiles.",
        "mappa_h1": "Carte <em>de Venise.</em>",
        "mappa_lead": "Castello, services utiles et lieux autour de Barbaria de le Tole. Si la carte ne charge pas, la liste reste.",
        "numeri_title": "Numéros utiles à Venise · 6342 a le Tole",
        "numeri_desc": "Numéros d'urgence et services pratiques à Venise, plus la contribution d'accès.",
        "numeri_h1": "Numéros <em>utiles.</em>",
        "numeri_lead": "Urgences, pharmacies, transports et contribution d'accès, toujours sous la main.",
        "home_oggi_kicker": "Guide de Venise",
        "home_oggi_title": "Venise, <em>aujourd'hui.</em>",
        "home_oggi_lead": "Marée, contribution d'accès et agenda de la ville, sur le même site que le restaurant.",
        "locate": "Ma position",
        "site_name": "Spaghetteria 6342 a le Tole",
    },
}

IG = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor"/></svg>'
FORK = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.5v6.5M10.7 3.5v6.5M13.3 3.5v6.5M16 3.5v6.5"/><path d="M8 10c0 2.2 1.8 4 4 4h0c2.2 0 4-1.8 4-4"/><path d="M12 14v6.5"/></g></svg>'
TEL = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M6.6 3.5h2.6l1.4 4.1-1.9 1.3a12 12 0 0 0 6.4 6.4l1.3-1.9 4.1 1.4v2.6c0 1-.8 1.8-1.8 1.8A16.7 16.7 0 0 1 4.8 5.3c0-1 .8-1.8 1.8-1.8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
THEFORK = "https://www.thefork.it/ristorante/6342-a-le-tole-spaghetteria-pizzeria-r869550"


def prefix(lang):
    return "" if lang == "it" else "../"


def href(lang, page):
    return page if lang == "it" else page


def lang_href(current, target, page):
    if current == "it":
        return page if target == "it" else f"{target}/{page}"
    if target == "it":
        return f"../{page}"
    if target == current:
        return page
    return f"../{target}/{page}"


def canonical(lang, page):
    if page == "index.html":
        return "https://www.6342aletole.it/" if lang == "it" else f"https://www.6342aletole.it/{lang}/"
    return f"https://www.6342aletole.it/{page}" if lang == "it" else f"https://www.6342aletole.it/{lang}/{page}"


def lang_nav(lang, page):
    labels = {"it": "Italiano", "en": "English", "de": "Deutsch", "fr": "Français"}
    bits = []
    for code in LANGS:
        cur = ' aria-current="page"' if code == lang else ""
        bits.append(f'<a href="{lang_href(lang, code, page)}" hreflang="{code}" lang="{code}" title="{labels[code]}"{cur}>{code.upper()}</a>')
    return "".join(bits)


def header(lang, page, current):
    c = COPY[lang]
    p = prefix(lang)
    items = [
        ("index.html", "home"),
        ("menu.html", "menu"),
        ("venezia-oggi.html", "oggi"),
        ("eventi.html", "eventi"),
        ("mappa.html", "mappa"),
        ("numeri.html", "numeri"),
        ("gioco.html", "gioco"),
    ]
    links = []
    for file, key in items:
        cur = ' aria-current="page"' if key == current else ""
        links.append(f'<a href="{file}"{cur}>{c[key]}</a>')
    return f'''<header class="topbar site-head" id="site-head">
 <a class="site-logo" href="index.html"><img src="{p}assets/img/brand/logo-6342-oro-480.webp" width="58" height="37" alt="6342 a le Tole"></a>
 <nav class="site-nav" id="site-nav" aria-label="{c["nav_label"]}">{"".join(links)}</nav>
 <div class="site-tools">
  <nav class="lang-sel" aria-label="{c["lang"]}">{lang_nav(lang, page)}</nav>
  <a class="site-ig" href="https://www.instagram.com/spaghetteria6342aletole/" target="_blank" rel="noopener" aria-label="{c["ig"]}">{IG}</a>
  <button class="site-burger" id="site-burger" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="{c["open_menu"]}"><span></span></button>
 </div>
</header>'''


def footer(lang, page):
    c = COPY[lang]
    p = prefix(lang)
    return f'''<footer class="guida-foot">
 <img src="{p}assets/img/brand/logo-6342-oro-480.webp" width="110" height="71" alt="">
 <p>{c["footer"]}</p>
 <p><a href="tel:+390414768410">+39 041 476 8410</a> · <a href="https://www.6342aletole.it">www.6342aletole.it</a></p>
 <p><a class="ig-handle" href="https://www.instagram.com/spaghetteria6342aletole/" target="_blank" rel="noopener" aria-label="{c["ig"]}">{IG}<span>spaghetteria6342aletole</span></a></p>
 <p class="legal">{c["legal"]}</p>
 <nav class="lang-sel" aria-label="{c["lang"]}">{lang_nav(lang, page)}</nav>
</footer>'''


def prenota(lang):
    c = COPY[lang]
    return f'''<div class="prenota-bar">
 <a class="pb-tel" href="tel:+390414768410" aria-label="{c["call"]}">{TEL}</a>
 <a class="pb-prenota" href="{THEFORK}" target="_blank" rel="noopener">{FORK}{c["book"]}<small>TheFork</small></a>
</div>'''


def head_common(lang, page, title, desc, extra=""):
    p = prefix(lang)
    locale = {"it": "it_IT", "en": "en_GB", "de": "de_DE", "fr": "fr_FR"}[lang]
    alts = "\n".join(
        f'<link rel="alternate" hreflang="{code}" href="{canonical(code, page)}">' for code in LANGS
    )
    return f'''<!doctype html>
<html lang="{lang}" data-base="{p}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{canonical(lang, page)}">
{alts}
<link rel="alternate" hreflang="x-default" href="{canonical("it", page)}">
<meta name="theme-color" content="#161310">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{COPY[lang]["site_name"]}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canonical(lang, page)}">
<meta property="og:image" content="https://www.6342aletole.it/assets/img/brand/og-6342.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="{locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{p}favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="192x192" href="{p}icon-192.png">
<link rel="apple-touch-icon" href="{p}apple-touch-icon.png">
<link rel="manifest" href="{p}site.webmanifest">
<link rel="stylesheet" href="{p}assets/css/base.css">
<link rel="stylesheet" href="{p}assets/css/unificato.css">
{extra}
<script defer src="{p}assets/js/nav.js"></script>
<script defer src="{p}assets/js/guida.js"></script>
</head>'''


def sheet_ui():
    return '''<div class="sheet-backdrop" id="sheet-backdrop" hidden></div>
<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" hidden>
 <button type="button" class="sheet-close" id="sheet-close" aria-label="Close">×</button>
 <div id="sheet-body"></div>
</div>
<p class="toast" id="toast" hidden></p>'''


def write_pages():
    for lang in LANGS:
        folder = ROOT if lang == "it" else ROOT / lang
        folder.mkdir(exist_ok=True)
        c = COPY[lang]
        p = prefix(lang)

        oggi = head_common(lang, "venezia-oggi.html", c["oggi_title"], c["oggi_desc"]) + f'''
<body class="guida-page" data-page="oggi">
<a class="skip-link" href="#contenuto">{c["skip"]}</a>
{header(lang, "venezia-oggi.html", "oggi")}
<main class="guida-main" id="contenuto">
 <div class="guida-wrap">
  <header class="guida-hero">
   <p class="kicker">{c["oggi"]}</p>
   <h1>{c["oggi_h1"]}</h1>
   <p class="guida-lead">{c["oggi_lead"]}</p>
  </header>
  <div class="oggi-grid">
   <section class="panel" aria-labelledby="t-marea"><h2 id="t-marea">{ {"it":"Marea","en":"Tide","de":"Gezeiten","fr":"Marée"}[lang] }</h2><div id="tide-box"></div></section>
   <section class="panel" aria-labelledby="t-cda"><h2 id="t-cda">{ {"it":"Contributo di accesso","en":"Access fee","de":"Zugangsbeitrag","fr":"Contribution d'accès"}[lang] }</h2><div id="cda-box"></div></section>
  </div>
  <section class="panel wx-box" aria-labelledby="t-wx"><h2 id="t-wx">Meteo</h2><div id="wx-box"></div></section>
  <section class="panel" style="margin-top:22px" aria-labelledby="t-oggi-ev">
   <h2 id="t-oggi-ev">{c["oggi_events"]}</h2>
   <div class="ev-grid" id="oggi-eventi"></div>
   <div class="panel-acts"><a class="btn btn-oro" href="eventi.html">{c["oggi_all"]}</a></div>
  </section>
 </div>
</main>
{footer(lang, "venezia-oggi.html")}
{prenota(lang)}
{sheet_ui()}
</body>
</html>
'''
        (folder / "venezia-oggi.html").write_text(oggi, encoding="utf-8")

        eventi = head_common(lang, "eventi.html", c["eventi_title"], c["eventi_desc"]) + f'''
<body class="guida-page" data-page="eventi">
<a class="skip-link" href="#contenuto">{c["skip"]}</a>
{header(lang, "eventi.html", "eventi")}
<main class="guida-main" id="contenuto">
 <div class="guida-wrap">
  <header class="guida-hero">
   <p class="kicker">{c["eventi"]}</p>
   <h1>{c["eventi_h1"]}</h1>
   <p class="guida-lead">{c["eventi_lead"]}</p>
   <p class="guida-updated" id="ev-updated"></p>
  </header>
  <div class="chips" id="ev-when" role="tablist">
   <button class="chip" type="button" data-when="oggi">{ {"it":"Oggi","en":"Today","de":"Heute","fr":"Aujourd'hui"}[lang] }</button>
   <button class="chip" type="button" data-when="settimana" aria-pressed="true">{ {"it":"Questa settimana","en":"This week","de":"Diese Woche","fr":"Cette semaine"}[lang] }</button>
   <button class="chip" type="button" data-when="mese">{ {"it":"Prossimi 30 giorni","en":"Next 30 days","de":"Nächste 30 Tage","fr":"30 prochains jours"}[lang] }</button>
   <button class="chip" type="button" data-when="tutti">{ {"it":"Tutti","en":"All","de":"Alle","fr":"Tout"}[lang] }</button>
  </div>
  <div class="chips" id="ev-cat">
   <button class="chip" type="button" data-cat="all" aria-pressed="true">{ {"it":"Tutto","en":"All","de":"Alles","fr":"Tout"}[lang] }</button>
   <button class="chip" type="button" data-cat="mostra">{ {"it":"Mostre","en":"Exhibitions","de":"Ausstellungen","fr":"Expositions"}[lang] }</button>
   <button class="chip" type="button" data-cat="musica">{ {"it":"Musica","en":"Music","de":"Musik","fr":"Musique"}[lang] }</button>
   <button class="chip" type="button" data-cat="danza">{ {"it":"Danza","en":"Dance","de":"Tanz","fr":"Danse"}[lang] }</button>
   <button class="chip" type="button" data-cat="festa">{ {"it":"Feste","en":"Festivals","de":"Feste","fr":"Fêtes"}[lang] }</button>
  </div>
  <div class="ev-grid" id="ev-list" aria-live="polite"></div>
  <p class="fine">{ {"it":"Date e orari dalle pagine ufficiali. Verifica sempre il link prima di andare.","en":"Dates and times from official pages. Always check the link before you go.","de":"Daten und Zeiten von den offiziellen Seiten. Bitte vor dem Besuch prüfen.","fr":"Dates et horaires issus des pages officielles. Vérifiez toujours le lien avant de partir."}[lang] }</p>
 </div>
</main>
{footer(lang, "eventi.html")}
{prenota(lang)}
{sheet_ui()}
</body>
</html>
'''
        (folder / "eventi.html").write_text(eventi, encoding="utf-8")

        mappa = head_common(
            lang,
            "mappa.html",
            c["mappa_title"],
            c["mappa_desc"],
            extra=f'<link rel="stylesheet" href="{p}app/vendor/leaflet/leaflet.css">\n<script defer src="{p}app/vendor/leaflet/leaflet.js"></script>',
        ) + f'''
<body class="guida-page mappa-page" data-page="mappa">
<a class="skip-link" href="#contenuto">{c["skip"]}</a>
{header(lang, "mappa.html", "mappa")}
<main class="guida-main" id="contenuto">
 <div class="guida-wrap">
  <header class="guida-hero">
   <p class="kicker">{c["mappa"]}</p>
   <h1>{c["mappa_h1"]}</h1>
   <p class="guida-lead">{c["mappa_lead"]}</p>
  </header>
  <div class="chips" id="map-cats"></div>
  <div class="map-toolbar">
   <button class="chip" type="button" id="btn-locate">{c["locate"]}</button>
   <button class="chip" type="button" id="btn-maplist" aria-pressed="false">{ {"it":"Lista","en":"List","de":"Liste","fr":"Liste"}[lang] }</button>
  </div>
  <p class="map-offline" id="map-offline" hidden>{ {"it":"Mappa non disponibile: ecco la lista dei servizi.","en":"Map unavailable: here is the list of services.","de":"Karte nicht verfügbar: hier die Liste der Services.","fr":"Carte indisponible : voici la liste des services."}[lang] }</p>
  <div class="map-layout">
   <div class="map-stage"><div id="map" class="map" role="region" aria-label="{c["mappa"]}"></div></div>
   <div class="map-list" id="map-list"></div>
  </div>
 </div>
</main>
{footer(lang, "mappa.html")}
{prenota(lang)}
<p class="toast" id="toast" hidden></p>
</body>
</html>
'''
        (folder / "mappa.html").write_text(mappa, encoding="utf-8")

        numeri = head_common(lang, "numeri.html", c["numeri_title"], c["numeri_desc"]) + f'''
<body class="guida-page" data-page="numeri">
<a class="skip-link" href="#contenuto">{c["skip"]}</a>
{header(lang, "numeri.html", "numeri")}
<main class="guida-main" id="contenuto">
 <div class="guida-wrap">
  <header class="guida-hero">
   <p class="kicker">{c["numeri"]}</p>
   <h1>{c["numeri_h1"]}</h1>
   <p class="guida-lead">{c["numeri_lead"]}</p>
  </header>
  <div class="num-grid" id="numeri-list"></div>
  <p class="fine">{ {"it":"Ogni numero viene da una fonte ufficiale. In caso di pericolo chiama il 112.","en":"Every number comes from an official source. In danger, call 112.","de":"Jede Nummer stammt aus einer offiziellen Quelle. Im Notfall 112 wählen.","fr":"Chaque numéro provient d'une source officielle. En cas de danger, appelez le 112."}[lang] }</p>
 </div>
</main>
{footer(lang, "numeri.html")}
{prenota(lang)}
</body>
</html>
'''
        (folder / "numeri.html").write_text(numeri, encoding="utf-8")


def replace_header(html, lang, page, current):
    import re
    new = header(lang, page, current)
    html = re.sub(r"<header class=\"topbar\">.*?</header>", new, html, count=1, flags=re.S)
    html = re.sub(r"<header class=\"mtop\">.*?</header>", new, html, count=1, flags=re.S)
    html = re.sub(r"<header class=\"g-top\">.*?</header>", new, html, count=1, flags=re.S)
    return html


def patch_existing():
    import re
    for lang in LANGS:
        folder = ROOT if lang == "it" else ROOT / lang
        p = prefix(lang)
        c = COPY[lang]
        for page, current in (("index.html", "home"), ("menu.html", "menu"), ("gioco.html", "gioco")):
            path = folder / page
            html = path.read_text(encoding="utf-8")
            html = html.replace("<!-- BOZZA: togliere noindex alla pubblicazione -->\n", "")
            html = html.replace('<meta name="robots" content="noindex, nofollow">\n', "")
            html = replace_header(html, lang, page, current)
            css = f'<link rel="stylesheet" href="{p}assets/css/unificato.css">'
            if css not in html:
                html = html.replace("</head>", css + "\n</head>", 1)
            scripts = f'<script defer src="{p}assets/js/nav.js"></script>'
            if "assets/js/nav.js" not in html:
                html = html.replace("</body>", scripts + "\n</body>", 1)
            if page == "index.html":
                html = html.replace("<body class=\"home\">", '<body class="home" data-page="home">')
                if "assets/js/guida.js" not in html:
                    html = html.replace("</body>", f'<script defer src="{p}assets/js/guida.js"></script>\n</body>', 1)
                teaser = f'''
  <section class="home-oggi" id="venezia-oggi" aria-labelledby="t-home-oggi">
   <div class="home-oggi-inner">
    <p class="kicker">{c["home_oggi_kicker"]}</p>
    <h2 id="t-home-oggi">{c["home_oggi_title"]}</h2>
    <p class="guida-lead">{c["home_oggi_lead"]}</p>
    <div class="home-oggi-grid">
     <section class="panel" aria-labelledby="t-home-tide"><h2 id="t-home-tide">{ {"it":"Marea","en":"Tide","de":"Gezeiten","fr":"Marée"}[lang] }</h2><div id="home-tide"></div></section>
     <section class="panel" aria-labelledby="t-home-cda"><h2 id="t-home-cda">{ {"it":"Contributo di accesso","en":"Access fee","de":"Zugangsbeitrag","fr":"Contribution d'accès"}[lang] }</h2><div id="home-cda"></div></section>
    </div>
    <div class="more-row">
     <a class="btn btn-oro" href="venezia-oggi.html">{c["oggi"]}</a>
     <a class="btn btn-linea" href="eventi.html">{c["eventi"]}</a>
     <a class="btn btn-linea" href="mappa.html">{c["mappa"]}</a>
     <a class="btn btn-linea" href="numeri.html">{c["numeri"]}</a>
    </div>
   </div>
  </section>
'''
                if 'id="venezia-oggi"' not in html:
                    html = html.replace('<section class="finale"', teaser + '\n  <section class="finale"', 1)
                html = html.replace(
                    '<a class="btn btn-linea-scura" href="gioco.html">',
                    f'<a class="btn btn-linea-scura" href="venezia-oggi.html">{c["oggi"]}</a>\n     <a class="btn btn-linea-scura" href="gioco.html">',
                    1,
                )
            path.write_text(html, encoding="utf-8")


def write_seo_files():
    urls = []
    for lang in LANGS:
        for page in PAGES:
            urls.append(canonical(lang, page))
    body = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for url in urls:
        body.append(f" <url><loc>{url}</loc></url>")
    body.append("</urlset>\n")
    (ROOT / "sitemap.xml").write_text("\n".join(body), encoding="utf-8")
    (ROOT / "robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: https://www.6342aletole.it/sitemap.xml\n", encoding="utf-8")


if __name__ == "__main__":
    write_pages()
    patch_existing()
    write_seo_files()
    print("ok")
