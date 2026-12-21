# Clanker

Rundenbasiertes 3D-Kampfspiel im Browser: Fünf Roboter kämpfen von links nach rechts
gegen die Schaf-Armee des Finsterwalds.

Spielen: https://dalem07bro-jpg.github.io/clanker/

## Was drin ist

- **Story-Modus**: 24 Level in 3 Kapiteln (Wollwiesen, Finsterwald, Schafsburg) mit
  Weltkarte, Sternen, Dialogen und drei Bossen. Neue Roboter schließen sich unterwegs an.
- **Schafsturm**: endlose Wellen, nach jeder Welle eine von drei Verstärkungen wählen,
  alle fünf Wellen ein Boss und eine neue Umgebung.
- **PvP-Arena**: Ligen von Schrott bis Legende, Trophäen, Siegesserien und Liga-Belohnungen.
  Dazu ein lokales Duell für zwei Spieler an einem Gerät.
- **Timing**: Tippen, wenn sich der Ring schließt, gibt mehr Schaden oder blockt. Perfekte
  Treffer bauen eine Kombo auf. In den Optionen abschaltbar.
- **Kampfsystem**: Reihenfolge frei wählbar. Roboter antippen und dann ein Ziel (oder ziehen). Gegner = Angriff,
  Verbündeter = Unterstützung. Der Turbo-Kern lädt sich auf und löst Spezialangriffe aus.
- **Fortschritt**: Erfahrung und Stufen, Training, Ausrüstung in vier Seltenheiten,
  Aufwerten, Schatzkisten, täglicher Bonus, drei tägliche Missionen.
- **Technik**: Three.js, alle Figuren prozedural modelliert und animiert, Partikel,
  Bloom, synthetische Sounds und Musik (WebAudio). Hintergründe per KI generiert.

## Entwicklung

```bash
npm install
npm run dev     # Entwicklungsserver
npm run build   # baut index.html + assets/ + img/ ins Repo-Wurzelverzeichnis
```

Der Quellcode liegt in `game/`. Die gebauten Dateien im Wurzelverzeichnis sind das, was
GitHub Pages ausliefert.

Gestaltung: Blech, Lack und Papier statt Verläufen und Leuchten. Keine Emojis, alle Symbole
kommen aus `game/src/ui/icons.js`.
