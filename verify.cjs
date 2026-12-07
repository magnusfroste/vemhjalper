/* verify.cjs – Vem hjälper? Kör: node verify.cjs */
const fs = require("fs");
global.window = {};
require("./public/data.js");
const D = window.VEM;
let fel = 0, n = 0;
const ok = (c, m) => { n++; if (!c) { fel++; console.log("FEL:", m); } };

const FUNKTIONER = ["brandkar", "ambulans", "polis", "bibliotek", "sopbil", "skola", "vardcentral"];
const SCENER = ["eld", "sjuk", "bocker", "sopor", "lasa", "stold", "katt", "sar", "vilse", "tand",
                "diket", "rok", "fort", "dinosaurie", "glas"];

ok(D.UPPGIFTER.length === 15, "15 uppgifter, fick " + D.UPPGIFTER.length);
[1, 2, 3].forEach((niva) => {
  const u = D.UPPGIFTER.filter((x) => x.niva === niva);
  ok(u.length === 5, "nivå " + niva + " har 5 uppgifter, fick " + u.length);
});
FUNKTIONER.forEach((f) => ok(!!D.NAMN[f], "namn saknas för " + f));
Object.keys(D.NAMN).forEach((f) => ok(FUNKTIONER.includes(f), "okänd funktion " + f));

const sedda = new Set();
D.UPPGIFTER.forEach((u, i) => {
  const nr = i + 1;
  ok(SCENER.includes(u.scen), "uppgift " + nr + ": okänd scen " + u.scen);
  ok(!sedda.has(u.scen), "uppgift " + nr + ": scenen används två gånger");
  sedda.add(u.scen);
  ok(FUNKTIONER.includes(u.ratt), "uppgift " + nr + ": okänt rätt svar");
  ok(Array.isArray(u.alt) && u.alt.includes(u.ratt), "uppgift " + nr + ": rätt svar finns bland alternativen");
  ok(new Set(u.alt).size === u.alt.length, "uppgift " + nr + ": dubbletter bland alternativen");
  ok(u.alt.every((a) => FUNKTIONER.includes(a)), "uppgift " + nr + ": okänt alternativ");
  ok(u.niva === 1 ? u.alt.length === 2 : u.alt.length === 3,
     "uppgift " + nr + ": nivå " + u.niva + " ska ha " + (u.niva === 1 ? 2 : 3) + " alternativ");
  ok(u.fraga.endsWith("Vem hjälper?"), "uppgift " + nr + ": frågan slutar inte med Vem hjälper?");
  ok(u.fraga.length > 20, "uppgift " + nr + ": frågan är för kort");
  ok(!!u.forklaring && u.forklaring.length > 20, "uppgift " + nr + ": förklaring > 20 tecken");
  ok(u.forklaring.trim().split(/\s+/).length <= 14, "uppgift " + nr + ": förklaringen är för lång för att läsas upp");
});

/* varje funktion ska förekomma som rätt svar minst en gång */
FUNKTIONER.forEach((f) => ok(D.UPPGIFTER.some((u) => u.ratt === f), "funktionen " + f + " är aldrig rätt svar"));
/* nivå 3 ska vara svårare: alla tre alternativ olika och rätt svar inte alltid samma plats */
ok(D.UPPGIFTER.filter((u) => u.niva === 3).every((u) => new Set(u.alt).size === 3), "nivå 3 har tre olika alternativ");

/* röst: varje mening som sägs ska ha en fil */
const lines = JSON.parse(fs.readFileSync("./public/ljud/lines.js", "utf8")
  .replace("window.__ROST = ", "").replace(/;\s*$/, ""));
const behov = [];
D.NIVAER.forEach((x) => behov.push(x.intro));
D.UPPGIFTER.forEach((u) => { behov.push(u.fraga); behov.push(D.RATT + " " + u.forklaring); });
[D.FEL1, D.FEL2, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD].forEach((x) => behov.push(x));
let saknas = 0;
behov.forEach((t) => { if (!lines[t]) { saknas++; console.log("FEL: saknar mp3:", t); } });
ok(saknas === 0, "alla " + new Set(behov).size + " repliker har mp3, " + saknas + " saknas");
ok(Object.keys(lines).length >= 37, "lines.js har minst 37 nycklar, fick " + Object.keys(lines).length);
const antalMp3 = fs.readdirSync("./public/ljud").filter((f) => f.endsWith(".mp3")).length;
ok(antalMp3 >= Object.keys(lines).length, "minst en mp3 per replik (" + antalMp3 + " filer)");

/* ingen talsyntes */
const kod = ["public/app.js", "public/index.html", "public/ljud/rosten.js"]
  .map((f) => fs.readFileSync(f, "utf8")).join("\n");
ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(kod), "ingen talsyntes i koden");

/* app.js ritar alla scener och ikoner */
const app = fs.readFileSync("./public/app.js", "utf8");
SCENER.forEach((s) => ok(new RegExp("\\b" + s + ":").test(app), "app.js saknar scenen " + s));
FUNKTIONER.forEach((f) => ok(new RegExp("\\b" + f + ":").test(app), "app.js saknar ikonen " + f));
ok(!/https?:\/\//.test(app), "app.js hämtar inget utifrån");

/* html */
const html = fs.readFileSync("./public/index.html", "utf8");
ok(html.includes('<html lang="sv">'), "lang=sv");
ok(html.includes('name="viewport"') && html.includes("viewport-fit=cover"), "viewport med viewport-fit");
ok(html.includes("kotten.js"), "kodsnutten kotten.js finns");
ok(html.includes('name="skolappar:kotten"'), "kotten-hörn deklarerat");
ok(html.indexOf("data.js") < html.indexOf("app.js"), "data.js före app.js");
ok(html.indexOf("lines.js") < html.indexOf("rosten.js"), "lines.js före rosten.js");
ok(html.includes("Centrala samhällsfunktioner, till exempel sjukvård, räddningstjänst och skola."),
   "Lgr22-citatet är ordagrant");
ok(html.includes("OmniVoice"), "röstattribution finns");
ok(html.includes('id="ljudknapp"'), "ljudknapp finns");

/* filer */
["./public/favicon-48.png", "./public/icon-192.png", "./public/icon-512.png",
 "./public/icon-maskable-512.png", "./public/apple-touch-icon.png",
 "./public/site.webmanifest", "./public/kort.png"].forEach((f) => ok(fs.existsSync(f), "filen finns: " + f));
const man = JSON.parse(fs.readFileSync("./public/site.webmanifest", "utf8"));
ok(man.theme_color === "#a8452f", "manifestets tema matchar accenten");
ok(man.icons.length === 3, "tre ikoner i manifestet");

console.log(fel === 0 ? `OK: ${n} kontroller, 0 fel` : `${fel} fel av ${n} kontroller`);
process.exit(fel ? 1 : 0);
