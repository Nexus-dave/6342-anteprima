# 6342 a le Tole · anteprima sito unificato

Anteprima del sito unico di Spaghetteria 6342 a le Tole: vetrina del ristorante e guida di Venezia nella stessa navigazione.

## Pagine
- `index.html` — ristorante
- `menu.html` — carta
- `venezia-oggi.html` — marea e contributo di accesso
- `eventi.html` — agenda
- `mappa.html` — mappa e lista dei servizi
- `numeri.html` — numeri utili
- `gioco.html` — Pizza-Man

Le stesse pagine esistono in `en/`, `de/` e `fr/`.

## Dati automatici
Marea, eventi e contributo di accesso si leggono da `app/data/maree.json`, `app/data/eventi.json` e `app/data/cda.json`. Non spostare questi file: le routine di aggiornamento li riscrivono lì.

## Anteprima locale
```
python3 -m http.server 8765
```
Poi apri `http://127.0.0.1:8765/?intro=0`.
