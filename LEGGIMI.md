# The Gatsby Hideaway · Sito web

Sito statico del The Gatsby Hideaway (speakeasy lounge, Verona).
Stessa struttura del sito Aurea: HTML + CSS + JS, nessun database.

## File

| File | Cosa contiene | Quando si modifica |
|---|---|---|
| `config.js` | **Email, WhatsApp, social, diretta YouTube** | Una volta sola: email, Instagram, TikTok, Facebook, YouTube, link diretta |
| `spettacoli.html` | **Il palinsesto del mese** | **Ogni mese**: apri e cambia il blocco `MESE` in fondo |
| `menu.js` | Il menu (cocktail, cucina, vini) | Quando cambiano piatti o prezzi (rigenerato dal gestionale) |
| `index.html` | Home: menu, orari, diretta, galleria ospiti | Raramente |
| `menu.html` | La carta completa | Raramente |
| `home.css` | Stile grafico | Solo per cambiare colori/font |

## Come cambiare il palinsesto ogni mese (2 minuti)

1. Apri `spettacoli.html` con Blocco note.
2. Cerca in fondo il blocco `var MESE = { ... }`.
3. Cambia `mese`, `tema` e le righe dentro `serate` (giorno, titolo, orario, info).
4. Salva e pubblica.

## Come pubblicare (Netlify gratis)

1. Crea un repository su GitHub con questa cartella.
2. Su netlify.com: "Add new site" → "Import from Git" → scegli il repo.
3. Pubblica. Avrai un indirizzo tipo `thegatsbyhideaway.netlify.app`.
4. (Più avanti) collega il dominio `thegatsbyhideaway.it`.

## Contatti (config.js)

- email: `thegatsbyhideaway@gmail.com`
- instagram / tiktok / facebook / youtube: da inserire gli indirizzi veri
- diretta: URL della live YouTube (quando parte una diretta)

## Foto

- `img/loghi/` — emblema, emblema bianco, poster
- `img/locale/` — 37 foto del locale (prima/dopo)

Per aggiungere foto degli ospiti nella home, apri `index.html`, cerca `var FOTO = [` e aggiungi righe con `{src:'img/locale/...', cap:'...'}`.
