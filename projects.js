// Projektdaten. Texte hier ändern, die Seite baut sich daraus auf.
//
// FEATURED: die drei ausführlichen Fallbeispiele (Ausgangslage, Was ich herausgefunden habe, Umsetzung, Ergebnis)
//   analysis ist optional
// PROJECTS: die kompakte Liste darunter
//   img: optionaler Screenshot aus img/, url: optionaler Link, status: Hinweis statt Link

window.FEATURED = [
  {
    shop: "ooobox",
    kind: "Produktkonfigurator für Privat- und Firmenkunden",
    title: "Ein Geschenkbox-Konfigurator, der Firmenbestellungen mitdenkt",
    situation:
      "Firmenkunden konnten im Shop keine Box direkt bestellen, sondern mussten jede Anfrage per Mail schicken. Und viele Kunden fanden den alten Konfigurator schwer zu bedienen.",
    work:
      "Ich habe den Konfigurator neu entwickelt und dabei vor allem auf eine einfache Bedienung geachtet. Kunden stellen ihre Box Schritt für Schritt zusammen und sehen in einer Vorschau, wie sie sich füllt. Firmenkunden haben einen eigenen Weg, auf dem sie viele Boxen auf einmal bestellen und an verschiedene Adressen schicken können. Ab 50 Boxen wird daraus eine Projektanfrage, damit große Aufträge persönlich betreut werden.",
    result:
      "Der neue Konfigurator ist deutlich einfacher zu bedienen, und Firmenkunden können ihre Boxen jetzt direkt im Shop bestellen statt per Mail.",
    img: "img/ooobox.jpg",
    url: "https://ooobox.de/products/konfigurator",
  },
  {
    shop: "Luftballon Ballonshop",
    kind: "Systemumstellung mit Warenwirtschaft und Webdesign",
    title: "Umzug eines Shops mit über 10.000 Artikeln",
    situation:
      "Der Shop lief auf Shopware und sollte zu Shopify wechseln, ohne die Verbindung zur Warenwirtschaft zu verlieren.",
    work:
      "Produktdaten bereinigt und um Merkmale wie Anlass, Motiv und Größe ergänzt, Kategorien und Weiterleitungen erzeugt, die Warenwirtschaft angebunden und den neuen Shop gestaltet. Das Design ist bewusst schlicht gehalten, so hat es sich der Kunde gewünscht.",
    result: "Bestände, Bestellungen und Artikel laufen seitdem abgeglichen zwischen Shop und Lager.",
    img: "img/ballonshop.jpg",
    url: "https://luftballon-ballonshop.de/",
  },
  {
    shop: "Jülicher Genussladen",
    kind: "Produktkonfigurator für Geschenkkörbe",
    title: "Geschenkkörbe selbst zusammenstellen, nicht mehr nur für Firmen",
    situation:
      "Individuelle Geschenkkörbe konnten nur Geschäftskunden anfragen, und zwar über ein Kontaktformular.",
    work:
      "Aus den Anforderungen habe ich zuerst ein Mockup erstellt und danach den Konfigurator entwickelt. Kunden stellen ihren Korb in fünf Schritten zusammen, mit Altersprüfung bei Alkohol, Grußkarte und Versand an mehrere Adressen.",
    result: "Seitdem stellen auch Privatkunden ihre Geschenkkörbe selbst im Shop zusammen.",
    img: "img/jueli.jpg",
    url: "https://genuss-laden.com/products/geschenkekonfigurator",
  },
];

window.PROJECTS = [
  {
    shop: "Elefantenholz",
    kind: "Konfigurator",
    text: "Personalisierte Schriftzüge mit Live-Vorschau. Aus jeder Bestellung entstehen automatisch die Dateien für die Fertigung.",
    img: "img/elefantenholz.jpg",
    url: "https://elefantenholz.com/products/personalisierbarer-schriftzug",
  },
  {
    shop: "Vorhangfritze",
    kind: "Konfigurator",
    text: "Vorhänge nach Maß in vier Schritten, vorbelegt über Links aus Kampagnen.",
    img: "img/vorhangfritze.jpg",
    url: "https://vorhangfritze.de/products/florenz",
  },
  {
    shop: "Elli Hoop",
    kind: "Konfigurator",
    text: "Hula-Hoop-Reifen mit Farbe pro Segment und optionaler Gravur, die bei Bestellung und Erstattung mit dem Reifen verknüpft bleibt.",
    img: "img/ellihoop.jpg",
    url: "https://elli-hoop.de/products/elli-hoop-reifen-m",
  },
  {
    shop: "Blufood",
    kind: "App",
    text: "Bonusprogramm: Kunden sammeln beim Kauf Punkte und lösen sie für Geschenke oder Rabatte ein.",
    img: "img/blufood.jpg",
    url: "https://blufood.de/pages/meeresperlen",
  },
  {
    shop: "Vogelvilla",
    kind: "Prozessautomatisierung",
    text: "Bestellungen aus mehreren Verkaufskanälen werden über Billbee automatisch in eine Google-Tabelle für Logistik und Manufaktur übertragen.",
    status: "Läuft im Hintergrund",
  },
  {
    shop: "Visionz",
    kind: "KI-Anwendung",
    text: "Ein Fragebogen in sechs Schritten, aus dessen Antworten eine KI einen individuellen Konfigurator in einem echten Demo-Shop erzeugt.",
    img: "img/visionz-ki.jpg",
    url: "https://www.visionz.de/gratis-konfigurator",
  },
  {
    shop: "28 Onlineshops",
    kind: "Gestaltung",
    text: "Gestaltung mit Fokus auf UX/UI, unter anderem für Jack Kinsky, Teekontor Hildesheim, Sitzprofis, Soltendieck und Aquafeel.",
    img: "img/jackkinsky.jpg",
    url: "https://jackkinsky.de/",
  },
];
