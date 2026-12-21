// Story-Modus: drei Kapitel mit je acht Leveln.
// Wellen: Liste von Gegnertypen; die Stufe ergibt sich aus dem Level.

export const CHAPTERS = [
  { id: 1, name: 'Die Wollwiesen', bg: 'meadow', color: '#7cc85a' },
  { id: 2, name: 'Der Finsterwald', bg: 'forest', color: '#7a5bd6' },
  { id: 3, name: 'Die Schafsburg', bg: 'fortress', color: '#e0583a' },
];

const W = s => s.split('|').map(w => w.split(','));

const RAW = [
  // Kapitel 1
  { name: 'Wollfussel-Spur', pos: [17, 63], waves: W('wolle,wolle'), tut: 'attack',
    before: [['borin', 'Der Funkenkern ist weg. Ohne ihn geht in Schrottstadt bald das Licht aus.'], ['flint', 'Und die Spur führt genau hierher. Lauter Wollfussel!'], ['enemy', 'Mäh! Hier kommt keiner durch!'], ['flint', 'Wetten doch?']] },
  { name: 'Zaungäste', pos: [24, 72], waves: W('wolle,wolle|wolle,schleuder'), tut: 'support',
    before: [['borin', 'Flint, warte. Tipp mich an und dann dich: Ich gebe dir einen Schild.'], ['flint', 'Brauch ich nicht. ...Okay, vielleicht ein kleines bisschen.']] },
  { name: 'Der Käfig', pos: [32, 62], waves: W('schleuder,wolle,schleuder'),
    before: [['flint', 'Da! Ein Käfig! Und da drin sitzt ... Lyra?!'], ['enemy', 'Die Blechdame gehört uns! Mäh!'], ['borin', 'Nicht mehr lange.']],
    after: [['lyra', 'Danke, ihr zwei! Ich habe gehört, wohin sie den Funkenkern bringen: zur Schafsburg.'], ['lyra', 'Ich komme mit. Irgendwer muss euch ja reparieren.']], unlock: 'lyra' },
  { name: 'Mühlenweg', pos: [36, 50], waves: W('wolle,bock|schleuder,schleuder,wolle'),
    before: [['flint', 'Lyra, flickst du mich auch, wenn ich mal übertreibe?'], ['lyra', 'Wann übertreibst du denn nicht?']] },
  { name: 'Turbo!', pos: [30, 38], waves: W('bock,wolle,schleuder|wolle,wolle,wolle'), tut: 'turbo',
    before: [['lyra', 'Wenn wir kämpfen, lädt sich unser Turbo-Kern auf.'], ['lyra', 'Ist er voll, tippt ihr ihn an und dann einen von uns: Spezialangriff!']] },
  { name: 'Windmühlen-Hügel', pos: [39, 30], waves: W('schleuder,bock,schleuder|bock,wolle') },
  { name: 'Die Herde', pos: [47, 37], waves: W('wolle,wolle,wolle|bock,schleuder,bock'),
    before: [['borin', 'Das sind viele.'], ['flint', 'Das sind viele SCHAFE. Das ist was anderes.']] },
  { name: 'Bock der Große', pos: [50, 51], boss: true, waves: W('wolle,schleuder|boss_bock,wolle'),
    before: [['enemy', 'ICH BIN BOCK DER GROSSE! Niemand betritt meine Wiese!'], ['flint', 'Deine Wiese? Auf dem Schild steht "Gemeindeland Schrottstadt".'], ['enemy', '... MÄÄÄÄH!']],
    after: [['kipp', 'Hey! Hey! Ich hab alles gesehen! Ich bin Kipp. Darf ich mit? Ich hab Bomben!'], ['borin', '...'], ['borin', 'Willkommen, Kipp.']], unlock: 'kipp' },
  // Kapitel 2
  { name: 'Waldrand', pos: [56, 63], waves: W('zauber,wolle,wolle'),
    before: [['lyra', 'Der Finsterwald. So dunkel, dass sogar meine Sensoren Angst haben.'], ['kipp', 'Leuchtpilze! Darf ich einen mitnehmen? Nur einen?']] },
  { name: 'Knallfrösche', pos: [60, 52], waves: W('bombe,wolle,bombe|zauber,schleuder'),
    before: [['kipp', 'Die Lämmer da tragen Bomben! Endlich jemand, der mich versteht.'], ['borin', 'Erledigt sie, bevor sie bei uns ankommen.']] },
  { name: 'Schatten im Nebel', pos: [57, 41], waves: W('ninja,wolle|zauber,bombe,wolle') },
  { name: 'Ein Schuss aus dem Nichts', pos: [64, 34], waves: W('ninja,ninja|schleuder,zauber,bock'),
    before: [['flint', 'Wer hat da geschossen? Das war nicht ich!'], ['vex', 'Ihr seid laut. Sehr laut. Aber ihr kämpft gegen die Schafe.'], ['vex', 'Also helfe ich euch. Ausnahmsweise.']],
    after: [['vex', 'Nicht schlecht für einen Haufen Schrott. Ich bleibe. Irgendwer muss ja zielen können.']], unlock: 'vex' },
  { name: 'Pilzkreis', pos: [70, 45], waves: W('bombe,bombe,zauber|ninja,bock,ninja') },
  { name: 'Morwollas Garten', pos: [67, 58], waves: W('zauber,bock,zauber|bombe,ninja,bombe') },
  { name: 'Die Hexenhütte', pos: [74, 67], waves: W('ninja,bock,schleuder|zauber,ninja,zauber'),
    before: [['vex', 'Da vorne wohnt Morwolla. Sie strickt aus allem, was sie fängt, Pullover.'], ['kipp', 'Auch aus Robotern?'], ['vex', 'Vor allem aus Robotern.']] },
  { name: 'Hexe Morwolla', pos: [79, 57], boss: true, waves: W('ninja,zauber|boss_hexe,bombe'),
    before: [['enemy', 'Hihihi! Blecheimer in meinem Wald? Aus euch stricke ich Socken!'], ['kipp', 'Kann man Roboter überhaupt stricken?'], ['lyra', 'Ich will es nicht herausfinden.']],
    after: [['lyra', 'Morwolla ist weg. Der Weg zur Schafsburg ist frei.'], ['borin', 'Dann holen wir uns jetzt den Kern.']] },
  // Kapitel 3
  { name: 'Am Fuß der Klippe', pos: [86, 66], waves: W('eis,bock,eis'),
    before: [['borin', 'Die Schafsburg. Irgendwo da oben ist der Funkenkern.'], ['flint', 'Und ganz viele Schafe, die ich umhauen darf.']] },
  { name: 'Frostwache', pos: [92, 58], waves: W('eis,ninja,zauber|bock,bock') },
  { name: 'Die Zugbrücke', pos: [86, 50], waves: W('bombe,eis,bombe|ninja,zauber,eis') },
  { name: 'Wollkaserne', pos: [76, 44], waves: W('bock,eis,bock|ninja,ninja,zauber'),
    before: [['kipp', 'Hier lagern sie ihre ganze Wolle. Es riecht nach nassem Hund.'], ['vex', 'Nach nassem Schaf, Kipp.']] },
  { name: 'Der Thronsaal-Gang', pos: [83, 40], waves: W('eis,zauber,eis|bombe,bock,bombe|ninja,eis') },
  { name: 'Wachturm', pos: [91, 36], waves: W('bock,bock,zauber|eis,ninja,eis') },
  { name: 'Letzte Verteidigung', pos: [86, 27], waves: W('ninja,eis,ninja|bock,zauber,bock|bombe,eis,bombe'),
    before: [['lyra', 'Ich spüre den Funkenkern. Er ist ganz nah.'], ['flint', 'Dann los, bevor mir die Schafe ausgehen!']] },
  { name: 'Baron Bockwolle', pos: [80, 18], boss: true, waves: W('eis,bock|boss_baron,zauber'),
    before: [['enemy', 'Ihr wollt den Funkenkern? Er treibt meinen Mecha-Anzug an!'], ['enemy', 'Mit seiner Kraft werde ich die ganze Welt ... EINWOLLEN!'], ['flint', 'Einwollen ist kein Wort.'], ['enemy', 'AB HEUTE SCHON! MÄÄÄÄH!']],
    after: [['borin', 'Der Funkenkern. Wir bringen ihn nach Hause.'], ['lyra', 'Schrottstadt wird wieder leuchten.'], ['flint', 'Und dann? Arena? Ich hab gehört, da kämpfen Roboter gegen Roboter!'], ['vex', 'Endlich ein würdiger Gegner.']] },
];

export const LEVELS = RAW.map((l, i) => {
  const chapter = i < 8 ? 1 : i < 16 ? 2 : 3;
  const lvl = 1 + Math.round(i * 0.55) + (l.boss ? 1 : 0);
  return {
    ...l,
    index: i,
    id: `${chapter}-${(i % 8) + 1}`,
    chapter,
    bg: CHAPTERS[chapter - 1].bg,
    enemyLevel: lvl,
    // Die ersten Level sind sanft, danach zieht die Schwierigkeit an.
    mul: { hp: 1 + Math.min(i, 12) * 0.025, atk: 1.05 + i * 0.05 },
    coins: 40 + i * 14 + (l.boss ? 120 : 0),
    xp: 40 + i * 12 + (l.boss ? 80 : 0),
    gems: l.boss ? 30 : 5,
  };
});

export const STARTER_HEROES = ['borin', 'flint'];
