/* app.js – Vem hjälper? */
(function () {
  const D = window.VEM;
  const S = { niva: 1, idx: 0, stjarnor: 0, svarad: false, fel: 0, ljud: true, rundor: [] };
  const $ = (id) => document.getElementById(id);
  const elFraga = $("fragrad"), elScen = $("scen"), elForklaring = $("forklaring"),
        elNasta = $("nasta"), elHudNiva = $("hudniva"), elHudUpg = $("hudupg"),
        elHudStjarnor = $("hudstjarnor"), elLjud = $("ljudknapp");

  const F = { ink: "#243038", paper: "#fffdf7", accent: "#a8452f", dark: "#7a2f1f",
              gold: "#e8b53a", sky: "#cfe0ea", green: "#4e7a4a", red: "#c0392b",
              blue: "#2b6a8f", grey: "#c9bfae", hud: "#e8cdc2" };

  /* ---------- bilder ritade i kod ---------- */
  const IKON = {
    brandkar: `<rect x="8" y="46" width="84" height="28" rx="5" fill="${F.red}"/>
      <rect x="64" y="30" width="24" height="24" rx="5" fill="${F.red}"/>
      <rect x="68" y="36" width="14" height="11" rx="2" fill="${F.sky}"/>
      <rect x="14" y="52" width="40" height="4" rx="2" fill="${F.paper}"/>
      <rect x="14" y="60" width="40" height="4" rx="2" fill="${F.paper}"/>
      <rect x="46" y="24" width="16" height="6" rx="3" fill="${F.gold}"/>
      <circle cx="28" cy="78" r="9" fill="${F.ink}"/><circle cx="28" cy="78" r="4" fill="${F.grey}"/>
      <circle cx="74" cy="78" r="9" fill="${F.ink}"/><circle cx="74" cy="78" r="4" fill="${F.grey}"/>`,
    ambulans: `<rect x="8" y="40" width="84" height="34" rx="6" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
      <rect x="8" y="58" width="84" height="6" fill="${F.red}"/>
      <rect x="18" y="45" width="20" height="7" rx="2" fill="${F.sky}"/>
      <path d="M58 44 h9 v8 h8 v9 h-8 v8 h-9 v-8 h-8 v-9 h8 z" fill="${F.red}"/>
      <rect x="40" y="31" width="18" height="6" rx="3" fill="${F.blue}"/>
      <circle cx="26" cy="78" r="8" fill="${F.ink}"/><circle cx="74" cy="78" r="8" fill="${F.ink}"/>`,
    polis: `<path d="M10 72 v-15 q0-6 6-6 h10 l10-12 h28 l10 12 h10 q6 0 6 6 v15 z" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
      <rect x="10" y="55" width="80" height="9" fill="${F.blue}"/>
      <rect x="40" y="33" width="20" height="6" rx="3" fill="${F.blue}"/>
      <circle cx="30" cy="72" r="8" fill="${F.ink}"/><circle cx="70" cy="72" r="8" fill="${F.ink}"/>`,
    bibliotek: `<rect x="14" y="36" width="72" height="52" rx="4" fill="${F.gold}"/>
      <polygon points="10,38 50,14 90,38" fill="${F.accent}"/>
      <rect x="24" y="52" width="9" height="36" fill="${F.paper}"/>
      <rect x="44" y="52" width="9" height="36" fill="${F.paper}"/>
      <rect x="66" y="52" width="9" height="36" fill="${F.paper}"/>
      <rect x="24" y="78" width="51" height="6" fill="${F.dark}"/>`,
    sopbil: `<rect x="6" y="40" width="60" height="34" rx="4" fill="${F.green}"/>
      <path d="M66 50 h14 l10 14 v10 h-24 z" fill="${F.green}"/>
      <rect x="70" y="54" width="12" height="10" fill="${F.sky}"/>
      <rect x="14" y="46" width="26" height="9" rx="2" fill="${F.paper}"/>
      <rect x="20" y="49" width="4" height="3" fill="${F.green}"/>
      <circle cx="26" cy="78" r="8" fill="${F.ink}"/><circle cx="74" cy="78" r="8" fill="${F.ink}"/>`,
    skola: `<rect x="16" y="42" width="68" height="46" rx="4" fill="${F.accent}"/>
      <polygon points="12,44 50,20 88,44" fill="${F.dark}"/>
      <circle cx="50" cy="38" r="7" fill="${F.paper}"/>
      <rect x="42" y="64" width="16" height="24" fill="${F.paper}"/>
      <rect x="24" y="52" width="11" height="11" fill="${F.sky}"/>
      <rect x="65" y="52" width="11" height="11" fill="${F.sky}"/>
      <rect x="86" y="16" width="3" height="28" fill="${F.ink}"/>
      <polygon points="89,18 99,22 89,26" fill="${F.gold}"/>`,
    vardcentral: `<rect x="16" y="34" width="68" height="54" rx="5" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
      <rect x="46" y="44" width="8" height="30" fill="${F.red}"/>
      <rect x="35" y="55" width="30" height="8" fill="${F.red}"/>
      <rect x="40" y="72" width="20" height="16" fill="${F.sky}"/>`
  };

  const SCEN = {
    eld: `<rect x="62" y="52" width="76" height="56" fill="#f0e2c8" stroke="${F.ink}" stroke-width="3"/>
      <polygon points="54,54 100,20 146,54" fill="${F.accent}"/>
      <rect x="86" y="76" width="20" height="32" fill="${F.dark}"/>
      <rect x="66" y="62" width="14" height="12" fill="${F.sky}"/>
      <rect x="120" y="62" width="14" height="12" fill="${F.gold}"/>
      <path d="M127 62 q9-9 5-20 q11 6 11 17 q6-5 9 2 q0 13-13 13 z" fill="#e8873a"/>
      <path d="M128 62 q4-6 3-11 q6 4 6 11 z" fill="${F.gold}"/>
      <circle cx="112" cy="12" r="7" fill="${F.grey}"/><circle cx="126" cy="5" r="5" fill="${F.grey}"/>
      <rect x="20" y="108" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    sjuk: `<rect x="40" y="72" width="120" height="10" rx="4" fill="${F.dark}"/>
      <rect x="46" y="64" width="34" height="12" rx="5" fill="${F.paper}" stroke="${F.ink}" stroke-width="2"/>
      <circle cx="70" cy="56" r="10" fill="${F.hud}" stroke="${F.ink}" stroke-width="2"/>
      <rect x="86" y="64" width="66" height="18" rx="6" fill="${F.blue}"/>
      <rect x="48" y="82" width="6" height="22" fill="${F.dark}"/><rect x="146" y="82" width="6" height="22" fill="${F.dark}"/>
      <circle cx="164" cy="26" r="16" fill="${F.red}"/>
      <rect x="161" y="17" width="6" height="18" fill="${F.paper}"/><rect x="155" y="23" width="18" height="6" fill="${F.paper}"/>
      <rect x="20" y="108" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    bocker: `<rect x="30" y="92" width="140" height="6" rx="3" fill="${F.dark}"/>
      <rect x="40" y="62" width="22" height="30" rx="2" fill="${F.accent}"/>
      <rect x="64" y="56" width="18" height="36" rx="2" fill="${F.blue}"/>
      <rect x="84" y="66" width="26" height="26" rx="2" fill="${F.gold}"/>
      <rect x="112" y="50" width="16" height="42" rx="2" fill="${F.green}"/>
      <rect x="132" y="60" width="18" height="32" rx="2" fill="${F.accent}" transform="rotate(12 141 76)"/>
      <rect x="20" y="98" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    sopor: `<rect x="120" y="60" width="42" height="44" rx="4" fill="${F.green}"/>
      <rect x="115" y="53" width="52" height="9" rx="4" fill="${F.dark}"/>
      <rect x="132" y="70" width="18" height="6" rx="3" fill="${F.paper}"/>
      <path d="M52 104 q-16-2-14-20 q2-18 20-18 q10 0 14 8 q14-6 20 6 q8 14-4 24 z" fill="${F.ink}"/>
      <path d="M52 66 l-6-10 l12 4 z" fill="${F.ink}"/>
      <circle cx="88" cy="62" r="3" fill="${F.ink}"/><circle cx="100" cy="54" r="3" fill="${F.ink}"/>
      <path d="M96 72 l10-8 M104 76 l12-8" stroke="${F.ink}" stroke-width="2"/>
      <rect x="20" y="104" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    lasa: `<rect x="112" y="40" width="70" height="62" rx="3" fill="${F.accent}"/>
      <polygon points="108,42 147,20 186,42" fill="${F.dark}"/>
      <circle cx="147" cy="38" r="6" fill="${F.paper}"/>
      <rect x="138" y="66" width="16" height="36" fill="${F.paper}"/>
      <rect x="120" y="52" width="10" height="10" fill="${F.sky}"/>
      <rect x="164" y="52" width="10" height="10" fill="${F.sky}"/>
      <circle cx="52" cy="58" r="9" fill="${F.hud}" stroke="${F.ink}" stroke-width="2"/>
      <rect x="44" y="68" width="16" height="28" rx="6" fill="${F.blue}"/>
      <rect x="34" y="70" width="10" height="16" rx="3" fill="${F.gold}"/>
      <circle cx="84" cy="62" r="8" fill="${F.hud}" stroke="${F.ink}" stroke-width="2"/>
      <rect x="77" y="71" width="14" height="25" rx="6" fill="${F.green}"/>
      <rect x="20" y="100" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    stold: `<circle cx="56" cy="86" r="17" fill="none" stroke="${F.ink}" stroke-width="4"/>
      <circle cx="132" cy="86" r="17" fill="none" stroke="${F.ink}" stroke-width="4" stroke-dasharray="7 6"/>
      <path d="M56 86 L94 86 L82 58 L56 86 M94 86 L106 58 L82 58 M94 86 L98 60" fill="none" stroke="${F.accent}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M76 50 h20" stroke="${F.ink}" stroke-width="5" stroke-linecap="round"/>
      <rect x="20" y="106" width="160" height="4" rx="2" fill="${F.grey}"/>
      <circle cx="150" cy="40" r="13" fill="${F.gold}"/><text x="150" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="${F.ink}">!</text>`,
    katt: `<rect x="94" y="62" width="14" height="46" rx="4" fill="${F.dark}"/>
      <circle cx="100" cy="42" r="30" fill="${F.green}"/><circle cx="72" cy="54" r="20" fill="${F.green}"/><circle cx="128" cy="54" r="20" fill="${F.green}"/>
      <circle cx="100" cy="30" r="9" fill="${F.ink}"/>
      <polygon points="93,24 91,12 100,19" fill="${F.ink}"/><polygon points="107,24 109,12 100,19" fill="${F.ink}"/>
      <path d="M109 34 q12 2 8 14" fill="none" stroke="${F.ink}" stroke-width="3"/>
      <rect x="20" y="108" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    sar: `<rect x="30" y="78" width="140" height="20" rx="10" fill="${F.hud}"/>
      <rect x="66" y="62" width="66" height="22" rx="8" fill="${F.gold}" transform="rotate(-10 99 73)"/>
      <rect x="86" y="66" width="26" height="14" rx="3" fill="${F.paper}" transform="rotate(-10 99 73)"/>
      <circle cx="52" cy="60" r="4" fill="${F.red}"/><circle cx="44" cy="70" r="3" fill="${F.red}"/>
      <rect x="20" y="104" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    vilse: `<rect x="96" y="18" width="7" height="90" fill="${F.dark}"/>
      <polygon points="60,28 132,28 144,38 132,48 60,48" fill="${F.gold}"/>
      <polygon points="140,56 84,56 72,66 84,76 140,76" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
      <circle cx="46" cy="78" r="9" fill="${F.hud}" stroke="${F.ink}" stroke-width="2"/>
      <rect x="38" y="88" width="16" height="24" rx="6" fill="${F.blue}"/>
      <circle cx="158" cy="92" r="15" fill="${F.blue}"/><text x="158" y="99" text-anchor="middle" font-size="20" font-weight="700" fill="${F.paper}">?</text>
      <rect x="20" y="112" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    tand: `<path d="M70 44 q0-18 22-18 q12 0 16 9 q5 9 1 20 l-7 30 q-2 9-9 9 q-7 0-8-9 l-2-15 q-2-9-7 0 l-2 15 q-1 9-8 9 q-7 0-9-9 l-7-30 q-4-11 1-20 q4-9 16-9 q22 0 22 18 z" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
      <circle cx="150" cy="34" r="12" fill="${F.gold}"/><path d="M150 26 l3 6 6 1 -5 5 1 6 -5-3 -5 3 1-6 -5-5 6-1 z" fill="${F.paper}"/>`,
    diket: `<polygon points="0,110 200,72 200,120 0,120" fill="${F.green}"/>
      <g transform="rotate(-16 100 74)">
        <rect x="56" y="62" width="88" height="26" rx="8" fill="${F.blue}"/>
        <rect x="74" y="46" width="44" height="20" rx="6" fill="${F.blue}"/>
        <rect x="80" y="50" width="30" height="12" rx="3" fill="${F.sky}"/>
        <circle cx="76" cy="88" r="9" fill="${F.ink}"/><circle cx="126" cy="88" r="9" fill="${F.ink}"/>
      </g>
      <polygon points="164,20 186,56 142,56" fill="${F.gold}" stroke="${F.ink}" stroke-width="3"/>
      <text x="164" y="52" text-anchor="middle" font-size="22" font-weight="700" fill="${F.ink}">!</text>`,
    rok: `<rect x="40" y="50" width="110" height="58" fill="#f0e2c8" stroke="${F.ink}" stroke-width="3"/>
      <polygon points="32,52 95,20 158,52" fill="${F.accent}"/>
      <rect x="66" y="66" width="42" height="28" fill="${F.sky}" stroke="${F.ink}" stroke-width="2"/>
      <rect x="120" y="76" width="18" height="32" fill="${F.dark}"/>
      <circle cx="88" cy="50" r="9" fill="${F.grey}"/><circle cx="100" cy="34" r="12" fill="${F.grey}" opacity=".85"/>
      <circle cx="116" cy="16" r="14" fill="${F.grey}" opacity=".7"/>
      <rect x="20" y="108" width="160" height="4" rx="2" fill="${F.grey}"/>`,
    fort: `<rect x="0" y="92" width="200" height="16" fill="${F.grey}"/>
      <rect x="8" y="99" width="24" height="3" fill="${F.paper}"/><rect x="52" y="99" width="24" height="3" fill="${F.paper}"/>
      <rect x="96" y="99" width="24" height="3" fill="${F.paper}"/><rect x="140" y="99" width="24" height="3" fill="${F.paper}"/>
      <rect x="104" y="68" width="76" height="24" rx="8" fill="${F.red}"/>
      <rect x="118" y="52" width="40" height="18" rx="5" fill="${F.red}"/>
      <rect x="124" y="56" width="26" height="10" rx="3" fill="${F.sky}"/>
      <circle cx="122" cy="92" r="8" fill="${F.ink}"/><circle cx="162" cy="92" r="8" fill="${F.ink}"/>
      <rect x="56" y="72" width="30" height="4" rx="2" fill="${F.accent}"/>
      <rect x="48" y="80" width="38" height="4" rx="2" fill="${F.accent}"/>
      <rect x="62" y="88" width="24" height="4" rx="2" fill="${F.accent}"/>
      <rect x="34" y="36" width="4" height="58" fill="${F.ink}"/>
      <circle cx="36" cy="30" r="16" fill="${F.gold}" stroke="${F.ink}" stroke-width="3"/>
      <circle cx="30" cy="28" r="4" fill="${F.ink}"/><circle cx="42" cy="28" r="4" fill="${F.ink}"/>
      <path d="M28 38 q8 6 16 0" fill="none" stroke="${F.ink}" stroke-width="3"/>`,
    dinosaurie: `<polygon points="24,66 100,52 100,104 24,110" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
      <polygon points="176,66 100,52 100,104 176,110" fill="${F.paper}" stroke="${F.ink}" stroke-width="3"/>
      <path d="M40 78 h44 M40 88 h44 M40 98 h30 M116 78 h44 M116 88 h44 M116 98 h30" stroke="${F.grey}" stroke-width="3"/>
      <ellipse cx="100" cy="30" rx="30" ry="14" fill="${F.green}"/>
      <path d="M126 26 q14-8 16-20 q6 10-2 22" fill="${F.green}"/>
      <circle cx="140" cy="8" r="7" fill="${F.green}"/><circle cx="142" cy="6" r="2" fill="${F.ink}"/>
      <path d="M70 30 q-16 4-24 14" fill="none" stroke="${F.green}" stroke-width="7" stroke-linecap="round"/>
      <rect x="86" y="40" width="7" height="12" fill="${F.green}"/><rect x="110" y="40" width="7" height="12" fill="${F.green}"/>`,
    glas: `<rect x="0" y="102" width="200" height="6" fill="${F.grey}"/>
      <polygon points="46,102 58,74 66,102" fill="${F.sky}" stroke="${F.blue}" stroke-width="2"/>
      <polygon points="76,102 84,82 92,102" fill="${F.sky}" stroke="${F.blue}" stroke-width="2"/>
      <polygon points="100,102 114,68 122,102" fill="${F.sky}" stroke="${F.blue}" stroke-width="2"/>
      <polygon points="132,102 140,86 148,102" fill="${F.sky}" stroke="${F.blue}" stroke-width="2"/>
      <rect x="28" y="60" width="18" height="34" rx="4" fill="${F.green}"/>
      <rect x="32" y="50" width="10" height="12" fill="${F.green}"/>
      <path d="M46 56 l8-6" stroke="${F.green}" stroke-width="4"/>`
  };

  function ikon(id) {
    return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${IKON[id] || ""}</svg>`;
  }
  function scen(id) {
    return `<svg viewBox="0 0 200 120" aria-hidden="true" focusable="false">${SCEN[id] || ""}</svg>`;
  }

  /* ---------- röst och händelser ---------- */
  function handelse(namn, varde) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(namn, varde); } catch (e) {}
  }
  function sag(text) {
    if (!S.ljud || !text) return;
    if (window.__rost) window.__rost(text);
    else console.warn("saknar mp3:", text);
  }

  function nivaUppgifter(n) { return D.UPPGIFTER.filter((u) => u.niva === n); }
  function nu() { return S.rundor[S.idx]; }

  function hud() {
    elHudNiva.textContent = "Nivå " + S.niva;
    elHudUpg.textContent = (S.idx + 1) + "/" + S.rundor.length;
    elHudStjarnor.textContent = S.stjarnor + " ★";
  }

  /* ---------- rita en uppgift ---------- */
  function rita() {
    const u = nu();
    S.svarad = false; S.fel = 0;
    elFraga.textContent = u.fraga;
    elForklaring.hidden = true;
    elNasta.hidden = true;
    elScen.innerHTML = scen(u.scen);
    ritaVal(u);
    hud();
    handelse("round_start");
    setTimeout(() => sag(u.fraga), 450);
  }

  function ritaVal(u) {
    let rad = document.getElementById("valrad");
    if (!rad) {
      rad = document.createElement("div");
      rad.id = "valrad";
      rad.className = "val";
      elScen.after(rad);
    }
    rad.innerHTML = "";
    u.alt.forEach((id) => {
      const b = document.createElement("button");
      b.className = "val-kort";
      b.dataset.id = id;
      b.setAttribute("aria-label", D.NAMN[id]);
      b.innerHTML = ikon(id) + '<span class="namn">' + D.NAMN[id] + "</span>";
      if (S.svarad && id === u.ratt) b.classList.add("ratt");
      b.addEventListener("click", () => tryck(id, b));
      rad.appendChild(b);
    });
  }

  function tryck(id, b) {
    if (S.svarad) return;
    const u = nu();
    if (id === u.ratt) { S.svarad = true; klar(); return; }
    S.fel++;
    handelse("hint");
    sag(S.fel >= 2 ? D.FEL2 : D.FEL1);
    b.classList.add("vald");
    setTimeout(() => b.classList.remove("vald"), 600);
    if (S.fel >= 2) {
      document.querySelectorAll("#valrad .val-kort").forEach((k) => {
        if (k.dataset.id === u.ratt) k.classList.add("puls");
      });
    }
  }

  /* ---------- klart ---------- */
  function klar() {
    const u = nu();
    S.stjarnor++;
    S.svarad = true;
    ritaVal(u);
    elForklaring.textContent = u.forklaring;
    elForklaring.hidden = false;
    elNasta.hidden = false;
    hud();
    handelse("round_done", Math.round((S.idx + 1) / S.rundor.length * 100));
    setTimeout(() => sag(D.RATT + " " + u.forklaring), 220);
  }

  /* ---------- flöde ---------- */
  function startaNiva(n) {
    S.niva = n;
    S.rundor = nivaUppgifter(n);
    S.idx = 0;
    $("startskarm").hidden = true;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = true;
    $("spela").hidden = false;
    rita();
    handelse("level", n);
    sag(D.NIVAER[n - 1].intro);
  }

  elNasta.addEventListener("click", () => {
    S.idx++;
    if (S.idx < S.rundor.length) { rita(); return; }
    if (S.niva < 3) {
      const iNiva = nivaUppgifter(S.niva).length;
      $("niva-titel").textContent = "Nivå " + S.niva + " är klar!";
      $("niva-stjarnor").textContent = iNiva + " av " + iNiva + " stjärnor";
      $("spela").hidden = true;
      $("nivaklar").hidden = false;
      sag(D.NIVA_KLAR);
    } else {
      $("spela").hidden = true;
      $("slutskarm").hidden = false;
      $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      $("slut-rad").textContent = D.SLUT_RAD;
      sag(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  });

  $("niva-vidare").addEventListener("click", () => startaNiva(S.niva + 1));
  $("spela-igen").addEventListener("click", () => { S.stjarnor = 0; startaNiva(1); });
  document.querySelector("#startskarm .play").addEventListener("click", () => startaNiva(1));

  elLjud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    elLjud.textContent = S.ljud ? "🔊" : "🔇";
    elLjud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud && window.__rostStopp) window.__rostStopp();
    if (!S.ljud) handelse("sound_off");
  });

  window.__vem = { S, startaNiva, rita, tryck, klar };
})();
