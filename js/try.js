/* ============================================================
   Trucchi Terminale — blocco "Prova tu"
   Controlla il comando scritto (nome, opzioni, argomenti,
   virgolette) e dice a cosa serve. Non esegue niente.
   Usa le funzioni condivise di js/app.js (window.TT).
   ============================================================ */
(function () {
  "use strict";

  const TT = window.TT;
  const esc = TT.esc;
  const fmt = TT.fmt;
  const catOf = TT.catOf;
  const openModal = TT.openModal;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const BY_NAME = {};
  COMMANDS.forEach(c => { BY_NAME[c.name] = c; });
  const TITLES = { ok: "Scritto bene!", warn: "Quasi giusto", error: "Da sistemare", unknown: "Comando non trovato" };
  const ICONS = { ok: "✓", warn: "!", error: "✕", unknown: "?" };

  /* ---------------- "Prova tu": controllo del comando scritto ---------------- */

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Array(n + 1);
    let cur = new Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      cur[0] = i;
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      }
      const tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }

  function findSuggestion(word) {
    const w = word.toLowerCase();
    if (BY_NAME[w]) return w;
    let best = null;
    let bestD = 99;
    COMMANDS.forEach(c => {
      const d = levenshtein(w, c.name);
      const limit = w.length <= 3 ? 1 : 2;
      if (d <= limit && d < bestD) { bestD = d; best = c.name; }
    });
    if (best) return best;
    if (w.length >= 2) {
      for (const c of COMMANDS) {
        if (c.name.indexOf(w) === 0) return c.name;
      }
    }
    return null;
  }

  function tokenize(str) {
    const out = [];
    let cur = "";
    let quote = null;
    let has = false;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (quote) {
        if (ch === quote) { quote = null; }
        else if (ch === "\\" && quote === '"' && i + 1 < str.length) { cur += str[++i]; }
        else { cur += ch; }
        continue;
      }
      if (ch === '"' || ch === "'") { quote = ch; has = true; continue; }
      if (ch === "\\" && i + 1 < str.length) { cur += str[++i]; has = true; continue; }
      if (/\s/.test(ch)) {
        if (cur !== "" || has) { out.push(cur); cur = ""; has = false; }
        continue;
      }
      cur += ch;
      has = true;
    }
    if (quote) return { error: "quote" };
    if (cur !== "" || has) out.push(cur);
    return { tokens: out };
  }

  /* trova il primo operatore (| ; && >) fuori dalle virgolette */
  function splitOperators(raw) {
    let quote = null;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (quote) {
        if (ch === "\\" && quote === '"') { i++; continue; }
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") { quote = ch; continue; }
      if (ch === "\\") { i++; continue; }
      if (ch === "|") return { main: raw.slice(0, i).trim(), op: raw[i + 1] === "|" ? "||" : "|" };
      if (ch === ";") return { main: raw.slice(0, i).trim(), op: ";" };
      if (ch === "&" && raw[i + 1] === "&") return { main: raw.slice(0, i).trim(), op: "&&" };
      if (ch === ">") return { main: raw.slice(0, i).trim(), op: ">" };
    }
    return { main: raw, op: null };
  }

  function make(status, info, text) {
    return { status, info, text, title: TITLES[status] };
  }

  function validate(tokens) {
    const word = tokens[0];
    const info = BY_NAME[word];

    if (!info) {
      if (BY_NAME[word.toLowerCase()]) {
        return make("error", null, "I comandi si scrivono in minuscolo: `" + word + "` non esiste, si scrive `" + word.toLowerCase() + "`.");
      }
      const sug = findSuggestion(word);
      let text = "Non conosco il comando `" + word + "`: non fa parte di questa raccolta.";
      if (sug) text += " Forse cercavi `" + sug + "`?";
      const dot = word.indexOf(".");
      if (dot > 0) {
        const base = word.slice(0, dot);
        if (BY_NAME[base]) text += " Manca uno spazio: si scrive `" + base + " " + word.slice(dot) + "`.";
      }
      if (!sug) text += " Controlla come si scrive oppure usa la ricerca qui sotto.";
      return make("unknown", null, text);
    }

    /* sudo: controlliamo anche il comando che viene dopo */
    if (info.name === "sudo") {
      let i = 1;
      const sudoShort = "ilk";
      while (i < tokens.length && tokens[i].charAt(0) === "-" && !BY_NAME[tokens[i]]) {
        const t = tokens[i];
        if (t.indexOf("--") === 0) {
          const k = t.slice(2);
          if (k !== "help" && k !== "version") {
            return make("warn", info, "`sudo` è riconosciuto, ma l'opzione `" + t + "` non è tra quelle spiegate qui. Guarda la scheda, sezione «Opzioni utili».");
          }
          i++;
          continue;
        }
        const key = t.slice(1);
        if (key.split("").every(ch => sudoShort.indexOf(ch) >= 0)) { i++; continue; }
        return make("warn", info, "`sudo` è riconosciuto, ma l'opzione `" + t + "` non è tra quelle spiegate qui. Guarda la scheda, sezione «Opzioni utili».");
      }
      const rest = tokens.slice(i);
      if (!rest.length) {
        return make("error", info, "Dopo `sudo` scrivi il comando da eseguire come amministratore. Esempio: `sudo apt update`.");
      }
      const inner = validate(rest);
      if (inner.status === "ok") {
        return make("ok", info, "`sudo` esegue `" + rest[0] + "` come amministratore (root). " + inner.text + " Con questi poteri un errore pesa di più: rileggi il comando prima di premere Invio.");
      }
      if (inner.status === "unknown") {
        return make("warn", info, "`sudo` è scritto bene, ma `" + rest[0] + "` non è in questa raccolta, quindi non posso dirti cosa fa. Controlla nella scheda: dopo `sudo` si mette un comando che di solito richiede i permessi di amministratore.");
      }
      if (inner.status === "warn") {
        return make("warn", info, "`sudo` è scritto bene. " + inner.text);
      }
      return make("error", info, "Dopo `sudo` c'è un errore. " + inner.text);
    }

    const chk = info.check || {};
    const short = chk.short || "";
    const long = chk.long || [];
    const valueFlags = chk.valueFlags || [];
    const positionals = [];
    const flagsUsed = [];
    const unknownFlags = [];
    let missingValue = null;

    for (let i = 1; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === "--") continue;
      const isChmodMode = info.name === "chmod" && /^[+-][rwxXst]+$/.test(t);
      if (!isChmodMode && t.charAt(0) === "-" && t.length > 1) {
        if (t.indexOf("--") === 0) {
          const key = t.slice(2).split("=")[0];
          if (long.indexOf(key) >= 0) {
            flagsUsed.push(t);
            if (valueFlags.indexOf(key) >= 0 && t.indexOf("=") < 0) {
              i++;
              if (i >= tokens.length) { missingValue = "--" + key; break; }
            }
          } else {
            unknownFlags.push(t);
          }
        } else {
          const key = t.slice(1);
          if (long.indexOf(key) >= 0) {
            flagsUsed.push(t);
            if (valueFlags.indexOf(key) >= 0) {
              i++;
              if (i >= tokens.length) { missingValue = "-" + key; break; }
            }
          } else if (key.split("").every(ch => short.indexOf(ch) >= 0)) {
            flagsUsed.push(t);
            const last = key.charAt(key.length - 1);
            if (valueFlags.indexOf(last) >= 0) {
              i++;
              if (i >= tokens.length) { missingValue = "-" + last; break; }
            }
          } else {
            unknownFlags.push(t);
          }
        }
      } else {
        positionals.push(t);
      }
    }

    if (missingValue) {
      return make("error", info, "Dopo `" + missingValue + "` serve un valore. Esempio: `" + info.example.cmd + "`.");
    }

    let min = chk.min || 0;
    /* alcune opzioni (es. `man -k parola`) sostituiscono il primo argomento */
    if (chk.minUnless && flagsUsed.some(f => f.charAt(0) === "-" && f.slice(1) === chk.minUnless)) min = 0;
    const max = chk.max == null ? 99 : chk.max;
    if (positionals.length < min) {
      return make("error", info, chk.need || ("A `" + info.name + "` manca qualcosa. Sintassi: `" + info.syntax + "`. Esempio: `" + info.example.cmd + "`."));
    }
    if (positionals.length > max) {
      return make("error", info, chk.many || ("`" + info.name + "` ha troppi argomenti. Sintassi: `" + info.syntax + "`. Esempio: `" + info.example.cmd + "`."));
    }
    if (unknownFlags.length) {
      return make("warn", info, "Il comando è riconosciuto, ma l'opzione `" + unknownFlags[0] + "` non è tra quelle spiegate qui. Guarda nella scheda, sezione «Opzioni utili», oppure controlla con `man " + info.name + "`.");
    }

    let text = "`" + info.name + "` è scritto bene";
    if (flagsUsed.length && positionals.length) text += " con " + flagsUsed.join(", ") + " e " + (positionals.length === 1 ? "1 argomento" : positionals.length + " argomenti");
    else if (flagsUsed.length) text += " con " + flagsUsed.join(", ");
    else if (positionals.length) text += " con " + (positionals.length === 1 ? "1 argomento" : positionals.length + " argomenti");
    text += ".";
    return make("ok", info, text);
  }

  function checkCommand(rawInput) {
    const raw = String(rawInput || "").trim();
    if (!raw) return null;

    const split = splitOperators(raw);
    let note = "";
    if (split.op === "|" || split.op === "||") note = "Hai usato una pipe (`|`): ho controllato solo il comando prima della pipe.";
    else if (split.op === ">") note = "Hai usato un reindirizzamento (`>` o `>>`): ho controllato solo il comando prima del simbolo.";
    else if (split.op === ";") note = "Hai scritto due comandi separati da `;`: ho controllato solo il primo.";
    else if (split.op === "&&") note = "Hai scritto due comandi separati da `&&`: ho controllato solo il primo.";

    if (!split.main) {
      return make("error", null, "Prima dell'operatore manca il comando. Esempio: `ls -la | grep txt`.");
    }

    const tk = tokenize(split.main);
    if (tk.error === "quote") {
      return make("error", null, "Manca una virgoletta di chiusura (`\"` o `'`). Le virgolette vanno sempre in coppia: `grep \"permessi del file\" appunti.txt`.");
    }
    if (!tk.tokens || !tk.tokens.length) {
      return make("error", null, "Scrivi un comando da controllare. Esempio: `ls -la`.");
    }

    const res = validate(tk.tokens);
    if (note) res.text = res.text + " " + note;
    return res;
  }

  const TRY_CHIPS = [
    "ls -la",
    'grep -n "permessi" appunti.txt',
    "chmod +x saluta.sh",
    "ping -c 3 example.com",
    'cowsay "Ciao 3DS!"',
    "find . -name \"*.txt\"",
    "ls -z",
    "cd.."
  ];

  function runTry(raw) {
    const box = $("#try-result");
    const res = checkCommand(raw);
    if (!res) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    const info = res.info;

    let html = '<div class="res-head"><span class="res-icon" aria-hidden="true">' + ICONS[res.status] + "</span><div>";
    html += '<p class="res-title">' + esc(res.title) + "</p>";
    if (info) {
      const cat = catOf(info);
      html += '<p class="res-sub"><code>' + esc(String(raw).trim()) + '</code><span class="cat-pill" data-cat="' + info.cat + '">' + cat.emoji + " " + esc(cat.label) + "</span></p>";
    }
    html += "</div></div>";
    html += '<p class="res-text">' + fmt(res.text) + "</p>";

    if (info) {
      html += '<div class="res-what"><strong>Cosa fa</strong> ' + fmt(info.short) + "</div>";
      const out = info.example.out || [];
      const max = 6;
      let ex = '<span class="res-cmd">' + esc(info.example.cmd) + "</span>";
      out.slice(0, max).forEach(l => {
        if (l.indexOf("$ ") === 0) ex += "\n" + '<span class="res-cmd">' + esc(l.slice(2)) + "</span>";
        else ex += "\n" + esc(l === "" ? " " : l);
      });
      if (out.length > max) ex += '\n<span class="res-more">… e altre ' + (out.length - max) + " righe nella scheda</span>";
      html += '<pre class="res-example" aria-label="Esempio: comando e risultato">' + ex + "</pre>";
      html += '<div class="res-foot"><button class="btn btn-ghost btn-sm" type="button" data-open="' + esc(info.name) + '">Apri la scheda di ' + esc(info.name) + ' <span aria-hidden="true">→</span></button></div>';
    }

    box.className = "try-result " + res.status;
    box.innerHTML = html;
    box.hidden = false;
  }

  function initTry() {
    const form = $("#try-form");
    const input = $("#try-input");
    const box = $("#try-result");
    const chips = $("#try-chips");

    chips.innerHTML = TRY_CHIPS.map(c =>
      '<button class="chip-try" type="button" data-cmd="' + esc(c) + '">' + esc(c) + "</button>"
    ).join("");

    chips.addEventListener("click", e => {
      const b = e.target.closest("[data-cmd]");
      if (!b) return;
      input.value = b.dataset.cmd;
      runTry(input.value);
      input.focus();
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      runTry(input.value);
    });

    input.addEventListener("input", () => runTry(input.value));

    box.addEventListener("click", e => {
      const b = e.target.closest("[data-open]");
      if (b) openModal(b.dataset.open);
    });
  }

  /* ---------------- avvio ---------------- */

  function initTrySection() {
    initTry();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initTrySection);
  else initTrySection();
})();
