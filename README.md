# Trickerion Zauberfinder

Deutsche Hilfs-App für das Brettspiel Trickerion. Requisiten der eigenen Werkstatt antippen, dann zeigt die Tabelle, welche der 48 Tricks am wenigsten Münzen kosten und was sie einbringen.

Zum Starten `index.html` im Browser öffnen. Alle Dateien müssen im selben Ordner liegen.

- `index.html`, `style.css`, `app.js`: Oberfläche und Berechnung
- `daten.js`: alle Zauber mit Werten und Endgame-Effekten, dazu die Prophezeiungen die Fähigkeiten der Zauberer, die Phasen der Spielrunde und die Endwertung
- `bilder/`: Zauberkarten, Requisiten, Prophezeiungen und Symbole
- `schrift/`: Schriftart Jost (Lizenz liegt bei)

Nach jeder Änderung an `style.css`, `daten.js` oder `app.js` in `index.html` die Zahl hinter `?v=` erhöhen. Sonst zeigen Browser noch bis zu zehn Minuten die alte Fassung.

Namen und Werte entsprechen dem Handbuch des Zauberers v4.2. Gegenüber der Original-App wurden dabei acht Zauber korrigiert.

Nach der [Trickerion-App](https://trickerionapp.vercel.app/) von Samuel Huerga, überarbeitet und übersetzt. Lizenz: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de). Die Abbildungen stammen aus der Anleitung und dem Handbuch des Zauberers, die Rechte daran liegen bei Mindclash Games und Corax Games.
