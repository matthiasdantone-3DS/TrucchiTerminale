/* ============================================================
   Trucchi Terminale — dati dei comandi
   Ogni comando ha: nome, categoria, a cosa serve, sintassi,
   esempio vero (comando + output), opzioni utili, errori comuni
   e le regole per il controllo di "Prova tu".
   I comandi sono nei file js/data-1.js, js/data-2.js, js/data-3.js.
   ============================================================ */

const R = String.raw;

const CATEGORIES = [
  { id: "orientarsi", label: "Spostarsi tra cartelle", emoji: "🧭" },
  { id: "file", label: "Guardare i file", emoji: "📄" },
  { id: "modificare", label: "Creare e modificare file", emoji: "✏️" },
  { id: "permessi", label: "Permessi e utente", emoji: "🔐" },
  { id: "reti", label: "Reti e internet", emoji: "🌐" },
  { id: "sistema", label: "Processi e sistema", emoji: "⚙️" },
  { id: "divertenti", label: "Cose divertenti", emoji: "🎉" }
];

const COMMANDS = [];
