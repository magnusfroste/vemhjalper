/* data.js – Vem hjälper? Alla uppgifter står här; app.js ritar dem. */
window.VEM = {
  NIVAER: [
    { n: 1, intro: "Nivå ett. Tryck på den som hjälper." },
    { n: 2, intro: "Nivå två. Nu finns tre bilder. Tryck på den som hjälper." },
    { n: 3, intro: "Nivå tre. Lyssna noga och tryck på den som hjälper." }
  ],
  NAMN: {
    brandkar: "Brandkåren",
    ambulans: "Ambulansen",
    polis: "Polisen",
    bibliotek: "Biblioteket",
    sopbil: "Sopbilen",
    skola: "Skolan",
    vardcentral: "Vårdcentralen"
  },
  UPPGIFTER: [
    /* Nivå 1 – två bilder, tydliga situationer */
    { niva: 1, scen: "eld", ratt: "brandkar", alt: ["brandkar", "bibliotek"],
      fraga: "Det brinner i ett hus. Vem hjälper?",
      forklaring: "Brandkåren släcker elden." },
    { niva: 1, scen: "sjuk", ratt: "ambulans", alt: ["ambulans", "sopbil"],
      fraga: "Ett barn har blivit sjuk. Vem hjälper?",
      forklaring: "Ambulansen kör det sjuka barnet till sjukhuset." },
    { niva: 1, scen: "bocker", ratt: "bibliotek", alt: ["bibliotek", "brandkar"],
      fraga: "Du vill låna en bok. Vem hjälper?",
      forklaring: "På biblioteket får du låna böcker." },
    { niva: 1, scen: "sopor", ratt: "sopbil", alt: ["sopbil", "skola"],
      fraga: "Soptunnan är full. Vem hjälper?",
      forklaring: "Sopbilen hämtar soporna så att det blir rent." },
    { niva: 1, scen: "lasa", ratt: "skola", alt: ["skola", "polis"],
      fraga: "Du ska lära dig läsa. Vem hjälper?",
      forklaring: "I skolan lär du dig läsa och skriva." },

    /* Nivå 2 – tre bilder */
    { niva: 2, scen: "stold", ratt: "polis", alt: ["polis", "ambulans", "bibliotek"],
      fraga: "Någon har stulit en cykel. Vem hjälper?",
      forklaring: "Polisen tar hand om stulna saker och letar efter tjuven." },
    { niva: 2, scen: "katt", ratt: "brandkar", alt: ["brandkar", "sopbil", "skola"],
      fraga: "En katt sitter högt uppe i ett träd. Vem hjälper?",
      forklaring: "Brandkåren har en stege och kan hämta ner katten." },
    { niva: 2, scen: "sar", ratt: "vardcentral", alt: ["vardcentral", "polis", "bibliotek"],
      fraga: "Du har skurit dig och det blöder. Vem hjälper?",
      forklaring: "På vårdcentralen får du hjälp med sår och plåster." },
    { niva: 2, scen: "vilse", ratt: "polis", alt: ["polis", "brandkar", "skola"],
      fraga: "Ett barn har gått vilse i staden. Vem hjälper?",
      forklaring: "Polisen hjälper barn som har gått vilse att hitta hem." },
    { niva: 2, scen: "tand", ratt: "vardcentral", alt: ["vardcentral", "sopbil", "ambulans"],
      fraga: "Du har ont i en tand. Vem hjälper?",
      forklaring: "På vårdcentralen finns tandläkaren som lagar tänder." },

    /* Nivå 3 – tre bilder, lite svårare situationer */
    { niva: 3, scen: "diket", ratt: "ambulans", alt: ["ambulans", "polis", "brandkar"],
      fraga: "En bil har kört i diket och någon är skadad. Vem hjälper?",
      forklaring: "Ambulansen tar hand om den som är skadad." },
    { niva: 3, scen: "rok", ratt: "brandkar", alt: ["brandkar", "sopbil", "vardcentral"],
      fraga: "Det luktar rök från grannens kök. Vem hjälper?",
      forklaring: "Brandkåren kommer och kontrollerar att det inte brinner." },
    { niva: 3, scen: "fort", ratt: "polis", alt: ["polis", "skola", "ambulans"],
      fraga: "En bil kör alldeles för fort förbi skolan. Vem hjälper?",
      forklaring: "Polisen ser till att alla följer trafikreglerna." },
    { niva: 3, scen: "dinosaurie", ratt: "bibliotek", alt: ["bibliotek", "vardcentral", "sopbil"],
      fraga: "Du vill veta hur en dinosaurie såg ut. Vem hjälper?",
      forklaring: "På biblioteket finns böcker om dinosaurier." },
    { niva: 3, scen: "glas", ratt: "sopbil", alt: ["sopbil", "brandkar", "polis"],
      fraga: "Det ligger krossat glas på gatan. Vem hjälper?",
      forklaring: "Sopbilen och de som städar gatan tar bort glaset." }
  ],
  RATT: "Rätt!",
  FEL1: "Nästan. Prova igen.",
  FEL2: "Titta på den som pulserar.",
  NIVA_KLAR: "Snyggt! Nu går vi vidare till nästa nivå.",
  ALLA_KLARA: "Alla nivåer är klara!",
  SLUT_RAD: "Du vet vem som hjälper."
};
