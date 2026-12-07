# Vem hjälper? – samhällets hjälpare

Skolapp för åk 1–3 (Samhällskunskap, Lgr22 SH.1-3.2.4). Ett scenario i taget – det brinner, någon
är sjuk, en bok ska lånas – och barnet trycker på den som hjälper: brandkåren, ambulansen,
biblioteket. 3 nivåer × 5 uppgifter. Nivå 1 har två bilder, nivå 2 tre, nivå 3 tre yrken som ligger
nära varandra (polis/räddning, skola/bibliotek, vårdcentral/apotek).

## Varför det fungerar på iPad
Allt ritas i kod (SVG), inga bilder att ladda, inget att läsa för att spela: frågan läses upp och
finns samtidigt som text. Tryckytorna är minst 100 px breda. Ingen tidspress, inga liv – fel svar
kostar ingen stjärna och efter två fel pulserar rätt svar.

## Röst
`ljud/lines.js` + `ljud/<hash>.mp3`, röst **omni** (OmniVoice, attribution i appen). Ingen
`speechSynthesis` i koden. Saknad fil = texten visas, appen är tyst.

## Filer
- `public/` – hela appen (index.html, styles.css, app.js, data.js, ljud/, ikoner, kort.png)
- `mp3.py` – genererar röstfilerna från `data.js` (kräver `SHIPHOLM_API_KEY`)
- `gor_ikon.py` – ikoner i appens färg
- `verify.cjs` – `node verify.cjs` (236 kontroller)

Källa för kunskapskravet: Skolverket, Lgr22 (SKOLFS 2010:37), Samhällskunskap åk 1–3.
