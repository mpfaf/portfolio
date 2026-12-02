// Projektdaten. Einträge hier ändern, löschen oder ergänzen – die Seite baut sich daraus auf.
// type: "design" | "konfigurator" | "app" | "prozesse" | "migration"
// img: optionaler Screenshot aus dem Ordner img/ (Querformat 16:10)
// url: optionaler Link zum Live-Shop
// status: optionaler Hinweis für Karten ohne Bild, z. B. "2024 · nicht mehr online"

window.PROJECT_TYPES = {
  konfigurator: { label: "Konfigurator", plural: "Konfiguratoren" },
  app: { label: "App", plural: "Weitere Apps" },
  prozesse: { label: "Prozesse & Schnittstellen", plural: "Prozesse & Schnittstellen" },
  migration: { label: "Systemumstellung", plural: "Systemumstellungen" },
  design: { label: "Webdesign", plural: "Webdesign" },
};

window.PROJECTS = [
  {
    shop: "ooobox",
    type: "konfigurator",
    title: "Bestellstrecke für Firmengeschenke",
    text: "Neuentwicklung des Geschenkbox-Konfigurators mit deutlich besserer Bedienbarkeit, getrennt für Privat- und Firmenkunden. Dazu Versand an viele Adressen, Packlisten für das Lager und Anbindung an die Buchhaltung.",
    tags: ["UX", "B2B", "Lager & Versand", "Buchhaltung"],
    img: "img/ooobox.jpg",
    url: "https://ooobox.de/products/konfigurator",
  },
  {
    shop: "Luftballon Ballonshop",
    type: "migration",
    title: "Umzug des Onlineshops auf ein neues System",
    text: "Wechsel von Shopware zu Shopify inklusive Anbindung an die Warenwirtschaft. Bestände, Bestellungen und Artikel laufen seitdem abgeglichen zwischen Shop und Lager.",
    tags: ["Systemmigration", "Warenwirtschaft", "Datenqualität"],
    img: "img/ballonshop.jpg",
    url: "https://luftballon-ballonshop.de/",
  },
  {
    shop: "Blufood",
    type: "app",
    title: "Bonusprogramm für Stammkunden",
    text: "Kundinnen und Kunden sammeln beim Kauf Punkte („Meeresperlen“) und lösen sie für Geschenke oder Rabatte ein.",
    tags: ["Kundenbindung", "Loyalty", "App"],
    img: "img/blufood.jpg",
    url: "https://blufood.de/pages/meeresperlen",
  },
  {
    shop: "Jülicher Genussladen",
    type: "konfigurator",
    title: "Geschenkkörbe online zusammenstellen",
    text: "Eine bewährte Lösung auf einen neuen Kunden übertragen und erweitert: fünf klare Schritte, Altersprüfung bei Alkohol, Grußkarten und Versand an mehrere Adressen.",
    tags: ["Wiederverwendung", "Rechtliche Anforderungen", "Versand"],
    img: "img/jueli.jpg",
    url: "https://genuss-laden.com/products/geschenkekonfigurator",
  },
  {
    shop: "Vogelvilla",
    type: "prozesse",
    title: "Bestellungen automatisch an die Logistik",
    text: "Eine Schnittstelle überträgt Bestellungen aus mehreren Verkaufskanälen in eine Tabelle, mit der Logistik und Manufaktur direkt arbeiten. Kein Abtippen mehr.",
    tags: ["Prozessautomatisierung", "Logistik", "Billbee", "Google Sheets"],
    status: "Läuft im Hintergrund",
  },
  {
    shop: "Elefantenholz",
    type: "konfigurator",
    title: "Personalisierte Schriftzüge",
    text: "Kundinnen und Kunden sehen ihr Produkt sofort in der Vorschau. Aus jeder Bestellung entstehen automatisch die Dateien für die Fertigung.",
    tags: ["Personalisierung", "Fertigung", "Automatisierung"],
    img: "img/elefantenholz.jpg",
    url: "https://elefantenholz.com/products/personalisierbarer-schriftzug",
  },
  {
    shop: "Visionz",
    type: "app",
    title: "KI-Generator für Demo-Konfiguratoren",
    text: "Interessenten beantworten sechs kurze Fragen und bekommen in rund zwei Minuten einen individuellen Produktkonfigurator, den sie live in einem Shopify-Demo-Store testen können.",
    tags: ["Künstliche Intelligenz", "Lead-Generierung", "Automatisierung"],
    img: "img/visionz-ki.jpg",
    url: "https://www.visionz.de/gratis-konfigurator",
  },
  {
    shop: "Vorhangfritze",
    type: "konfigurator",
    title: "Gardinen nach Maß",
    text: "In vier Schritten zum fertigen Vorhang: Stoff, Farbe, Anbringung und Schiene. Vorbelegt über Links aus Kampagnen, Rückfragen direkt per E-Mail oder WhatsApp.",
    tags: ["Marketing-Kampagnen", "Kundenkontakt"],
    img: "img/vorhangfritze.jpg",
    url: "https://vorhangfritze.de/products/florenz",
  },
  {
    shop: "Deutschle",
    type: "app",
    title: "PDF-Generator für Urkunden",
    text: "Eine App, die Urkunden automatisch als PDF erzeugt.",
    status: "2024 · nicht mehr online",
    tags: ["PDF-Erzeugung", "Automatisierung", "App"],
  },
  {
    shop: "Elli Hoop",
    type: "konfigurator",
    title: "Hula-Hoop-Reifen mit Gravur",
    text: "Modell und Farben pro Segment wählen, optional mit Gravur. Reifen und Gravur bleiben in Bestellung und Erstattung immer verbunden.",
    tags: ["Personalisierung", "Bestellprozess"],
    img: "img/ellihoop.jpg",
    url: "https://elli-hoop.de/products/elli-hoop-reifen-m",
  },
  {
    shop: "28 Onlineshops",
    type: "design",
    title: "Gestaltung von Onlineshops",
    text: "Neben der Entwicklung habe ich 28 Shops gestaltet, mit Fokus auf UX/UI. Darunter Träumer Schlafkultur, Teekontor Hildesheim, Jack Kinsky, Sitzprofis, Soltendieck und Aquafeel aus der Schweiz.",
    tags: ["UX/UI", "Webdesign", "E-Commerce"],
    img: "img/traeumer.jpg",
    url: "https://traeumer-schlafkultur.de/",
  },
];
