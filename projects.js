// Projektdaten. Einträge hier ändern, löschen oder ergänzen – die Seite baut sich daraus auf.
// type: "webapp" | "schnittstelle" | "daten" | "design"

window.PROJECT_TYPES = {
  webapp: { label: "Web-Anwendung", plural: "Web-Anwendungen" },
  schnittstelle: { label: "Apps & Schnittstellen", plural: "Apps & Schnittstellen" },
  daten: { label: "Daten & Migration", plural: "Daten & Migration" },
  design: { label: "Webdesign & UX", plural: "Webdesign & UX" },
};

window.PROJECTS = [
  {
    shop: "ooobox",
    type: "webapp",
    title: "Geschenkbox-Konfigurator für Firmenkunden",
    text: "Neu entwickelt mit deutlich besserer Bedienbarkeit als der Vorgänger: mehrstufige Auswahl, Anschreiben als PDF, Versand an mehrere Adressen, automatische Packlisten und Anbindung an die Buchhaltung.",
    tags: ["JavaScript", "Node.js", "Liquid", "Webhooks", "Lexware-API", "UX"],
  },
  {
    shop: "Luftballon Ballonshop",
    type: "daten",
    title: "Migration von Shopware zu Shopify",
    text: "Kompletter Systemumzug inklusive Anbindung an die Warenwirtschaft: Bestände, Bestellungen und Artikel werden abgeglichen, Produktdaten bereinigt und angereichert.",
    tags: ["Datenmigration", "Warenwirtschaft", "Python", "CSV", "API"],
  },
  {
    shop: "Vogelvilla",
    type: "schnittstelle",
    title: "Schnittstelle Billbee → Google Sheets",
    text: "Bestellungen aus mehreren Verkaufskanälen werden automatisch in eine Tabelle für die Logistik übertragen, aufbereitet für die Manufaktur.",
    tags: ["API-Schnittstelle", "Webhooks", "Google Apps Script", "Automation"],
  },
  {
    shop: "Blufood",
    type: "schnittstelle",
    title: "App für ein Bonusprogramm",
    text: "Kundinnen und Kunden sammeln beim Kauf Punkte und lösen sie für Geschenke oder Rabatte ein.",
    tags: ["Node.js", "JavaScript", "Punkte-Logik", "Admin-Oberfläche"],
  },
  {
    shop: "Sechs Onlineshops",
    type: "design",
    title: "Webdesign mit Fokus auf UX/UI",
    text: "Gestaltung der Shops Jack Kinsky, Aquafeel, Sitzprofis, Soltendieck, Träumer Schlafkultur und Teekontor Hildesheim.",
    tags: ["UX/UI", "Webdesign", "Liquid", "CSS"],
  },
  {
    shop: "Jülicher Genussladen",
    type: "webapp",
    title: "Geschenkkorb-Konfigurator",
    text: "Ein bestehendes System auf einen neuen Kunden übertragen und erweitert: Altersprüfung, Grußkarten und Versand an mehrere Adressen, abgesichert durch automatisierte Tests.",
    tags: ["JavaScript", "Node.js", "Webhooks", "Playwright"],
  },
  {
    shop: "Elefantenholz",
    type: "webapp",
    title: "Schriftzüge mit Live-Vorschau",
    text: "Schriftart, Größe und Material ändern die Vorschau sofort. Aus jeder Bestellung entstehen Schneide- und Druckdateien für die Fertigung.",
    tags: ["JavaScript", "SVG", "PDF-Erzeugung", "Node.js"],
  },
  {
    shop: "Doyoo",
    type: "schnittstelle",
    title: "Regeln für Gratisprodukte",
    text: "Wer ein bestimmtes Produkt kauft, bekommt automatisch ein Geschenk dazu, auch im Abo. Die Regeln pflegt das Team selbst in einer Admin-Oberfläche.",
    tags: ["Node.js", "Regel-Logik", "Admin-Oberfläche"],
  },
  {
    shop: "Belanoti",
    type: "webapp",
    title: "Konfigurator für Boxspringbetten",
    text: "Viele voneinander abhängige Optionen in einer Oberfläche. Preise werden serverseitig über Formeln berechnet, mehrsprachig und für mehrere Länder.",
    tags: ["JavaScript", "Node.js", "Preislogik", "Mehrsprachigkeit"],
  },
  {
    shop: "Elli Hoop",
    type: "webapp",
    title: "Produkt-Konfigurator mit Gravur",
    text: "Farbe pro Segment wählen, optional mit Gravur. Hauptprodukt und Gravur bleiben im Warenkorb gekoppelt, auch bei Erstattungen.",
    tags: ["JavaScript", "Webhooks", "Datenkonsistenz"],
  },
  {
    shop: "Vorhangfritze",
    type: "webapp",
    title: "Gardinen-Konfigurator",
    text: "Stoff, Farbe, Anbringung und Schiene wählen, vorbelegt über Kampagnen-Links. Rückfragen gehen direkt per E-Mail oder WhatsApp.",
    tags: ["JavaScript", "Liquid", "API"],
  },
  {
    shop: "GoCart",
    type: "daten",
    title: "Migration von PrestaShop in zwei Shops",
    text: "Produkte, Varianten, technische Daten und Kunden übernommen, dazu ein Bestellexport im Format des ERP-Systems.",
    tags: ["Datenmigration", "ERP-Export", "Python", "CSV"],
  },
  {
    shop: "Duette",
    type: "webapp",
    title: "Konfigurator für Plissees nach Maß",
    text: "Maßanfertigung mit Preistabellen und strukturierten Produktdaten. Von jeder Stoffseite führt ein Einstieg direkt in die passende Konfiguration.",
    tags: ["JavaScript", "Datenmodellierung", "API"],
  },
  {
    shop: "Ellermann",
    type: "webapp",
    title: "Container-Konfigurator mit 3D-Ansicht",
    text: "Geschäftskunden stellen Container in 3D zusammen. Mit Registrierung und Freischaltung, am Ende steht eine Anfrage oder ein Auftragsentwurf.",
    tags: ["JavaScript", "3D-Ansicht", "Zugriffskontrolle"],
  },
  {
    shop: "Papieroffizin",
    type: "webapp",
    title: "Konfigurator für Papier nach Maß",
    text: "Rohstoff, Format, Grammatur und Einschlüsse wählen, mit Datei-Upload. Die Menge ist gesperrt, damit Bestellung und Fertigung übereinstimmen.",
    tags: ["JavaScript", "Datei-Upload"],
  },
];
