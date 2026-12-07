# KONCEPT – Vem hjälper? (samhällets hjälpare)

**Mål (en sak):** barnet ska koppla ett scenario till rätt samhällsfunktion – vem man ringer eller
går till när det brinner, när någon är sjuk, när man vill låna en bok.

**Målgrupp:** åk 1–3 (6–9 år), pre-läsare till tidiga läsare. iPad i klassrum, ofta ljudlös.

**Kärnmekanik (touch först):** ett scenario ritas i kod (eld i ett hus, en säng med sjuk person,
en bokhylla), frågan läses upp och skrivs samtidigt, och barnet trycker på en av 2–3 bildkort.
Rätt kort → stjärna, kort förklaring som läses upp. Fel → ingen bestraffning, efter två fel pulserar
rätt kort.

**5-minuterssession:** 3 nivåer × 5 uppgifter = 15 rundor, ca 4–6 minuter.

**Belöning barnet kan berätta om:** "Jag fick alla femton stjärnorna – jag vet att man ringer
brandkåren när det brinner."

**Vad barnet lär:** centrala samhällsfunktioner och vilket behov de svarar mot; skillnaden mellan
nära yrken (polis/räddningstjänst, skola/bibliotek, vårdcentral/bibliotek).

**Lgr22 (Samhällskunskap åk 1–3):**
- SH.1-3.2.4 – "Centrala samhällsfunktioner, till exempel sjukvård, räddningstjänst och skola."
- SH.1-3.2.5 – "Yrken och verksamheter i närområdet."

**Varför det funkar på iPad:** allt ritas i kod (SVG), inga bildfiler att ladda, inget som kräver
läsning, tryckytor ≥ 100 px, ingen tidspress, inga liv, fungerar med ljud av (fråga och förklaring
står som text).

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: hela sessionen 15/15 med `Input.dispatchTouchEvent`, inga klick.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` vid 1024×768,
   768×1024, 390×844, 1440×900.
3. Svensk text i barnets nivå: frågor ≤ 12 ord, förklaringar ≤ 14 ord, "du" inte "ni".
4. Återkoppling + nytt försök: fel svar ger ingen förlorad stjärna, rätt svar pulserar efter två fel.
5. Ingen inloggning, reklam, tracking eller länk ut; alla filer egna.
6. Korrekt fakta: varje scenario → en funktion som faktiskt gör det (kontrollerat mot funktionens
   uppdrag, inte mot en gissning).
7. Ljud: mp3 för varje replik, `grep -c speechSynthesis` = 0, riktig mp3-request i nätverket.

## Validering (kritisk genomgång före bygge)
(a) Spelar ett barn frivilligt 5 minuter? Ja – 15 korta rundor med omedelbar bildrespons och en
stjärna varje gång; variationen ligger i scenen, inte i reglerna.
(b) Träffar det ett verkligt kunskapskrav? Ja – SH.1-3.2.4 ordagrant ur Skolverkets text.
(c) Teknisk risk: låg – statisk sajt, SVG i kod, mp3-filer, ingen backend. Enda risken är
mp3-luckor, som `verify.cjs` fångar.
**Go.**
