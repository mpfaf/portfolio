// Projektdaten. Einträge hier ändern, löschen oder ergänzen – die Seite baut sich daraus auf.
// type: "prozesse" | "migration" | "produkt" | "design"

window.PROJECT_TYPES = {
  prozesse: { label: "Prozesse & Schnittstellen", plural: "Prozesse & Schnittstellen" },
  migration: { label: "Systemumstellung", plural: "Systemumstellungen" },
  produkt: { label: "Digitales Produkt", plural: "Digitale Produkte" },
  design: { label: "Webdesign & UX", plural: "Webdesign & UX" },
};

window.PROJECTS = [
  {
    shop: "Luftballon Ballonshop",
    type: "migration",
    title: "Umzug des Onlineshops auf ein neues System",
    text: "Wechsel von Shopware zu Shopify inklusive Anbindung an die Warenwirtschaft. Bestände, Bestellungen und Artikel laufen seitdem abgeglichen zwischen Shop und Lager.",
    tags: ["Systemmigration", "Warenwirtschaft", "Datenqualität"],
  },
  {
    shop: "Vogelvilla",
    type: "prozesse",
    title: "Bestellungen automatisch an die Logistik",
    text: "Eine Schnittstelle überträgt Bestellungen aus mehreren Verkaufskanälen in eine Tabelle, mit der Logistik und Manufaktur direkt arbeiten. Kein Abtippen mehr.",
    tags: ["Prozessautomatisierung", "Logistik", "Billbee", "Google Sheets"],
  },
  {
    shop: "ooobox",
    type: "produkt",
    title: "Bestellstrecke für Firmengeschenke",
    text: "Neuentwicklung des Geschenkbox-Konfigurators mit deutlich besserer Bedienbarkeit. Dazu Versand an viele Adressen, Packlisten für das Lager und Anbindung an die Buchhaltung.",
    tags: ["UX", "B2B", "Lager & Versand", "Buchhaltung"],
  },
  {
    shop: "Blufood",
    type: "produkt",
    title: "Bonusprogramm für Stammkunden",
    text: "Kundinnen und Kunden sammeln beim Kauf Punkte und lösen sie für Geschenke oder Rabatte ein.",
    tags: ["Kundenbindung", "Loyalty", "App"],
  },
  {
    shop: "Sechs Onlineshops",
    type: "design",
    title: "Webdesign mit Fokus auf Nutzerführung",
    text: "Gestaltung der Shops Jack Kinsky, Aquafeel, Sitzprofis, Soltendieck, Träumer Schlafkultur und Teekontor Hildesheim.",
    tags: ["UX/UI", "Webdesign", "E-Commerce"],
  },
  {
    shop: "GoCart",
    type: "migration",
    title: "Zusammenführung in zwei neue Shops",
    text: "Produkte, technische Daten und Kunden aus dem alten System übernommen. Bestellungen gehen im passenden Format an das ERP-System.",
    tags: ["Systemmigration", "ERP", "Datenübernahme"],
  },
  {
    shop: "Doyoo",
    type: "prozesse",
    title: "Automatische Gratisbeigaben",
    text: "Wer ein bestimmtes Produkt kauft, bekommt automatisch ein Geschenk dazu, auch im Abo. Das Team pflegt die Regeln selbst, ohne Entwickler.",
    tags: ["Verkaufsförderung", "Self-Service", "Abo-Modell"],
  },
  {
    shop: "Jülicher Genussladen",
    type: "produkt",
    title: "Geschenkkörbe online zusammenstellen",
    text: "Eine bewährte Lösung auf einen neuen Kunden übertragen und erweitert: Altersprüfung bei Alkohol, Grußkarten und Versand an mehrere Adressen.",
    tags: ["Wiederverwendung", "Rechtliche Anforderungen", "Versand"],
  },
  {
    shop: "Elefantenholz",
    type: "produkt",
    title: "Personalisierte Schriftzüge",
    text: "Kundinnen und Kunden sehen ihr Produkt sofort in der Vorschau. Aus jeder Bestellung entstehen automatisch die Dateien für die Fertigung.",
    tags: ["Personalisierung", "Fertigung", "Automatisierung"],
  },
  {
    shop: "Belanoti",
    type: "produkt",
    title: "Boxspringbetten nach Wunsch",
    text: "Viele voneinander abhängige Optionen verständlich aufbereitet. Preise werden nach festen Regeln berechnet, mehrsprachig und für mehrere Länder.",
    tags: ["Preislogik", "Internationalisierung", "UX"],
  },
  {
    shop: "Ellermann",
    type: "produkt",
    title: "Anfragestrecke für Geschäftskunden",
    text: "Container in einer 3D-Ansicht zusammenstellen. Geschäftskunden werden freigeschaltet, am Ende steht eine Anfrage oder ein Auftragsentwurf.",
    tags: ["B2B", "Vertrieb", "3D-Ansicht"],
  },
  {
    shop: "Elli Hoop",
    type: "produkt",
    title: "Hula-Hoop-Reifen mit Gravur",
    text: "Farben pro Segment wählen, optional mit Gravur. Reifen und Gravur bleiben in Bestellung und Erstattung immer verbunden.",
    tags: ["Personalisierung", "Bestellprozess"],
  },
  {
    shop: "Vorhangfritze",
    type: "produkt",
    title: "Gardinen nach Maß",
    text: "Stoff, Farbe und Anbringung wählen, vorbelegt über Links aus Kampagnen. Rückfragen gehen direkt per E-Mail oder WhatsApp.",
    tags: ["Marketing-Kampagnen", "Kundenkontakt"],
  },
  {
    shop: "Duette",
    type: "produkt",
    title: "Plissees nach Maß",
    text: "Maßanfertigung mit Preistabellen. Von jeder Stoffseite führt ein direkter Einstieg in die passende Konfiguration.",
    tags: ["Maßanfertigung", "Preistabellen"],
  },
  {
    shop: "Papieroffizin",
    type: "produkt",
    title: "Handgeschöpftes Papier nach Maß",
    text: "Rohstoff, Format und Grammatur wählen, eigene Dateien hochladen. Bestellung und Fertigung stimmen immer überein.",
    tags: ["Manufaktur", "Datei-Upload"],
  },
];
