// Alle 48 Zauber. Namen und Werte nach dem Handbuch des Zauberers v4.2,
// Endgame-Effekte ("bonus") nach der Anleitung 1.9, Seite 21.
const SCHULEN = [
  { id: "technisch", name: "Technisch", titel: "Technische Tricks" },
  { id: "mental", name: "Mental", titel: "Mentale Tricks" },
  { id: "entfesselung", name: "Entfesselung", titel: "Entfesselungstricks" },
  { id: "optisch", name: "Optisch", titel: "Optische Illusionen" },
];

// Preis in Münzen: einfach 1, aufwändig 2, speziell 3
const REQUISITEN = [
  { id: "stoff", name: "Stoff", preis: 1 },
  { id: "holz", name: "Holz", preis: 1 },
  { id: "glas", name: "Glas", preis: 1 },
  { id: "metall", name: "Metall", preis: 1 },
  { id: "tier", name: "Tier", preis: 2 },
  { id: "petroleum", name: "Petroleum", preis: 2 },
  { id: "saege", name: "Säge", preis: 2 },
  { id: "seil", name: "Seil", preis: 2 },
  { id: "verkleidung", name: "Verkleidung", preis: 3 },
  { id: "schloss", name: "Schloss", preis: 3 },
  { id: "spiegel", name: "Spiegel", preis: 3 },
  { id: "zahnrad", name: "Zahnrad", preis: 3 },
];

