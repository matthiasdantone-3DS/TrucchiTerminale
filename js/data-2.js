/* ============================================================
   Trucchi Terminale — comandi: permessi, reti, sistema
   Queste voci vengono aggiunte all'elenco COMMANDS di js/data.js.
   ============================================================ */

COMMANDS.push(
  /* ---------------- Permessi e utente ---------------- */
  {
    name: "chmod",
    cat: "permessi",
    short: "Cambia i permessi di un file: chi può leggere, scrivere, eseguire.",
    syntax: "chmod [opzioni] permessi file",
    tags: ["permessi", "eseguibile", "leggere", "scrivere", "script", "755", "644", "accesso"],
    example: {
      cmd: "chmod +x saluta.sh",
      out: ["$ ls -l saluta.sh", "-rwxr-xr-x  1 matthias matthias 85 12 dic 10:15 saluta.sh"],
      note: "Nessun output. La `x` in più rende lo script eseguibile con `./saluta.sh`."
    },
    options: [
      ["+x", "Aggiunge il permesso di esecuzione."],
      ["+r / +w", "Aggiunge lettura o scrittura."],
      ["u+rwx", "Dà tutti i permessi al proprietario (u), al gruppo (g) o agli altri (o)."],
      ["755", "Forma numerica: proprietario tutto (7), gruppo e altri lettura + esecuzione (5). Per i file si usa spesso 644."],
      ["-R", "Applica i permessi a una cartella e a tutto il suo contenuto."]
    ],
    errors: "Se dimentichi `+x` sullo script: `./saluta.sh: Permission denied`. Con `chmod 000 appunti.txt` il file diventa illeggibile anche per te: si ripara con `chmod 644 appunti.txt`. Non dare `777` a tutto: chiunque potrebbe modificare il file.",
    check: { short: "R", long: ["recursive", "verbose"], min: 2, max: 5, need: "Servono i permessi e il file. Esempio: `chmod +x saluta.sh`." }
  },
  {
    name: "chown",
    cat: "permessi",
    short: "Cambia il proprietario e il gruppo di un file o di una cartella.",
    syntax: "chown [opzioni] utente[:gruppo] file",
    tags: ["proprietario", "padrone", "gruppo", "owner", "amministratore"],
    example: {
      cmd: "sudo chown matthias:studenti appunti.txt",
      out: ["$ ls -l appunti.txt", "-rw-r--r--  1 matthias studenti 220 12 dic 09:40 appunti.txt"],
      note: "Nessun output: il proprietario ora è matthias, il gruppo studenti."
    },
    options: [
      ["utente:gruppo", "Cambia sia proprietario sia gruppo: `sudo chown matthias:studenti file`."],
      [":gruppo", "Cambia solo il gruppo: `sudo chown :studenti file`."],
      ["-R", "Cambia anche tutto il contenuto di una cartella."]
    ],
    errors: "Senza `sudo` di solito leggi `Operation not permitted`: solo il proprietario attuale o l'amministratore può cedere un file. Se il nome utente non esiste: `chown: utente non valido: 'matthias2'`. Controlla i nomi con `id` o `whoami`.",
    check: { short: "R", long: ["recursive"], min: 2, max: 10, need: "Servono il nuovo proprietario e il file. Esempio: `sudo chown matthias:studenti appunti.txt`." }
  },
  {
    name: "sudo",
    cat: "permessi",
    short: "Esegue un comando come amministratore (root), dopo aver chiesto la password.",
    syntax: "sudo comando",
    tags: ["amministratore", "root", "permessi", "installare", "super user", "password"],
    example: {
      cmd: "sudo apt update",
      out: [
        "[sudo] password for matthias:",
        "Trovato:1 https://deb.debian.org bookworm InRelease",
        "Trovato:2 https://deb.debian.org bookworm-updates InRelease",
        "Lettura degli elenchi di pacchetti... Fatto",
        "Tutti i pacchetti sono aggiornati."
      ],
      note: "La password non si vede mentre la scrivi: è normale. Il terminale non mostra né lettere né asterischi."
    },
    options: [
      ["-i", "Apre una sessione di root: attenzione, esci con `exit`."],
      ["-l", "Elenca i comandi che puoi eseguire come amministratore."],
      ["-k", "Dimentica la password già inserita: la prossima volta la richiede."]
    ],
    errors: "Se sbagli la password: `Sorry, try again.` e puoi riprovare. Se leggi `matthias is not in the sudoers file`, il tuo utente non è amministratore. Non usare `sudo` per comandi normali e non copiare comandi da Internet senza capirli: come root un errore è molto più pericoloso.",
    check: { min: 1, max: 30 }
  },
  {
    name: "whoami",
    cat: "permessi",
    short: "Dice con quale nome utente hai fatto l'accesso.",
    syntax: "whoami",
    tags: ["utente", "chi sono", "nome", "login", "account"],
    example: { cmd: "whoami", out: ["matthias"] },
    options: [
      ["--help", "Mostra l'aiuto del comando."],
      ["id", "Comando vicino: mostra anche numero utente, gruppo e gruppi aggiuntivi."]
    ],
    errors: "Se stampa `root`, stai lavorando come amministratore: fai molta attenzione a cosa cancelli. Se stampa un nome diverso da quello che pensavi, controlla il prompt o usa `sudo -l` per capire i tuoi permessi.",
    check: { min: 0, max: 0, long: ["help", "version"], many: "`whoami` non vuole argomenti: si scrive da solo." }
  },

  /* ---------------- Reti e internet ---------------- */
  {
    name: "ping",
    cat: "reti",
    short: "Manda piccoli pacchetti a un computer o a un sito e misura se e quanto risponde.",
    syntax: "ping [opzioni] host",
    tags: ["rete", "connessione", "internet", "controllare", "ritardo", "host", "latency"],
    example: {
      cmd: "ping -c 3 example.com",
      out: [
        "PING example.com (93.184.216.34) 56(84) bytes of data.",
        "64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=24.1 ms",
        "64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=23.8 ms",
        "64 bytes from 93.184.216.34: icmp_seq=3 ttl=56 time=24.0 ms",
        "",
        "--- example.com ping statistics ---",
        "3 packets transmitted, 3 received, 0% packet loss, time 2003ms",
        "rtt min/avg/max/mdev = 23.800/23.967/24.100/0.122 ms"
      ]
    },
    options: [
      ["-c 3", "Manda solo 3 pacchetti e si ferma (Linux)."],
      ["-i 2", "Aspetta 2 secondi tra un pacchetto e l'altro."],
      ["-W 2", "Aspetta al massimo 2 secondi per la risposta."]
    ],
    errors: "Su Linux `ping` senza `-c` va avanti all'infinito: fermalo con Ctrl+C. `Name or service not known` = nome sbagliato o niente connessione. Su macOS `ping -c 3 example.com` funziona uguale; se il sito è spento vedi `100% packet loss` oppure `Request timeout`.",
    check: { short: "ciWwq", valueFlags: ["c", "i", "W", "w", "q"], min: 1, max: 5, need: "`ping` vuole un nome o un indirizzo. Esempio: `ping -c 3 example.com`." }
  },
  {
    name: "curl",
    cat: "reti",
    short: "Chiede una pagina o un file a un sito e lo stampa (o lo salva).",
    syntax: "curl [opzioni] URL",
    tags: ["internet", "rete", "scaricare", "api", "http", "pagina", "sito", "richiesta", "headers"],
    example: {
      cmd: "curl -I https://example.com",
      out: [
        "HTTP/2 200",
        "content-type: text/html; charset=UTF-8",
        "content-length: 1256",
        "date: Fri, 25 Dec 2026 09:20:11 GMT"
      ],
      note: "Con `-I` curl chiede solo le intestazioni: `200` vuol dire che la pagina risponde."
    },
    options: [
      ["-O", "Salva il file con il nome che ha online (lettera O maiuscola)."],
      ["-o nome", "Salva con il nome che dici tu: `curl -o pagina.html URL`."],
      ["-I", "Mostra solo le intestazioni: utile per vedere il codice 200, 404, 301."],
      ["-s", "Silenzioso: niente barra di avanzamento."],
      ["-L", "Segue i reindirizzamenti (301, 302)."]
    ],
    errors: "Se dimentichi `https://`, curl può rispondere `Could not resolve host`. Senza `-O` il contenuto compare a schermo e non viene salvato. `-O` (maiuscola) e `-o` (minuscola) sono cose diverse: la seconda vuole un nome. `Failed to connect` dice che il sito non si raggiunge.",
    check: { short: "OoIsSL", valueFlags: ["o"], min: 1, max: 5, need: "`curl` vuole un indirizzo web. Esempio: `curl -I https://example.com`." }
  },
  {
    name: "ssh",
    cat: "reti",
    short: "Apre una sessione su un altro computer, in modo cifrato: è come essere seduto davanti a quel computer.",
    syntax: "ssh [opzioni] utente@host",
    tags: ["collegarsi", "computer remoto", "server", "lab", "login", "remoto", "rete"],
    example: {
      cmd: "ssh matthias@192.168.1.50",
      out: [
        "The authenticity of host '192.168.1.50' can't be established.",
        "ED25519 key fingerprint is SHA256:4xK9n2c7Yb1sQe8pLw3tRf6hVz0aJm5uNq2oXy7dKcE.",
        "Are you sure you want to continue connecting (yes/no/[fingerprint])? yes",
        "matthias@192.168.1.50's password:",
        "Last login: Thu Dec 25 08:40:12 2026 from 192.168.1.42",
        "matthias@lab-pc:~$"
      ],
      note: "Dopo la password il prompt cambia: ora i comandi girano sul computer remoto. Per chiudere: `exit`."
    },
    options: [
      ["utente@host", "Dice con quale utente entrare e su quale computer: `ssh matthias@192.168.1.50`."],
      ["-p 2222", "Sceglie una porta diversa dalla 22."],
      ["-i chiave", "Usa una chiave al posto della password."],
      ["exit", "Non è un'opzione: è il comando per chiudere la sessione remota."]
    ],
    errors: "Se chiede la password e non vedi niente mentre scrivi, è normale. `Connection refused` = il servizio SSH non è attivo su quel computer; `Connection timed out` = computer spento o rete diversa. La prima volta chiede di accettare l'impronta della chiave: rispondi `yes` solo se ti fidi del computer.",
    check: { short: "piv", valueFlags: ["p", "i"], min: 1, max: 5, need: "`ssh` vuole il computer a cui collegarsi. Esempio: `ssh matthias@192.168.1.50`." }
  },
  {
    name: "ifconfig",
    cat: "reti",
    short: "Mostra gli indirizzi IP e lo stato delle schede di rete del tuo computer.",
    syntax: "ifconfig [scheda]",
    tags: ["ip", "indirizzo", "scheda di rete", "wifi", "ethernet", "rete", "mac address"],
    example: {
      cmd: "ifconfig en0",
      out: [
        "en0: flags=8863<UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST> mtu 1500",
        "\tinet 192.168.1.42 netmask 0xffffff00 broadcast 192.168.1.255",
        "\tinet6 fe80::a4c1:2f7e:6b3d:1c9a prefixlen 64 scopeid 0x4",
        "\tether a4:83:e7:2b:10:5c"
      ],
      note: "Su macOS `en0` è di solito il Wi-Fi. Su Linux le schede si chiamano `eth0`, `wlan0` o simili."
    },
    options: [
      ["-a", "Mostra tutte le schede, anche quelle spente."],
      ["en0", "Mostra solo quella scheda. Su Linux prova `ip a`."],
      ["ip a", "Comando alternativo su Linux moderno: fa la stessa cosa."]
    ],
    errors: "Su Linux recente `ifconfig` può non esserci: `sudo apt install net-tools` oppure usa `ip a`. `127.0.0.1` è il tuo computer stesso (localhost); `192.168.x.x` è la rete di casa o della scuola. Se `inet` manca, quella scheda non è collegata.",
    check: { short: "asv", min: 0, max: 2 }
  },
  {
    name: "traceroute",
    cat: "reti",
    short: "Mostra tutti i router che un pacchetto attraversa per arrivare a un sito.",
    syntax: "traceroute [opzioni] host",
    tags: ["percorso", "router", "rete", "internet", "passaggi", "diagnosi"],
    example: {
      cmd: "traceroute -m 5 example.com",
      out: [
        "traceroute to example.com (93.184.216.34), 5 hops max, 60 byte packets",
        " 1  fritz.box (192.168.1.1)  1.204 ms  1.103 ms  1.021 ms",
        " 2  * * *",
        " 3  router.provider.net (10.64.0.1)  12.310 ms  12.044 ms  11.987 ms",
        " 4  93.184.216.34 (93.184.216.34)  24.172 ms  23.951 ms  24.010 ms"
      ],
      note: "Ogni riga è un router. I tre numeri sono i tempi di andata e ritorno, in millisecondi."
    },
    options: [
      ["-m 5", "Si ferma dopo 5 passaggi."],
      ["-n", "Mostra solo gli indirizzi IP, senza risolvere i nomi."],
      ["-w 2", "Aspetta al massimo 2 secondi per ogni risposta."]
    ],
    errors: "Le righe con `* * *` indicano un router che non risponde: spesso è normale, perché blocca le risposte. Su Windows il comando si chiama `tracert`; su alcuni Linux va installato: `sudo apt install traceroute`.",
    check: { short: "mnwq", valueFlags: ["m", "w", "q"], min: 1, max: 5, need: "`traceroute` vuole un nome o un indirizzo. Esempio: `traceroute -m 5 example.com`." }
  },
  {
    name: "wget",
    cat: "reti",
    short: "Scarica un file da internet e lo salva nella cartella corrente.",
    syntax: "wget [opzioni] URL",
    tags: ["scaricare", "download", "file", "internet", "rete", "salvare", "immagine"],
    example: {
      cmd: "wget https://example.com/index.html",
      out: [
        "--2026-12-25 09:25:01--  https://example.com/index.html",
        "Risoluzione di example.com (example.com)... 93.184.216.34",
        "Connessione a example.com (example.com)|93.184.216.34|:443... connessa.",
        "Richiesta HTTP inviata, in attesa di risposta... 200 OK",
        "Lunghezza: 1256 (1,2K) [text/html]",
        "Salvataggio in: 'index.html'",
        "",
        "index.html          100%[===================>]   1,23K  --.-KB/s    in 0s",
        "",
        "'index.html' salvato [1256/1256]"
      ]
    },
    options: [
      ["-O nome", "Salva con un altro nome: `wget -O pagina.html URL`."],
      ["-c", "Riprende un download interrotto a metà."],
      ["-q", "Silenzioso: nessun messaggio."],
      ["--limit-rate=200k", "Non supera i 200 KB/s."]
    ],
    errors: "Senza `-O` il file viene salvato con il nome che ha nell'URL (`index.html`): se esiste già, wget crea `index.html.1`. `403 Forbidden` o `404 Not Found` sono risposte del sito, non errori del tuo comando. Su macOS wget non c'è di serie: `brew install wget` oppure usa `curl -O`.",
    check: { short: "Ocq", valueFlags: ["O"], long: ["limit-rate", "continue", "quiet", "output-document"], min: 1, max: 5, need: "`wget` vuole l'indirizzo del file da scaricare. Esempio: `wget https://example.com/index.html`." }
  },

  /* ---------------- Processi e sistema ---------------- */
  {
    name: "ps",
    cat: "sistema",
    short: "Elenca i processi in esecuzione, cioè i programmi che stanno girando.",
    syntax: "ps [opzioni]",
    tags: ["processi", "programmi", "pid", "cosa gira", "attività", "memoria"],
    example: {
      cmd: "ps",
      out: [
        "    PID TTY          TIME CMD",
        "   2431 pts/0    00:00:00 bash",
        "   2502 pts/0    00:00:00 ps"
      ],
      note: "Il PID è il numero del processo: serve a `kill` per fermarlo."
    },
    options: [
      ["ps aux", "Tutti i processi di tutti gli utenti, con CPU e memoria."],
      ["-e", "Tutti i processi."],
      ["-f", "Formato completo: utente, PID del genitore, ora di avvio, comando intero."],
      ["-p 2588", "Solo il processo con quel PID."]
    ],
    errors: "`ps` da solo mostra solo i processi del tuo terminale: per vederli tutti usa `ps aux` oppure `ps -ef`. Se un processo non compare, può essere già finito: rilancia `ps`. La colonna PID è il numero da dare a `kill`.",
    check: { short: "efuaxwp", valueFlags: ["p"], long: ["aux", "forest"], min: 0, max: 6 }
  },
  {
    name: "top",
    cat: "sistema",
    short: "Mostra in tempo reale i processi e quanto usano CPU e memoria.",
    syntax: "top [opzioni]",
    tags: ["processi", "cpu", "memoria", "ram", "tempo reale", "monitor", "lentezza"],
    example: {
      cmd: "top",
      out: [
        "top - 09:30:12 up  2:15,  1 user,  load average: 0,42 0,51 0,48",
        "Tasks: 198 total,   1 running, 197 sleeping,   0 stopped,   0 zombie",
        "%Cpu(s):  6,2 us,  1,1 sy,  0,0 ni, 92,1 id,  0,6 wa",
        "MiB Mem :   7854,3 total,   3021,8 free,   2104,5 used,   2727,9 buff/cache",
        "",
        "    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND",
        "   2588 matthias  20   0 2912,4m 412,7m 118,3m S   8,7   5,3   0:42.18 firefox",
        "   2431 matthias  20   0  14012   5120   3340 S   0,0   0,1   0:00.32 bash"
      ],
      note: "La schermata si aggiorna da sola. Per uscire premi `q`."
    },
    options: [
      ["-d 2", "Aggiorna ogni 2 secondi."],
      ["-u matthias", "Mostra solo i processi di un utente."],
      ["-n 1", "Fa un solo aggiornamento e poi esce (utile nei comandi automatici)."],
      ["M", "Tasto, non opzione: ordina per memoria (su Linux). Su macOS: `top -o mem`."]
    ],
    errors: "`top` resta aperto e aggiorna lo schermo: si esce con `q`. Su macOS molte opzioni sono diverse da Linux: se leggi `top: invalid option`, controlla `man top`. Se la CPU è al 100% per un processo che non conosci, non chiuderlo a caso: guarda prima il nome nella colonna COMMAND.",
    check: { short: "dupno", valueFlags: ["d", "u", "p", "n", "o"], min: 0, max: 6 }
  },
  {
    name: "kill",
    cat: "sistema",
    short: "Manda un segnale a un processo: di solito serve a fermarlo, usando il suo PID.",
    syntax: "kill [opzioni] PID",
    tags: ["fermare", "chiudere", "processo", "bloccato", "pid", "terminare", "segnale"],
    example: {
      cmd: "kill 2588",
      out: ["$ ps -p 2588", "    PID TTY          TIME CMD"],
      note: "Nessun output da `kill`: il processo 2588 è stato chiuso. `ps -p 2588` mostra solo l'intestazione perché non esiste più."
    },
    options: [
      ["-15", "Segnale di default: chiede al processo di chiudersi in modo pulito."],
      ["-9", "Forza la chiusura immediata: il processo non può salvare niente. Usalo solo se -15 non basta."],
      ["-l", "Elenca tutti i segnali con il loro nome."]
    ],
    errors: "Se leggi `No such process`, quel PID non esiste più: rilancia `ps` e controlla il numero. `Operation not permitted` = il processo è di un altro utente o di sistema: non è tuo. Non mandare `kill` a caso a PID bassi (1, 2, …): sono processi di sistema.",
    check: { short: "123456789ls", valueFlags: ["s", "n"], min: 1, max: 5, need: "`kill` vuole il PID del processo da fermare. Esempio: `kill 2588`." }
  },
  {
    name: "df",
    cat: "sistema",
    short: "Mostra quanto spazio è occupato e quanto è libero sui dischi.",
    syntax: "df [opzioni]",
    tags: ["disco", "spazio", "memoria", "pieno", "hard disk", "archiviazione", "gb"],
    example: {
      cmd: "df -h",
      out: [
        "File system     Dim. Usati Disp. Uso% Montato su",
        "/dev/sda2       234G  118G  104G  54% /",
        "/dev/sda1       511M  6,1M  505M   2% /boot/efi",
        "tmpfs           3,9G  2,1M  3,9G   1% /run"
      ],
      note: "La colonna Uso% dice quanto è pieno ogni disco. Su macOS le colonne hanno nomi inglesi (Size, Used, Avail, Capacity)."
    },
    options: [
      ["-h", "Unità leggibili: G, M, K invece di blocchi."],
      ["-T", "Mostra anche il tipo di file system (ext4, apfs…)."],
      ["-i", "Guarda gli inode, non lo spazio."]
    ],
    errors: "Senza `-h` i numeri sono in blocchi di 1 KB e difficili da leggere. Se il disco `/` è al 100%, il sistema può non riuscire a salvare file o aggiornamenti: libera spazio. `df` guarda i dischi, non le cartelle: per le cartelle si usa `du`.",
    check: { short: "hTi", long: ["human-readable", "type", "inodes"], min: 0, max: 6 }
  },
  {
    name: "du",
    cat: "sistema",
    short: "Calcola quanto spazio occupano una cartella o un file.",
    syntax: "du [opzioni] [percorso]",
    tags: ["spazio", "peso", "cartella grande", "disco", "occupato", "mb", "pulire"],
    example: { cmd: "du -sh progetti", out: ["12M\tprogetti"], note: "Con `-s` stampa solo il totale. Togli `-s` per vedere anche le sottocartelle." },
    options: [
      ["-s", "Solo il totale della cartella, senza il dettaglio."],
      ["-h", "Pesi leggibili: K, M, G."],
      ["-d 1", "Scende di un solo livello: `du -h -d 1 progetti`."],
      ["-a", "Mostra anche i singoli file."]
    ],
    errors: "`du` senza `-s` stampa una riga per ogni sottocartella: può essere lunghissimo. Su macOS `-d` funziona, `--max-depth` no: usa `du -h -d 1 cartella`. Se leggi `Permesso negato` su qualche cartella, non sei tu il proprietario: succede spesso con `du` su `/`.",
    check: { short: "sha", valueFlags: ["d"], long: ["max-depth", "human-readable", "summarize"], min: 0, max: 10 }
  },
  {
    name: "history",
    cat: "sistema",
    short: "Mostra gli ultimi comandi che hai scritto in questo utente.",
    syntax: "history",
    tags: ["comandi passati", "cronologia", "ripetere", "ricordare", "storico"],
    example: {
      cmd: "history",
      out: [
        "  101  pwd",
        "  102  ls -la",
        "  103  cd progetti",
        "  104  mkdir compiti",
        "  105  history"
      ],
      note: "Il numero a sinistra si può riusare: `!103` riesegue «cd progetti»."
    },
    options: [
      ["!103", "Riesegue il comando numero 103 della cronologia."],
      ["!!", "Riesegue l'ultimo comando."],
      ["Ctrl+R", "Cerca tra i comandi passati mentre scrivi."],
      ["-c", "Svuota la cronologia di questo terminale."]
    ],
    errors: "La cronologia è del tuo utente e del terminale aperto: su un altro computer non la trovi. `history -c` cancella l'elenco: non è un problema, ma non si annulla. I comandi con password in chiaro restano nella cronologia: evitali.",
    check: { short: "c", long: ["help"], min: 0, max: 0, many: "`history` si scrive da solo. Per cancellare la cronologia: `history -c`." }
  },
  {
    name: "clear",
    cat: "sistema",
    short: "Pulisce lo schermo del terminale: resta solo il prompt in alto.",
    syntax: "clear",
    tags: ["pulire", "schermo", "confusione", "reset", "pulizia"],
    example: { cmd: "clear", out: [], note: "Lo schermo si svuota e il cursore torna in alto a sinistra. I comandi passati restano nella cronologia." },
    options: [
      ["Ctrl+L", "Scorciatoia da tastiera: fa la stessa cosa senza scrivere clear."],
      ["reset", "Se il terminale mostra caratteri strani, questo comando lo riporta alla normalità."]
    ],
    errors: "`clear` non cancella la cronologia né i file: nasconde solo il testo. Se dopo `clear` non vedi il prompt, premi Invio o Ctrl+C. Non serve la password: è un comando normale del tuo utente.",
    check: { min: 0, max: 0, many: "`clear` non vuole argomenti: si scrive da solo." }
  },
  {
    name: "uname",
    cat: "sistema",
    short: "Dice che sistema operativo, versione del kernel e processore stai usando.",
    syntax: "uname [opzioni]",
    tags: ["sistema operativo", "kernel", "processore", "architettura", "versione", "linux", "macos"],
    example: {
      cmd: "uname -a",
      out: ["Linux pc-lab 6.8.0-51-generic #52-Ubuntu SMP PREEMPT_DYNAMIC x86_64 GNU/Linux"],
      note: "Su un Mac Intel leggeresti `Darwin … x86_64`; su un Mac con chip Apple `Darwin … arm64`."
    },
    options: [
      ["-a", "Tutte le informazioni: nome, kernel, versione, architettura."],
      ["-r", "Solo la versione del kernel."],
      ["-m", "Solo l'architettura del processore: x86_64 o arm64."],
      ["-n", "Solo il nome del computer nella rete."]
    ],
    errors: "Su macOS il kernel si chiama `Darwin`: è normale, non è un errore. `uname -m` stampa `arm64` sui Mac con chip Apple e `x86_64` su molti PC. Se leggi `uname: invalid option`, controlla le opzioni con `man uname`.",
    check: { short: "armnsvpio", long: ["all", "kernel-name", "machine", "operating-system"], min: 0, max: 5 }
  }
);
