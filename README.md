# TrucchiTerminale

Raccolta di comandi e trucchi da terminale per **Linux** e **macOS**, spiegati con esempi veri, piccole animazioni e un blocco «Prova tu». Pensata per il corso di informatica della 3DS dell'Istituto Tecnico Buonarroti di Trento.

**Sito online:** https://matthiasdantone-3ds.github.io/TrucchiTerminale/

## Cosa c'è dentro

- **44 comandi** in 7 categorie: spostarsi tra cartelle, guardare i file, creare e modificare file, permessi e utente, reti e internet, processi e sistema, cose divertenti (`cowsay`, `figlet`, `sl`, `fortune`, …).
- Per ogni comando: a cosa serve, sintassi, un esempio vero con quello che stampa il terminale, le opzioni più utili e gli errori comuni.
- **Ricerca** per nome e per cosa fa il comando, con filtro per categoria.
- **Prova tu**: scrivi un comando e l'app dice a cosa serve e se è scritto bene. Il controllo legge il comando scritto (nome, opzioni, argomenti, virgolette): non è un terminale vero e nessun file viene toccato.
- **Scheda dettaglio** con tre schede: esempio animato, opzioni utili, errori comuni.
- **Pulsante «Copia comando»** su ogni scheda.
- **Riquadro animato** che scrive il comando carattere per carattere e poi mostra il risultato.
- Funziona su telefono e computer. Nessun account, nessuna chiave, nessun dato inviato: è tutto statico nel browser.

## File

| File | Cosa contiene |
| --- | --- |
| `index.html` | La pagina: hero con terminalino, «Prova tu», raccolta, scheda dettaglio |
| `styles.css` | Stili, tema scuro, adattamento a schermi piccoli |
| `js/data.js` | Categorie e inizio dell'elenco dei comandi |
| `js/data-1.js` | Comandi: spostarsi tra cartelle, guardare i file, creare e modificare file |
| `js/data-2.js` | Comandi: permessi, reti, processi e sistema |
| `js/data-3.js` | Comandi divertenti e demo del terminalino della home |
| `js/app.js` | Ricerca, filtri, schede, copia, animazioni, avvio |
| `js/try.js` | Blocco «Prova tu»: controllo del comando scritto |

## Provarlo in locale

Apri `index.html` nel browser, oppure:

```bash
python3 -m http.server 3000
# poi apri http://localhost:3000
```

## Pubblicazione

Il sito è pubblicato con GitHub Pages dal branch `main`, cartella root, con HTTPS.

## Crediti

Fatto per Matthias Dantone, classe 3DS — Istituto Tecnico Buonarroti, Trento.