const ZAUBER = [
  {"id": "burning-mummy", "name": "Die brennende Mumie", "schule": "entfesselung", "mindestruhm": 1, "requisiten": {"stoff": 3, "petroleum": 1}, "ruhm": 2, "muenzen": 2, "splitter": 0, "plaettchen": 1, "aktionen": 1},
  {"id": "barricaded-barrels", "name": "Durch ein Nadelöhr", "schule": "entfesselung", "mindestruhm": 1, "requisiten": {"holz": 2}, "ruhm": 1, "muenzen": 1, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "stocks-escape", "name": "Flucht aus dem Pranger", "schule": "entfesselung", "mindestruhm": 1, "requisiten": {"holz": 2, "metall": 2}, "ruhm": 0, "muenzen": 1, "splitter": 1, "plaettchen": 2, "aktionen": 1},
  {"id": "water-tank-escape", "name": "Chinesische Wasserfolterzelle", "schule": "entfesselung", "mindestruhm": 1, "requisiten": {"glas": 2, "metall": 2, "seil": 1}, "ruhm": 1, "muenzen": 2, "splitter": 1, "plaettchen": 2, "aktionen": 1},
  {"id": "wolf-cage", "name": "Der Wolfskäfig", "schule": "entfesselung", "mindestruhm": 16, "requisiten": {"metall": 2, "petroleum": 1, "tier": 2}, "ruhm": 3, "muenzen": 3, "splitter": 1, "plaettchen": 1, "aktionen": 1},
  {"id": "zig-zag-lady", "name": "Der Mann ohne Mitte", "schule": "entfesselung", "mindestruhm": 16, "requisiten": {"holz": 3, "stoff": 1, "petroleum": 1}, "ruhm": 2, "muenzen": 3, "splitter": 0, "plaettchen": 3, "aktionen": 1},
  {"id": "prison-break", "name": "Ausbruch aus der Gefängniszelle", "schule": "entfesselung", "mindestruhm": 16, "requisiten": {"metall": 3, "verkleidung": 2}, "ruhm": 3, "muenzen": 3, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "walled", "name": "Eingemauert", "schule": "entfesselung", "mindestruhm": 16, "requisiten": {"holz": 3, "metall": 3, "schloss": 1}, "ruhm": 3, "muenzen": 2, "splitter": 1, "plaettchen": 2, "aktionen": 1},
  {"id": "transported-man", "name": "Magische Wanderung", "schule": "entfesselung", "mindestruhm": 36, "requisiten": {"stoff": 3, "petroleum": 2, "verkleidung": 2}, "ruhm": 5, "muenzen": 3, "splitter": 2, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 4 Ruhm für jeden deiner Tricks mit einem Mindestruhm von 36 („Magische Wanderung“ zählt mit)."},
  {"id": "buried-alive", "name": "Lebendig begraben", "schule": "entfesselung", "mindestruhm": 36, "requisiten": {"holz": 3, "schloss": 3}, "ruhm": 4, "muenzen": 4, "splitter": 0, "plaettchen": 2, "aktionen": 1, "bonus": "Du erhältst 7 Ruhm, falls du einen Ingenieur angestellt hast."},
  {"id": "assistants-revenge", "name": "Die Rache der Assistentin", "schule": "entfesselung", "mindestruhm": 36, "requisiten": {"glas": 3, "saege": 2, "spiegel": 2}, "ruhm": 6, "muenzen": 6, "splitter": 0, "plaettchen": 1, "aktionen": 1, "bonus": "Du erhältst 7 Ruhm, falls du einen Assistenten angestellt hast."},
  {"id": "iron-maiden", "name": "Die eiserne Jungfrau", "schule": "entfesselung", "mindestruhm": 36, "requisiten": {"metall": 3, "saege": 3, "schloss": 2}, "ruhm": 5, "muenzen": 5, "splitter": 1, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 4 Ruhm für jeden deiner Tricks mit einem Mindestruhm von 1."},
  {"id": "living-piano", "name": "Das lebende Klavier", "schule": "technisch", "mindestruhm": 1, "requisiten": {"holz": 1, "glas": 1, "tier": 1}, "ruhm": 1, "muenzen": 1, "splitter": 0, "plaettchen": 3, "aktionen": 1},
  {"id": "linking-rings", "name": "Verschränkte Ringe", "schule": "technisch", "mindestruhm": 1, "requisiten": {"metall": 2}, "ruhm": 0, "muenzen": 2, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "chinese-sticks", "name": "Chinesische Schnurstäbe", "schule": "technisch", "mindestruhm": 1, "requisiten": {"holz": 2, "seil": 2}, "ruhm": 1, "muenzen": 2, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "levitation", "name": "Die schwebende Jungfrau", "schule": "technisch", "mindestruhm": 1, "requisiten": {"glas": 3, "petroleum": 2, "seil": 1}, "ruhm": 2, "muenzen": 3, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "vanishing-bird-cage", "name": "Der verschwindende Vogelkäfig", "schule": "technisch", "mindestruhm": 16, "requisiten": {"stoff": 2, "tier": 2, "zahnrad": 1}, "ruhm": 2, "muenzen": 3, "splitter": 1, "plaettchen": 2, "aktionen": 1},
  {"id": "mechanical-hornet", "name": "Die Stahlhornisse", "schule": "technisch", "mindestruhm": 16, "requisiten": {"metall": 3, "petroleum": 1, "zahnrad": 1}, "ruhm": 4, "muenzen": 3, "splitter": 0, "plaettchen": 2, "aktionen": 2},
  {"id": "sawing-the-assistant-in-half", "name": "Die zersägte Jungfrau", "schule": "technisch", "mindestruhm": 16, "requisiten": {"holz": 3, "saege": 3}, "ruhm": 1, "muenzen": 5, "splitter": 0, "plaettchen": 3, "aktionen": 1},
  {"id": "bullet-catch", "name": "Kugelfang", "schule": "technisch", "mindestruhm": 16, "requisiten": {"metall": 2, "seil": 2, "petroleum": 2}, "ruhm": 3, "muenzen": 4, "splitter": 0, "plaettchen": 3, "aktionen": 2},
  {"id": "hellhound", "name": "Der Höllenhund", "schule": "technisch", "mindestruhm": 36, "requisiten": {"stoff": 3, "petroleum": 1, "tier": 2, "schloss": 2}, "ruhm": 6, "muenzen": 5, "splitter": 1, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 2 Ruhm zusätzlich für jede spezielle Auftragskarte, die du noch auf der Hand hast."},
  {"id": "aztec-lady", "name": "Die Aztekenprinzessin", "schule": "technisch", "mindestruhm": 36, "requisiten": {"glas": 2, "saege": 1, "zahnrad": 2, "schloss": 1}, "ruhm": 5, "muenzen": 5, "splitter": 0, "plaettchen": 3, "aktionen": 2, "bonus": "Du erhältst 2 Ruhm für jedes Trickplättchen auf einer Trickkarte in deiner Werkstatt (nicht im Theater)."},
  {"id": "horror-saws", "name": "Die Sägen des Schreckens", "schule": "technisch", "mindestruhm": 36, "requisiten": {"holz": 3, "saege": 2, "zahnrad": 2}, "ruhm": 4, "muenzen": 8, "splitter": 0, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 1 Ruhm zusätzlich für jeden Trickerion-Splitter, den du noch hast."},
  {"id": "automaton", "name": "Der Automatenmensch", "schule": "technisch", "mindestruhm": 36, "requisiten": {"metall": 3, "petroleum": 3, "zahnrad": 3}, "ruhm": 7, "muenzen": 7, "splitter": 0, "plaettchen": 1, "aktionen": 1, "bonus": "Du erhältst 4 Ruhm für jeden deiner Tricks mit einem Mindestruhm von 16."},
  {"id": "rabbit-from-the-top-hat", "name": "Kaninchen aus dem Zylinder", "schule": "optisch", "mindestruhm": 1, "requisiten": {"metall": 1, "stoff": 1, "tier": 1}, "ruhm": 3, "muenzen": 1, "splitter": 0, "plaettchen": 1, "aktionen": 1},
  {"id": "card-manipulation", "name": "Kartenkunststück", "schule": "optisch", "mindestruhm": 1, "requisiten": {"holz": 3, "stoff": 3}, "ruhm": 1, "muenzen": 1, "splitter": 1, "plaettchen": 2, "aktionen": 1},
  {"id": "enchanted-butterflies", "name": "Verzauberte Schmetterlinge", "schule": "optisch", "mindestruhm": 1, "requisiten": {"stoff": 2}, "ruhm": 2, "muenzen": 0, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "pub-in-a-bottle", "name": "Wasser zu Wein", "schule": "optisch", "mindestruhm": 1, "requisiten": {"glas": 3, "seil": 1, "saege": 1}, "ruhm": 2, "muenzen": 2, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "fishing-in-the-air", "name": "Fische aus dem Nichts", "schule": "optisch", "mindestruhm": 16, "requisiten": {"holz": 3, "seil": 2, "tier": 3}, "ruhm": 3, "muenzen": 4, "splitter": 1, "plaettchen": 3, "aktionen": 2},
  {"id": "paper-shred", "name": "Die zerrissene Zeitung", "schule": "optisch", "mindestruhm": 16, "requisiten": {"stoff": 3, "saege": 2, "spiegel": 1}, "ruhm": 4, "muenzen": 2, "splitter": 1, "plaettchen": 2, "aktionen": 2},
  {"id": "self-decapitation", "name": "Selbstenthauptung", "schule": "optisch", "mindestruhm": 16, "requisiten": {"metall": 3, "saege": 1, "verkleidung": 1}, "ruhm": 3, "muenzen": 2, "splitter": 0, "plaettchen": 3, "aktionen": 1},
  {"id": "shattered-mirror", "name": "Der zersprungene Spiegel", "schule": "optisch", "mindestruhm": 16, "requisiten": {"holz": 3, "glas": 3, "spiegel": 2}, "ruhm": 5, "muenzen": 3, "splitter": 0, "plaettchen": 2, "aktionen": 2},
  {"id": "beast-within", "name": "Die Bestie in mir", "schule": "optisch", "mindestruhm": 36, "requisiten": {"metall": 3, "tier": 3, "spiegel": 1, "verkleidung": 1}, "ruhm": 7, "muenzen": 3, "splitter": 1, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 10 Ruhm, wenn du 4 Tricks besitzt (der Mindestruhm spielt keine Rolle)."},
  {"id": "vanishing-elephant", "name": "Der verschwundene Elefant", "schule": "optisch", "mindestruhm": 36, "requisiten": {"glas": 3, "tier": 2, "schloss": 2, "spiegel": 1}, "ruhm": 9, "muenzen": 4, "splitter": 0, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 7 Ruhm, falls du einen Manager angestellt hast."},
  {"id": "mutilation", "name": "Der geteilte Mann", "schule": "optisch", "mindestruhm": 36, "requisiten": {"glas": 2, "stoff": 3, "saege": 2, "verkleidung": 1}, "ruhm": 6, "muenzen": 5, "splitter": 0, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 12 Ruhm, falls du alle 3 Spezialisten angestellt hast."},
  {"id": "stairs-of-water", "name": "Die Wassertreppe", "schule": "optisch", "mindestruhm": 36, "requisiten": {"glas": 3, "petroleum": 2, "spiegel": 1, "zahnrad": 1}, "ruhm": 5, "muenzen": 4, "splitter": 2, "plaettchen": 3, "aktionen": 3, "bonus": "Du erhältst 2 Ruhm für jedes aufwändige Requisit in deiner Werkstatt (der Manager-Bonus zählt mit)."},
  {"id": "spirit-hand", "name": "Die Geisterhand", "schule": "mental", "mindestruhm": 1, "requisiten": {"stoff": 3, "seil": 1, "tier": 1}, "ruhm": 2, "muenzen": 1, "splitter": 1, "plaettchen": 2, "aktionen": 1},
  {"id": "breath-of-life", "name": "Der Hauch des Lebens", "schule": "mental", "mindestruhm": 1, "requisiten": {"metall": 1, "stoff": 2, "saege": 1}, "ruhm": 2, "muenzen": 3, "splitter": 0, "plaettchen": 1, "aktionen": 1},
  {"id": "mind-reading", "name": "Gedanken lesen", "schule": "mental", "mindestruhm": 1, "requisiten": {"glas": 2}, "ruhm": 0, "muenzen": 0, "splitter": 1, "plaettchen": 3, "aktionen": 1},
  {"id": "window-to-the-otherworld", "name": "Das Fenster in die Geisterwelt", "schule": "mental", "mindestruhm": 1, "requisiten": {"metall": 2, "petroleum": 1, "spiegel": 1}, "ruhm": 3, "muenzen": 2, "splitter": 0, "plaettchen": 2, "aktionen": 1},
  {"id": "ghost-trap", "name": "Der gefangene Geist", "schule": "mental", "mindestruhm": 16, "requisiten": {"holz": 3, "glas": 3, "stoff": 3, "tier": 3}, "ruhm": 3, "muenzen": 3, "splitter": 1, "plaettchen": 3, "aktionen": 2},
  {"id": "floating-table", "name": "Der schwebende Tisch", "schule": "mental", "mindestruhm": 16, "requisiten": {"holz": 3, "stoff": 3, "seil": 3, "petroleum": 1}, "ruhm": 5, "muenzen": 2, "splitter": 1, "plaettchen": 2, "aktionen": 2},
  {"id": "future-sight", "name": "Der Blick in die Zukunft", "schule": "mental", "mindestruhm": 16, "requisiten": {"metall": 2, "stoff": 2, "spiegel": 1}, "ruhm": 4, "muenzen": 1, "splitter": 0, "plaettchen": 1, "aktionen": 1},
  {"id": "peppers-ghost", "name": "Peppers Geist", "schule": "mental", "mindestruhm": 16, "requisiten": {"glas": 2, "saege": 2, "verkleidung": 2}, "ruhm": 4, "muenzen": 5, "splitter": 0, "plaettchen": 2, "aktionen": 2},
  {"id": "metamorphosis", "name": "Metamorphose", "schule": "mental", "mindestruhm": 36, "requisiten": {"glas": 3, "stoff": 3, "seil": 3, "verkleidung": 3}, "ruhm": 10, "muenzen": 4, "splitter": 0, "plaettchen": 3, "aktionen": 3, "bonus": "Du erhältst 1 Ruhm zusätzlich für je 3 Münzen, die du noch hast (abgerundet)."},
  {"id": "balsamos-skull", "name": "Der Schädel des Balsamo", "schule": "mental", "mindestruhm": 36, "requisiten": {"metall": 3, "seil": 2, "schloss": 1}, "ruhm": 4, "muenzen": 3, "splitter": 2, "plaettchen": 3, "aktionen": 2, "bonus": "Du erhältst 3 Ruhm für jedes spezielle Requisit in deiner Werkstatt (der Manager-Bonus zählt mit)."},
  {"id": "seance", "name": "Séance", "schule": "mental", "mindestruhm": 36, "requisiten": {"holz": 3, "glas": 2, "petroleum": 2, "spiegel": 2}, "ruhm": 7, "muenzen": 5, "splitter": 1, "plaettchen": 2, "aktionen": 2, "bonus": "Du erhältst 3 Ruhm für jeden deiner Handlanger."},
  {"id": "skeleton-dance", "name": "Der Tanz mit dem Skelett", "schule": "mental", "mindestruhm": 36, "requisiten": {"glas": 3, "seil": 2, "zahnrad": 2}, "ruhm": 6, "muenzen": 4, "splitter": 0, "plaettchen": 3, "aktionen": 3, "bonus": "Du erhältst 1 Ruhm für jedes einfache Requisit in deiner Werkstatt (der Manager-Bonus zählt mit)."}
];

// Nach dem Handbuch des Zauberers v4.2, Bilder in bilder/prophezeiungen/1.webp bis 27.webp
const PROPHEZEIUNGEN = [
  "Hast du in dieser Runde „die Trommel gerührt“, haben deine Handlanger 2 AP statt 1 AP.",
  "Verdopple die Summe an Münzen des gewählten Würfels, wenn du die Aktion „Geld beschaffen“ nutzt.",
  "Die Aktion „Geld beschaffen“ kostet 1 AP.",
  "Du erhältst sofort 2 Ruhmespunkte, wenn du einen technischen Trick aufbaust.",
  "Du erhältst sofort 2 Ruhmespunkte, wenn du einen Entfesselungstrick aufbaust.",
  "Du erhältst sofort 2 Ruhmespunkte, wenn du einen mentalen Trick aufbaust.",
  "Es gibt keinen Malus/Bonus für die Vorstellungen am Donnerstag/Sonntag.",
  "Alle Boni des vorführenden Zauberers verdoppeln sich in dieser Runde.",
  "Für die Tricks der Gastdarsteller in einer Vorführung gilt nicht deren Malus/Bonus für den Wochentag, sondern der des aufführenden Zauberers.",
  "Immer, wenn du einen oder mehr Trickerion-Splitter bekommst, erhältst du 1 Splitter zusätzlich.",
  "Immer, wenn du einen oder mehr Trickerion-Splitter bekommst, erhältst du zusätzlich 2 Ruhmespunkte.",
  "Es kostet 3 Münzen, die +2 AP-Felder in der Stadt, am Marktplatz oder in den Dunklen Gassen zu nutzen.",
  "Jeder Mitarbeiter hat nur 1 Basis-AP.",
  "Mit der Aktion „Einkaufen“ kann man auch Requisiten erwerben, die sich im Bestellbereich des Marktplatzes befinden.",
  "Alle Requisiten kosten 2 Münzen.",
  "Die Aktion „Mitarbeiter einstellen“ kostet 1 AP.",
  "Die Aktion „Einen Trick lernen“ kostet 1 AP.",
  "Die Dunkle-Gassen-Aktion „Ziehe weitere Karten“ kostet 1 AP.",
  "Du erhältst sofort 2 Ruhmespunkte, wenn du einen optischen Trick aufbaust.",
  "Der Samstag hat einen Bonus von +1 Ruhm und +1 Münze (genauso wie der Sonntag).",
  "Der Freitag hat einen Malus von −1 Ruhm und −1 Münze (genauso wie der Donnerstag).",
  "Während der Vorstellung erhältst du alle entsprechenden Belohnungen in Ruhm statt in Münzen.",
  "Du darfst „Mitarbeiter verstärken“ auch im Theater nutzen.",
  "Wenn du „Mitarbeiter verstärken“ nutzt, erhältst du +2 AP statt +1 AP.",
  "Während der Phase „Mitarbeiter einsetzen“ darfst du in jedem deiner Züge 2 statt 1 Mitarbeiter einsetzen.",
  "Du musst deinen Mitarbeiter auf dem Feld mit dem niedrigsten verfügbaren AP-Modifikator einsetzen.",
  "Es werden nicht alle Auftragskarten gleichzeitig aufgedeckt. Sie werden nach und nach unmittelbar vor dem Einsetzen des Mitarbeiters aufgedeckt.",
];

// Sonderfähigkeiten nach der Anleitung 1.9, Seite 20 und 21
const ZAUBERER = [
  { id: "mechanikus", schule: "technisch", name: "Der Mechanikus", faehigkeit: "Technische Verbesserung", text: "Einmal pro Runde erhält einer seiner Handlanger einen zusätzlichen Aktionspunkt, aber nur, wenn dieser nicht am Theater eingesetzt wurde." },
  { id: "madame-electra", schule: "technisch", name: "Madame Electra", faehigkeit: "Aufladung", text: "Sie darf sich beim Aufbauen jedes Tricks entscheiden, zwei Trickplättchen des gleichen Tricks übereinander auf den gleichen Platz einer Regiekarte zu legen. Das zählt als ein Trick und die Belohnung für Trickroutinen wird auch nur einfach vergeben. Die Belohnung des Tricks bei der Vorführung erhöht sich allerdings um 1/2/3 zusätzliche Ruhmespunkte und Münzen, abhängig vom Mindestruhm des Tricks (1/16/36)." },
  { id: "priesterin-der-mystik", schule: "mental", name: "Priesterin der Mystik", faehigkeit: "Das Schicksal weben", text: "Für 1 in den Dunklen Gassen ausgegebenen Aktionspunkt darf sie den aktuellen Schicksalsmarker abwerfen und durch eine der offen liegenden Prophezeiungen ersetzen; für den frei gewordenen Platz in der Glaskugel wird eine neue Prophezeiung nachgezogen." },
  { id: "yoruba-seelenfaenger", schule: "mental", name: "Der Yoruba Seelenfänger", faehigkeit: "Herrschaft über die Seele", text: "Er darf einmal pro Runde, unmittelbar bevor ein anderer Zauberer einen Regieplan auswählt, einen Trickerion-Splitter ausgeben, um an Stelle des anderen Spielers zu bestimmen, welchen Regieplan dieser aufführen wird. Dieser Regieplan muss allerdings auch mindestens einen Trick des anderen Zauberers enthalten." },
  { id: "herr-der-ketten", schule: "entfesselung", name: "Herr der Ketten", faehigkeit: "Ausbrechen", text: "Bevor die Vorstellungen beginnen, darf er einmal „neu planen“. Er muss dafür keinen Mitarbeiter einsetzen und im Gegensatz zu normalen Umplanungen bekommt er sogar eine Belohnung für Trickroutinen, die durch diese Neuplanung entstehen." },
  { id: "der-rote-lotos", schule: "entfesselung", name: "Der Rote Lotos", faehigkeit: "Austricksen", text: "Sie kann sich entscheiden, in einer eigenen Vorstellung die Belohnung für einen dort aufgeführten Trick eines anderen Spielers zu kassieren statt die für einen eigenen Trick; der andere Zauberer erhält dann für seinen Trick einen Ruhmespunkt weniger als normal. Der „gestohlene“ Trick darf aber keinen höheren Mindestruhm haben als der eigene." },
  { id: "der-grosse-optico", schule: "optisch", name: "Der Große Optico", faehigkeit: "Tarnmantel", text: "Er darf einmal pro Runde eine reguläre Auftragskarte mit der gleichen Wirkung benutzen wie eine für den gleichen Ort aufgedeckt liegende spezielle Auftragskarte eines anderen Spielers." },
  { id: "der-gentleman", schule: "optisch", name: "Der Gentleman", faehigkeit: "Die Menge bezaubern", text: "Wenn sein Zauberer-Spielstein in der Stadt, auf dem Marktplatz oder in den Dunklen Gassen eingesetzt wird, erhält er sofort so viele Ruhmespunkte, wie er Trickkarten besitzt." },
];

// Schnellübersicht nach der Anleitung 1.9, Seite 28 (Erklärung der Symbole: Seite 19 und 20)
const PHASEN = ["Stadtwürfel werfen", "Spielreihenfolge ermitteln", "Die Trommel rühren", "Aufträge erteilen", "Mitarbeiter einsetzen", "Vorstellungen geben", "Ende der Runde"];
const RUNDENENDE = ["Mitarbeiter bezahlen (je nicht gezahlter Münze −2 Ruhm)", "Mitarbeiter kehren zurück", "Bestellte Requisiten treffen ein", "Regiepläne vorrücken", "Werbeplakate abhängen", "Rundenzähler weiterrücken"];
const RUNDENENDE_GASSEN = ["Prophezeiungen bewegen", "Spezielle Auftragskarten ablegen"];
const ENDWERTUNG = [
  { id: "grundspiel", name: "Grundspiel", punkte: [["Je Trickerion-Splitter", 1], ["Je 3 Münzen", 1], ["Je Handlanger", 2], ["Je Assistent", 3], ["Je Manager", 3], ["Je Ingenieur", 3]] },
  { id: "dunkle-gassen", name: "Die Dunklen Gassen", punkte: [["Je Trickerion-Splitter", 1], ["Je 3 Münzen", 1], ["Je spezielle Auftragskarte auf der Hand", 2], ["Je Trick mit Mindestruhm 36, wenn Bedingung und Requisiten erfüllt sind", "?"]] },
];
