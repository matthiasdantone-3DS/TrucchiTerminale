/* ============================================================
   Trucchi Terminale — comandi: spostarsi, guardare, modificare
   Queste voci vengono aggiunte all'elenco COMMANDS di js/data.js.
   ============================================================ */

COMMANDS.push(
  /* ---------------- Spostarsi tra cartelle ---------------- */
  {
    name: "pwd",
    cat: "orientarsi",
    short: "Mostra il percorso completo della cartella in cui ti trovi.",
    syntax: "pwd",
    tags: ["dove sono", "cartella", "percorso", "directory", "posizione"],
    example: { cmd: "pwd", out: ["/home/matthias/progetti"] },
    options: [
      ["-P", "Mostra il percorso fisico, senza i link simbolici."],
      ["-L", "Mostra il percorso logico, con i link simbolici (default)."]
    ],
    errors: "Non confonderlo con `cd`: `pwd` non cambia cartella, la mostra soltanto. Se il prompt mostra `~`, `pwd` stampa il percorso completo: `~` vuol dire `/home/matthias`.",
    check: { short: "PL", min: 0, max: 0, many: "`pwd` non vuole argomenti: si scrive da solo." }
  },
  {
    name: "ls",
    cat: "orientarsi",
    short: "Elenca i file e le cartelle della cartella corrente (o di quella che indichi).",
    syntax: "ls [opzioni] [percorso]",
    tags: ["elencare", "vedere file", "cartelle", "contenuto", "list", "cosa c'è"],
    example: {
      cmd: "ls -la",
      out: [
        "totale 20",
        "drwxr-xr-x  4 matthias matthias 4096 12 dic 10:15 .",
        "drwxr-xr-x 18 matthias matthias 4096 10 dic 09:02 ..",
        "-rw-r--r--  1 matthias matthias  220 12 dic 09:40 appunti.txt",
        "drwxr-xr-x  2 matthias matthias 4096 11 dic 18:30 compiti",
        "-rwxr-xr-x  1 matthias matthias   85 12 dic 10:15 saluta.sh"
      ]
    },
    options: [
      ["-l", "Formato lungo: permessi, proprietario, peso, data."],
      ["-a", "Mostra anche i file nascosti (quelli che iniziano con il punto)."],
      ["-h", "Pesi leggibili (4,0K, 12M) invece dei byte. Si usa con -l: `ls -lh`."],
      ["-R", "Entra anche in tutte le sottocartelle."],
      ["-t", "Ordina dal file modificato più di recente."]
    ],
    errors: "Se leggi `ls: impossibile accedere a 'documenti': File o directory non esistente`, il nome è sbagliato o non sei nella cartella giusta: lancia `ls` e copia il nome esatto. I file che iniziano con il punto (`.bashrc`) si vedono solo con `-a`.",
    check: { short: "lahRtrS1", long: ["all", "human-readable", "recursive", "reverse", "long"], min: 0, max: 10 }
  },
  {
    name: "cd",
    cat: "orientarsi",
    short: "Cambia cartella: entra in una cartella o torna indietro.",
    syntax: "cd [percorso]",
    tags: ["entrare", "cartella", "spostarsi", "tornare indietro", "change directory"],
    example: { cmd: "cd compiti", out: ["$ pwd", "/home/matthias/progetti/compiti"], note: "`cd` non stampa niente se la cartella esiste. Il prompt cambia da `~` a `~/progetti/compiti`." },
    options: [
      ["cd ..", "Sale alla cartella superiore (due punti = cartella genitore)."],
      ["cd ~", "Torna alla tua cartella personale (home)."],
      ["cd -", "Torna alla cartella precedente, come un «indietro»."],
      ["cd /", "Va alla cartella principale del sistema, la radice."]
    ],
    errors: "Con un nome sbagliato: `cd: documenti: File o directory non esistente`. Manca spesso lo spazio: `cd..` non funziona, si scrive `cd ..`. `cd` senza niente ti riporta alla home.",
    check: { min: 0, max: 1, many: "`cd` accetta una sola cartella. Per tornare indietro: `cd ..`." }
  },
  {
    name: "mkdir",
    cat: "orientarsi",
    short: "Crea una nuova cartella.",
    syntax: "mkdir [opzioni] nome...",
    tags: ["creare cartella", "nuova directory", "organizzare", "cartella"],
    example: { cmd: "mkdir progetti", out: ["$ ls", "appunti.txt  compiti  progetti  saluta.sh"], note: "Se va bene, `mkdir` non stampa niente: la cartella c'è." },
    options: [
      ["-p", "Crea anche le cartelle intermedie che mancano: `mkdir -p scuola/3ds/laboratorio`."],
      ["-v", "Stampa il nome di ogni cartella creata."],
      ["-m", "Imposta subito i permessi: `mkdir -m 700 privata`."]
    ],
    errors: "Se la cartella esiste già: `mkdir: impossibile creare la directory \"progetti\": File già esistente` (su macOS: `File exists`). Se non hai i permessi: `Permesso negato`. Con `-p` non dà errore se la cartella c'è già.",
    check: { short: "pvm", valueFlags: ["m"], min: 1, max: 10, need: "Per `mkdir` serve almeno il nome della cartella. Esempio: `mkdir progetti`." }
  },
  {
    name: "tree",
    cat: "orientarsi",
    short: "Mostra l'albero delle cartelle e dei file, con i rami.",
    syntax: "tree [opzioni] [cartella]",
    tags: ["albero", "struttura", "sottocartelle", "mappa", "gerarchia", "vedere cartelle"],
    example: {
      cmd: "tree progetti",
      out: [
        "progetti",
        "├── compiti",
        "│   ├── matematica.txt",
        "│   └── storia.txt",
        "└── saluta.sh",
        "",
        "2 directories, 3 files"
      ]
    },
    options: [
      ["-L 2", "Scende solo di 2 livelli: `tree -L 2 progetti`."],
      ["-a", "Mostra anche i file nascosti."],
      ["-d", "Solo cartelle, senza file."]
    ],
    errors: "Su molti Linux `tree` non è installato: `sudo apt install tree` (Ubuntu/Debian) oppure `brew install tree` (macOS). Se non puoi installarlo, `find` fa un lavoro simile. Con una cartella che non esiste: `tree: progetti: No such file or directory`.",
    check: { short: "adL", valueFlags: ["L"], min: 0, max: 5 }
  },
  {
    name: "man",
    cat: "orientarsi",
    short: "Apre il manuale di un comando: spiegazioni e tutte le opzioni.",
    syntax: "man comando",
    tags: ["manuale", "aiuto", "help", "documentazione", "spiegazione"],
    example: {
      cmd: "man ls",
      out: [
        "LS(1)                       User Commands                      LS(1)",
        "",
        "NAME",
        "       ls - list directory contents",
        "",
        "SYNOPSIS",
        "       ls [OPTION]... [FILE]..."
      ],
      note: "Dentro il manuale si scorre con le frecce (o Spazio) e si esce con `q`. Per cercare: `/parola`."
    },
    options: [
      ["-k parola", "Cerca nel manuale: `man -k compress` trova i comandi che parlano di compressione."],
      ["5", "Sceglie una sezione: `man 5 passwd` parla del file, `man 1 passwd` del comando."],
      ["q", "Non è un'opzione: è il tasto per uscire dal manuale."]
    ],
    errors: "Se compare `No manual entry for ls`, il comando non esiste o non ha un manuale installato. Dentro `man` il terminale sembra bloccato: premi `q` per uscire. Per una versione breve prova `ls --help`.",
    check: { short: "kf", valueFlags: ["k"], long: ["help", "version"], min: 1, minUnless: "k", max: 3, need: "`man` vuole il nome di un comando. Esempio: `man ls`." }
  },

  /* ---------------- Guardare i file ---------------- */
  {
    name: "cat",
    cat: "file",
    short: "Mostra il contenuto di un file, tutto di fila.",
    syntax: "cat [opzioni] file...",
    tags: ["leggere file", "contenuto", "stampare", "mostrare", "concatenare", "vedere dentro"],
    example: { cmd: "cat appunti.txt", out: ["Informatica - 3DS", "1. Ripassare i permessi", "2. Esercizi su grep"] },
    options: [
      ["-n", "Numera le righe."],
      ["-b", "Numera solo le righe che non sono vuote."],
      ["-s", "Unisce le righe vuote ripetute in una sola."]
    ],
    errors: "Con un file lungo il testo scorre troppo veloce: usa `less`. Se il file non esiste: `cat: diario.txt: File o directory non esistente`. `cat` non modifica il file, lo legge soltanto: per scrivere si usa `echo` o un editor.",
    check: { short: "nbsEAT", min: 1, max: 10, need: "`cat` vuole il nome di un file da leggere. Esempio: `cat appunti.txt`." }
  },
  {
    name: "less",
    cat: "file",
    short: "Guarda un file lungo una schermata alla volta, con la ricerca.",
    syntax: "less [opzioni] file",
    tags: ["leggere", "file lungo", "scorrere", "cercare dentro", "log", "pagina", "registro"],
    example: {
      cmd: "less registro.txt",
      out: [
        "25 dic 09:12 avvio del servizio web",
        "25 dic 09:14 controllo del database",
        "25 dic 09:15 utente matthias collegato",
        "25 dic 09:16 tutto pronto",
        "registro.txt (1%)",
        ":"
      ],
      note: "Il «:» in fondo è il prompt di less: si scrive `/pronto` per cercare, `q` per uscire."
    },
    options: [
      ["/parola", "Cerca la parola nel file; `n` passa al risultato successivo."],
      ["Spazio", "Scende di una schermata. `b` torna indietro."],
      ["q", "Esce e torna al terminale."],
      ["-N", "Mostra i numeri di riga."]
    ],
    errors: "Se il terminale non risponde, sei dentro `less`: premi `q`. La ricerca distingue maiuscole e minuscole: `/Errore` non trova `errore`. Con `less` non puoi modificare il file, solo leggere.",
    check: { short: "N", min: 1, max: 10, need: "`less` vuole il nome del file da leggere. Esempio: `less registro.txt`." }
  },
  {
    name: "head",
    cat: "file",
    short: "Mostra le prime righe di un file (10 se non dici altro).",
    syntax: "head [opzioni] file",
    tags: ["inizio file", "prime righe", "anteprima", "troncare", "guardare"],
    example: { cmd: "head -n 3 elenco.txt", out: ["mela", "banana", "ciliegia"] },
    options: [
      ["-n 3", "Mostra le prime 3 righe: `head -n 3 elenco.txt`."],
      ["-c 20", "Mostra i primi 20 byte."],
      ["-q", "Con più file, non stampa il nome del file prima delle righe."]
    ],
    errors: "La forma portabile è `head -n 3 file` (con spazio). `head -3 file` funziona su Linux e macOS, ma non su tutti i sistemi. Se il file non esiste: `File o directory non esistente`. Con un file di 2 righe non dà errore: stampa quelle 2.",
    check: { short: "ncqv", valueFlags: ["n", "c"], min: 1, max: 10, need: "`head` vuole il nome di un file. Esempio: `head -n 3 elenco.txt`." }
  },
  {
    name: "tail",
    cat: "file",
    short: "Mostra le ultime righe di un file, utilissimo per i log.",
    syntax: "tail [opzioni] file",
    tags: ["fine file", "ultime righe", "log", "registro", "seguire", "errori"],
    example: { cmd: "tail -n 3 registro.txt", out: ["25 dic 09:14 controllo del database", "25 dic 09:15 utente matthias collegato", "25 dic 09:16 tutto pronto"] },
    options: [
      ["-n 20", "Mostra le ultime 20 righe: `tail -n 20 registro.txt`."],
      ["-f", "Segue il file: mostra le righe nuove appena arrivano. Si ferma con Ctrl+C."],
      ["-c 100", "Mostra gli ultimi 100 byte."]
    ],
    errors: "Con `-f` il comando resta acceso finché non premi Ctrl+C: è normale. Con più file, `tail -f` mostra il nome del file accanto a ogni riga. Controlla il nome: `File o directory non esistente` se sbagli.",
    check: { short: "ncf", valueFlags: ["n", "c"], min: 1, max: 10, need: "`tail` vuole il nome di un file. Esempio: `tail -n 3 registro.txt`." }
  },
  {
    name: "grep",
    cat: "file",
    short: "Cerca una parola o una frase dentro uno o più file e stampa le righe che la contengono.",
    syntax: "grep [opzioni] \"testo\" file...",
    tags: ["cercare", "trovare", "parola", "filtrare", "righe", "testo", "dentro i file"],
    example: { cmd: "grep -n \"permessi\" appunti.txt", out: ["3:1. Ripassare i permessi"] },
    options: [
      ["-i", "Ignora maiuscole e minuscole."],
      ["-n", "Mette il numero di riga davanti a ogni risultato."],
      ["-r", "Cerca in tutte le sottocartelle: `grep -rn \"errore\" .`."],
      ["-v", "Mostra le righe che NON contengono il testo."],
      ["-c", "Conta le righe trovate, senza stamparle."]
    ],
    errors: "Se non trova niente, `grep` non stampa nulla: non è un guasto. Se il testo contiene spazi va tra virgolette: `grep \"permessi del file\" appunti.txt`. Senza virgolette `*` e `?` vengono interpretati dalla shell.",
    check: { short: "inrvcElw", long: ["color", "include", "exclude", "line-number", "ignore-case"], valueFlags: ["e", "include", "exclude"], min: 1, max: 10, need: "Scrivi il testo da cercare e il file. Esempio: `grep \"permessi\" appunti.txt`." }
  },
  {
    name: "wc",
    cat: "file",
    short: "Conta righe, parole e caratteri di un file.",
    syntax: "wc [opzioni] file",
    tags: ["contare", "righe", "parole", "caratteri", "lunghezza", "statistiche"],
    example: { cmd: "wc appunti.txt", out: ["  3  10  61 appunti.txt"] },
    options: [
      ["-l", "Solo il numero di righe."],
      ["-w", "Solo il numero di parole."],
      ["-c", "Solo il numero di byte (caratteri)."]
    ],
    errors: "Senza opzioni stampa tre numeri: righe, parole, caratteri, in quest'ordine. Un file senza a capo finale conta una riga in meno di quelle che vedi. Se il file non esiste: `wc: file: File o directory non esistente`.",
    check: { short: "lwcm", min: 1, max: 10, need: "`wc` vuole il nome di un file. Esempio: `wc appunti.txt`." }
  },
  {
    name: "file",
    cat: "file",
    short: "Dice che tipo di file è, guardando il contenuto e non il nome.",
    syntax: "file [opzioni] file...",
    tags: ["tipo", "estensione", "immagine", "riconoscere", "formato", "binario", "che file è"],
    example: {
      cmd: "file appunti.txt foto.png",
      out: [
        "appunti.txt: ASCII text",
        "foto.png: PNG image data, 800 x 600, 8-bit/color RGB, non-interlaced"
      ]
    },
    options: [
      ["-i", "Mostra il tipo MIME: `text/plain`, `image/png`."],
      ["-b", "Solo il tipo, senza il nome del file."],
      ["-L", "Segue i link simbolici e guarda il file a cui puntano."]
    ],
    errors: "L'estensione può ingannare: un file chiamato `foto.txt` può essere in realtà un'immagine. Se dice `data` o `empty`, il contenuto è binario o il file è vuoto. `file` non apre né modifica niente.",
    check: { short: "ibL", long: ["mime", "brief"], min: 1, max: 10, need: "`file` vuole almeno un nome di file. Esempio: `file appunti.txt`." }
  },

  /* ---------------- Creare e modificare file ---------------- */
  {
    name: "touch",
    cat: "modificare",
    short: "Crea un file vuoto, oppure aggiorna la data di modifica se esiste già.",
    syntax: "touch file...",
    tags: ["creare file", "nuovo file", "vuoto", "data", "modifica"],
    example: {
      cmd: "touch diario.txt",
      out: ["$ ls -l diario.txt", "-rw-r--r--  1 matthias matthias 0 25 dic 09:20 diario.txt"],
      note: "Nessun output: se va bene `touch` non stampa niente. Il file c'è, vuoto (peso 0)."
    },
    options: [
      ["-c", "Non crea il file se non esiste: aggiorna solo la data se c'è."],
      ["-a", "Cambia solo la data di ultimo accesso."],
      ["-m", "Cambia solo la data di ultima modifica."]
    ],
    errors: "Se il file esiste già, `touch` non lo svuota: cambia solo la data. In una cartella non tua: `touch: impossibile creare 'x': Permesso negato`. Per scrivere subito dentro un file nuovo si può usare anche `echo \"ciao\" > file.txt`.",
    check: { short: "amtc", valueFlags: ["t"], min: 1, max: 10, need: "`touch` vuole il nome del file da creare. Esempio: `touch diario.txt`." }
  },
  {
    name: "cp",
    cat: "modificare",
    short: "Copia file o cartelle: l'originale resta al suo posto.",
    syntax: "cp [opzioni] sorgente destinazione",
    tags: ["copiare", "duplicare", "backup", "copia", "salvare"],
    example: { cmd: "cp appunti.txt appunti-backup.txt", out: ["$ ls", "appunti-backup.txt  appunti.txt  compiti"], note: "Nessun output: se va bene `cp` non stampa niente." },
    options: [
      ["-r", "Copia anche le cartelle, con tutto il contenuto."],
      ["-i", "Chiede conferma prima di sovrascrivere un file che esiste."],
      ["-v", "Stampa ogni file copiato: utile per capire cosa sta succedendo."],
      ["-p", "Conserva data e permessi dell'originale."]
    ],
    errors: "Senza `-r` una cartella non si copia: `cp: -r not specified; omitting directory 'compiti'`. L'ordine è `cp sorgente destinazione`: se li inverti rischi di sovrascrivere il file buono. Se la destinazione è una cartella, il file viene copiato dentro.",
    check: { short: "rivpn", min: 2, max: 10, need: "Servono due nomi: sorgente e destinazione. Esempio: `cp appunti.txt copia.txt`." }
  },
  {
    name: "mv",
    cat: "modificare",
    short: "Sposta un file o una cartella, oppure la rinomina.",
    syntax: "mv [opzioni] sorgente destinazione",
    tags: ["spostare", "rinominare", "cambiare nome", "spostare file", "move"],
    example: { cmd: "mv diario.txt diario-2026.txt", out: ["$ ls", "appunti.txt  compiti  diario-2026.txt"], note: "Nessun output: il file ora ha il nome nuovo." },
    options: [
      ["-i", "Chiede conferma prima di sovrascrivere."],
      ["-v", "Stampa cosa sposta."],
      ["-n", "Non sovrascrive mai un file che esiste già."]
    ],
    errors: "`mv` non chiede conferma: se la destinazione esiste, la sovrascrive senza avvisare. Spostando un file nella stessa cartella lo stai rinominando. `mv` non copia: nel posto vecchio il file non c'è più.",
    check: { short: "ivnu", min: 2, max: 10, need: "Servono due nomi: cosa spostare e dove. Esempio: `mv diario.txt diario-2026.txt`." }
  },
  {
    name: "rm",
    cat: "modificare",
    short: "Cancella file e cartelle. Non c'è il cestino: quello che cancelli sparisce.",
    syntax: "rm [opzioni] file...",
    tags: ["cancellare", "eliminare", "rimuovere", "pulire", "delete"],
    example: { cmd: "rm diario.txt", out: ["$ ls", "appunti.txt  compiti  saluta.sh"], note: "Nessun output: il file non c'è più. Non passa dal cestino." },
    options: [
      ["-i", "Chiede conferma per ogni file."],
      ["-r", "Cancella anche le cartelle e tutto quello che contengono."],
      ["-f", "Forza: niente domande e niente errori se il file non esiste."],
      ["-v", "Stampa ogni file cancellato."]
    ],
    errors: "`rm` non sposta nel cestino: il file sparisce davvero. `rm -rf /` o `rm -rf *` possono distruggere il sistema o tutti i tuoi file: non usarli mai. Senza `-r` sulle cartelle: `rm: cannot remove 'compiti': Is a directory`.",
    check: { short: "irfv", min: 1, max: 20, need: "`rm` vuole il nome di almeno un file da cancellare. Esempio: `rm diario.txt`." }
  },
  {
    name: "echo",
    cat: "modificare",
    short: "Stampa un testo sullo schermo, oppure lo scrive dentro un file con > o >>.",
    syntax: "echo [opzioni] testo",
    tags: ["scrivere", "stampare", "testo", "creare file", "aggiungere riga", "redirect"],
    example: {
      cmd: "echo \"Nuova riga\" >> appunti.txt",
      out: ["$ tail -n 1 appunti.txt", "Nuova riga"],
      note: "`>>` aggiunge in fondo al file. Con `>` invece il file viene riscritto da zero."
    },
    options: [
      [">", "Scrive il testo in un file, cancellando quello che c'era: `echo \"ciao\" > saluto.txt`."],
      [">>", "Aggiunge il testo in fondo al file: `echo \"altra riga\" >> saluto.txt`."],
      ["-n", "Non va a capo alla fine."],
      ["-e", "Interpreta le sequenze come \\n (a capo) e \\t (tab)."]
    ],
    errors: "`>` cancella il contenuto vecchio del file: se scrivi `echo ciao > diario.txt` per errore, il diario è perso. Le virgolette servono per gli spazi e per i caratteri speciali: `echo \"Ciao 3DS!\"`; senza virgolette la shell può interpretare `*`, `$` e `!`.",
    check: { min: 0, max: 50, short: "neE" }
  },
  {
    name: "find",
    cat: "modificare",
    short: "Cerca file e cartelle per nome, tipo, dimensione o data, anche nelle sottocartelle.",
    syntax: "find [cartella] [opzioni]",
    tags: ["cercare file", "trovare", "nome", "sottocartelle", "ricerca", "estensioni"],
    example: { cmd: "find progetti -name \"*.txt\"", out: ["progetti/compiti/matematica.txt", "progetti/compiti/storia.txt"] },
    options: [
      ["-name \"*.txt\"", "Cerca per nome. Le virgolette sono obbligatorie quando c'è `*`."],
      ["-type f", "Solo file. `-type d` solo cartelle."],
      ["-size +10M", "File più grandi di 10 megabyte."],
      ["-maxdepth 2", "Non scende oltre 2 livelli di sottocartelle."]
    ],
    errors: "Senza virgolette la shell prova ad allargare `*.txt` prima ancora di eseguire `find`: scrivi sempre `find . -name \"*.txt\"`. Partire da `/` cerca in tutto il disco e può essere lentissimo: parti da `.` o da una cartella precisa.",
    check: { long: ["name", "iname", "type", "size", "mtime", "maxdepth", "empty", "perm", "not", "mindepth"], valueFlags: ["name", "iname", "type", "size", "mtime", "maxdepth", "perm", "mindepth"], min: 1, max: 12, need: "`find` vuole almeno la cartella da cui partire. Esempio: `find . -name \"*.txt\"`." }
  }
);
