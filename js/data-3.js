/* ============================================================
   Trucchi Terminale — comandi divertenti e demo della home
   Queste voci vengono aggiunte all'elenco COMMANDS di js/data.js.
   ============================================================ */

COMMANDS.push(
  /* ---------------- Cose divertenti ---------------- */
  {
    name: "cowsay",
    cat: "divertenti",
    short: "Una mucca fatta di caratteri ASCII ripete il testo che le dai.",
    syntax: "cowsay [opzioni] \"testo\"",
    tags: ["mucca", "ascii art", "divertimento", "scherzo", "disegno", "gioco"],
    example: {
      cmd: "cowsay \"Ciao 3DS!\"",
      out: [
        " ___________",
        "< Ciao 3DS! >",
        " -----------",
        R`        \   ^__^`,
        R`         \  (oo)\_______`,
        "            (__)\\       )\\/\\",
        "                ||----w |",
        "                ||     ||"
      ]
    },
    options: [
      ["-f tux", "Cambia personaggio: `-f tux` è il pinguino, `-f dragon` il drago."],
      ["-l", "Elenca tutti i personaggi disponibili."],
      ["-W 30", "Va a capo dopo 30 caratteri: utile per i testi lunghi."]
    ],
    errors: "Se leggi `command not found`, il programma non è installato: `sudo apt install cowsay` (Ubuntu/Debian) oppure `brew install cowsay` (macOS). Le virgolette servono se il testo ha spazi o caratteri come `!`: senza, la mucca dice solo la prima parola.",
    check: { short: "flWe", valueFlags: ["f", "W", "e"], long: ["list"], min: 0, max: 30 }
  },
  {
    name: "figlet",
    cat: "divertenti",
    short: "Scrive un testo in grandi lettere fatte di caratteri ASCII.",
    syntax: "figlet [opzioni] testo",
    tags: ["scritte", "ascii art", "banner", "titolo", "lettere grandi", "divertimento"],
    example: {
      cmd: "figlet 3DS",
      out: [
        " _____ ____  ____",
        R`|___ /|  _ \/ ___|`,
        "  |_ \\| | | \\___ \\",
        " ___) | |_| |___) |",
        "|____/|____/|____/"
      ]
    },
    options: [
      ["-f slant", "Cambia font: prova `slant`, `big`, `small`, `banner`."],
      ["-w 100", "Larghezza massima in caratteri."],
      ["-c", "Centra il testo."]
    ],
    errors: "Se leggi `command not found`: `sudo apt install figlet` o `brew install figlet`. Con un font sbagliato: `Unable to open font file` → elenca i font disponibili con `showfigfonts`. Per un testo lungo il disegno può andare a capo: allarga il terminale o usa un font più piccolo.",
    check: { short: "fwc", valueFlags: ["f", "w"], long: ["font", "width", "center"], min: 1, max: 30, need: "`figlet` vuole il testo da trasformare. Esempio: `figlet 3DS`." }
  },
  {
    name: "fortune",
    cat: "divertenti",
    short: "Stampa a caso una citazione, un proverbio o una battuta.",
    syntax: "fortune [opzioni]",
    tags: ["citazione", "frase", "caso", "battuta", "proverbio", "divertimento"],
    example: { cmd: "fortune", out: ["The best way to accelerate a Macintosh is at 9.8m/sec/sec."] },
    options: [
      ["-s", "Solo frasi corte."],
      ["-l", "Solo frasi lunghe."],
      ["-f file", "Sceglie un file di frasi preciso: `fortune -f medicina`."]
    ],
    errors: "La frase cambia a ogni esecuzione: è normale. Su Ubuntu `fortune` non c'è di serie: `sudo apt install fortune-mod`, poi `fortune -s`. Su macOS: `brew install fortune`. Quasi tutte le frasi sono in inglese.",
    check: { short: "slof", valueFlags: ["f"], long: ["short", "long"], min: 0, max: 0, many: "`fortune` non vuole argomenti. Esempio: `fortune` oppure `fortune -s`." }
  },
  {
    name: "sl",
    cat: "divertenti",
    short: "Un treno a vapore attraversa lo schermo. Serve a punire chi scrive sl invece di ls.",
    syntax: "sl [opzioni]",
    tags: ["treno", "scherzo", "locomotiva", "animazione", "ls sbagliato", "divertimento"],
    example: {
      cmd: "sl",
      out: [
        "      ====        ________                ___________",
        R`  _D _|  |_______/        \__I_I_____===__|_________|`,
        R`   |(_)---  |   H\________/ |   |        =|___ ___|    _________________`,
        R`   /     |  |   H  |  |     |   |         ||_| |_||   _|                \_____A`,
        "  |      |  |   H  |__--------------------| [___] |   =|                       |",
        R`  | ________|___H__/__|_____/[][]~\_______|       |   -|                       |`,
        "  |/ |   |-----------I_____I [][] []  D   |=======|____|_______________________|__",
        R`__/ =| o |=-~~\  /~~\  /~~\  /~~\ ____Y___________|__|___________________________`,
        R` |/-=|___|=    ||    ||    ||    |_____/~\___/          |_D__D__D_|   |_D__D__D_|`,
        R`  \_/      \O=====O=====O=====O_/      \_/               \_/   \_/     \_/   \_/`
      ],
      note: "Nel terminale vero il treno si muove da destra a sinistra e fuma. Qui vedi un fotogramma fermo."
    },
    options: [
      ["-a", "Treno dell'incidente: i vagoni si scontrano."],
      ["-l", "Treno piccolo, un po' più veloce."],
      ["-F", "Il treno vola via."],
      ["-c", "Locomotiva a vapore C51."]
    ],
    errors: "Se scrivendo `ls` esce un treno, non è un guasto: qualcuno (forse tu) ha scritto `sl`. Si installa con `sudo apt install sl` oppure `brew install sl`. Se il terminale è stretto il treno può andare a capo: allarga la finestra.",
    check: { short: "alFc", long: ["accident", "little", "fly"], min: 0, max: 0, many: "`sl` non vuole argomenti: si scrive da solo. Esempio: `sl -a`." }
  },
  {
    name: "yes",
    cat: "divertenti",
    short: "Ripete una parola all'infinito, finché non premi Ctrl+C.",
    syntax: "yes [testo]",
    tags: ["ripetere", "infinito", "ctrl+c", "scherzo", "riempire", "confermare"],
    example: {
      cmd: "yes \"3DS\"",
      out: ["3DS", "3DS", "3DS", "3DS", "3DS", "3DS", "3DS", "3DS", "^C"],
      note: "Con Ctrl+C il terminale mostra `^C` e il comando si ferma. Senza testo, `yes` ripete la lettera `y`."
    },
    options: [
      ["Ctrl+C", "Ferma il comando: è l'unico modo per uscire da yes."],
      ["yes > file.txt", "Attenzione: riempie il file fino a riempire il disco. Non lasciarlo acceso."],
      ["yes | ...", "Si usa nelle pipe per rispondere «sì» a ogni domanda di un programma."]
    ],
    errors: "`yes` da solo non finisce mai: senza Ctrl+C lo schermo scorre all'infinito. Se lo hai mandato in un file con `>` il file cresce fino a riempire il disco: fermalo subito con Ctrl+C e cancellalo con `rm`. Non è un virus: è il comando che fa esattamente questo.",
    check: { min: 0, max: 30, long: ["help", "version"] }
  },
  {
    name: "rev",
    cat: "divertenti",
    short: "Legge ogni riga al contrario, da destra a sinistra.",
    syntax: "rev [file]",
    tags: ["contrario", "al rovescio", "invertire", "stringa", "gioco", "specchio"],
    example: {
      cmd: "echo \"casa\" > parola.txt",
      out: ["$ rev parola.txt", "asac"],
      note: "Prima crea un file con una parola (con `>`), poi `rev` la legge al contrario."
    },
    options: [
      ["cat parola.txt | rev", "Funziona anche con una pipe: passi il testo di cat a rev."],
      ["--help", "Mostra l'aiuto del comando."]
    ],
    errors: "`rev` lavora riga per riga: non capovolge l'ordine delle righe, ma le lettere dentro ogni riga. Con un file senza righe nuove non stampa nulla e resta in attesa: premi Ctrl+C. Su macOS c'è di serie; su Linux fa parte di `util-linux`, quasi sempre già installato.",
    check: { min: 0, max: 10, long: ["help", "version"] }
  },
  {
    name: "cal",
    cat: "divertenti",
    short: "Mostra il calendario del mese, con la data di oggi evidenziata.",
    syntax: "cal [opzioni] [mese] [anno]",
    tags: ["calendario", "mese", "giorni", "data", "anno", "organizzare"],
    example: {
      cmd: "cal 12 2026",
      out: [
        "    Dicembre 2026",
        "lu ma me gi ve sa do",
        "    1  2  3  4  5  6",
        " 7  8  9 10 11 12 13",
        "14 15 16 17 18 19 20",
        "21 22 23 24 25 26 27",
        "28 29 30 31"
      ],
      note: "Oggi, 25 dicembre 2026, nel terminale vero è evidenziato in negativo. Qui i colori non si vedono."
    },
    options: [
      ["cal 2027", "Tutto l'anno: `cal 2027`."],
      ["cal 2 2027", "Un mese preciso: febbraio 2027."],
      ["-3", "Mostra il mese prima, quello corrente e quello dopo."],
      ["-y", "Tutto l'anno corrente."]
    ],
    errors: "Il nome del mese segue la lingua del sistema: se leggi `December` invece di `Dicembre`, il terminale è in inglese. `cal 13 2027` dà errore: i mesi vanno da 1 a 12. Su alcuni Linux `cal` non c'è: `sudo apt install ncal`.",
    check: { short: "y3m", long: ["year", "three"], min: 0, max: 3 }
  }
);

/* Comandi mostrati nel terminalino animato della home */
const HERO_DEMOS = ["pwd", "ls", "cowsay", "figlet"].map(function (nome) {
  var c = COMMANDS.find(function (x) { return x.name === nome; });
  return { cmd: c.example.cmd, out: c.example.out };
});
