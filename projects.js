// Projektdaten. Einträge hier ändern, löschen oder ergänzen – die Seite baut sich daraus auf.
// type: "konfigurator" | "app" | "daten" | "weitere"

window.PROJECT_TYPES = {
  konfigurator: { label: "Konfigurator", plural: "Konfiguratoren" },
  app: { label: "Shopify-App", plural: "Shopify-Apps" },
  daten: { label: "Daten & Automation", plural: "Daten & Automation" },
  weitere: { label: "Web", plural: "Weitere Projekte" },
};

window.PROJECTS = [
  {
    shop: "ooobox",
    type: "konfigurator",
    title: "Geschenkbox-Konfigurator für Firmenkunden",
    text: "Inhalte wählen, Grußkarte oder eigenes Anschreiben als PDF, Versand an mehrere Adressen und Packlisten für das Lager. Ab 50 Boxen wird daraus eine Projektanfrage.",
    tags: ["Cart Transform", "Checkout UI", "Order Printer", "Lexware", "Webhooks"],
  },
  {
    shop: "Jülicher Genussladen",
    type: "konfigurator",
    title: "Geschenkkorb-Konfigurator für Feinkost",
    text: "Das Geschenkbox-System angepasst an einen Feinkostladen: Banderolen, Grußkarte, Altersprüfung bei Alkohol und Versand an mehrere Adressen.",
    tags: ["Checkout UI", "Order Printer", "Webhooks", "Playwright"],
  },
  {
    shop: "Belanoti",
    type: "konfigurator",
    title: "Boxspringbett-Konfigurator",
    text: "Serie, Größe, Kopfteil, Stoff, Füße, Matratze und Topper. Der Preis wird immer auf dem Server berechnet, auch für mehrere Märkte und Sprachen.",
    tags: ["Preisformeln", "Markets", "App Proxy", "Jest", "Puppeteer"],
  },
  {
    shop: "Duette",
    type: "konfigurator",
    title: "Plissees nach Maß",
    text: "Bedienart, Montage und Modell wählen. Von jeder Stoff-Produktseite führt ein Button direkt in den passenden Konfigurator.",
    tags: ["Metaobjects", "App Proxy", "Inventory API"],
  },
  {
    shop: "Elefantenholz",
    type: "konfigurator",
    title: "Schriftzüge aus Holz und Acryl",
    text: "Schriftart, Größe und Material mit Live-Vorschau. Zu jeder Bestellung entstehen die Schneide- und Druckdateien als SVG und PDF.",
    tags: ["SVG-Erzeugung", "pdf-lib", "Metaobjects"],
  },
  {
    shop: "Ellermann",
    type: "konfigurator",
    title: "Container-Konfigurator mit 3D-Ansicht",
    text: "Container-Typen in 3D zusammenstellen. Geschäftskunden registrieren sich oder werden freigeschaltet, am Ende steht eine Anfrage oder ein Auftragsentwurf.",
    tags: ["3D (model-viewer)", "Draft Orders", "Freischaltung", "E-Mail"],
  },
  {
    shop: "Elli Hoop",
    type: "konfigurator",
    title: "Hula-Hoop-Reifen nach Wunsch",
    text: "Modell und Farbe pro Segment wählen, optional mit Gravur. Reifen und Gravur bleiben im Warenkorb fest verbunden, auch bei Rückerstattungen.",
    tags: ["Cart Transform (Rust)", "Webhooks", "Metafelder"],
  },
  {
    shop: "Papieroffizin",
    type: "konfigurator",
    title: "Handgeschöpftes Papier nach Maß",
    text: "Produkttyp, Rohstoff, Format, Grammatur und Einschlüsse wählen. Die Menge im Warenkorb ist gesperrt, damit die Konfiguration stimmt.",
    tags: ["App Proxy", "App Embed", "Datei-Upload"],
  },
  {
    shop: "Vorhangfritze",
    type: "konfigurator",
    title: "Vorhang-Konfigurator",
    text: "Stoff, Farbe, Anbringung und Schiene wählen, vorbelegt über Links aus Kampagnen. Rückfragen gehen direkt per E-Mail oder WhatsApp.",
    tags: ["App Proxy", "Varianten-Erzeugung", "Theme-Block"],
  },
  {
    shop: "Doyoo",
    type: "app",
    title: "Gratisprodukt zum Kauf",
    text: "Wer ein bestimmtes Produkt kauft, bekommt automatisch ein Geschenk in den Warenkorb, auch bei Abo-Bestellungen. Die Regeln pflegt der Händler selbst.",
    tags: ["Discount Function", "App Embed", "Abos"],
  },
  {
    shop: "Ballonshop",
    type: "daten",
    title: "Umzug von Shopware zu Shopify",
    text: "Produktdaten bereinigt und mit Anlass, Motiv und Größe angereichert, SEO-Texte, Kollektionen und Weiterleitungen erzeugt.",
    tags: ["Python", "CSV", "SEO", "Redirects"],
  },
  {
    shop: "Ballonshop",
    type: "daten",
    title: "Kollektionen, Preise und Zahlungsregeln",
    text: "Skripte für Themenwelten und Metafelder, Preisabgleich mit der Warenwirtschaft und die Regel „Barzahlung nur bei Abholung“.",
    tags: ["Python", "GraphQL Admin API", "Payment Function", "Pickware"],
  },
  {
    shop: "GoCart",
    type: "daten",
    title: "Umzug von PrestaShop in zwei Shops",
    text: "Produkte, Varianten, technische Daten und Kunden übernommen, Bestellexport für das ERP und Theme-Bausteine für Lieferzeit und Datenblatt.",
    tags: ["Python", "GraphQL Admin API", "ERP-Export", "Liquid"],
  },
  {
    shop: "Vogelvilla",
    type: "daten",
    title: "Bestellungen in die Manufaktur",
    text: "Bestellungen aus Etsy und Shopify landen automatisch in Google Sheets für die Fertigung, dazu ein B2B-Kundenimport.",
    tags: ["Apps Script", "Billbee", "Google Sheets", "B2B"],
  },
];
