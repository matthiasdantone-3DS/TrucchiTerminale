/* ============================================================
   Trucchi Terminale — logica dell'app
   Ricerca, filtro per categoria, schede dettaglio con tab,
   copia comando, animazioni del terminalino e avvio.
   Il blocco "Prova tu" è in js/try.js. Nessuna dipendenza esterna.
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const CAT_BY_ID = {};
  CATEGORIES.forEach(c => { CAT_BY_ID[c.id] = c; });
  const BY_NAME = {};
  COMMANDS.forEach(c => { BY_NAME[c.name] = c; });

  const PROMPT = { user: "matthias@buonarroti", path: "~/progetti" };

  /* ---------------- utilità ---------------- */

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  /* Trasforma i `frammenti` in <code>frammenti</code>, dopo aver messo al sicuro l'HTML */
  function fmt(text) {
    return esc(text).replace(/`([^`]+)`/g, "<code>$1</code>");
  }
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function catOf(cmd) {
    return CAT_BY_ID[cmd.cat] || { label: cmd.cat, emoji: "" };
  }
  const sleep = ms => new Promise(res => setTimeout(res, ms));

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* proviamo il metodo classico */ }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch (e) {
      return false;
    }
  }

  async function handleCopy(btn, text) {
    const original = btn.dataset.label || btn.textContent.trim();
    btn.dataset.label = original;
    const ok = await copyText(text);
    btn.textContent = ok ? "Copiato ✓" : "Copia non riuscita";
    btn.classList.toggle("copied", ok);
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("copied");
    }, 1600);
  }

  /* ---------------- terminalino animato ---------------- */

  function makePromptLine(user, path) {
    const line = document.createElement("div");
    line.className = "term-line";
    const u = document.createElement("span"); u.className = "prompt-user"; u.textContent = user;
    const c = document.createElement("span"); c.className = "prompt-sign"; c.textContent = ":";
    const p = document.createElement("span"); p.className = "prompt-path"; p.textContent = path;
    const s = document.createElement("span"); s.className = "prompt-sign"; s.textContent = "$ ";
    line.append(u, c, p, s);
    return line;
  }

  function outNode(text) {
    if (text.indexOf("$ ") === 0) {
      const div = document.createElement("div");
      div.className = "term-line";
      const s = document.createElement("span"); s.className = "prompt-sign"; s.textContent = "$ ";
      const c = document.createElement("span"); c.className = "prompt-cmd"; c.textContent = text.slice(2);
      div.append(s, c);
      return div;
    }
    const d = document.createElement("div");
    d.className = "out-line";
    d.textContent = text === "" ? "\u00a0" : text;
    return d;
  }

  function noteNode(note) {
    const d = document.createElement("div");
    d.className = "out-note";
    d.textContent = "// " + String(note).replace(/`/g, "");
    return d;
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /*
   * playTerminal: scrive il comando carattere per carattere, poi fa
   * comparire le righe di output. Ogni chiamata annulla l'animazione
   * precedente sullo stesso elemento.
   */
  async function playTerminal(el, cmd, out, opts) {
    opts = opts || {};
    const promptUser = opts.prompt || PROMPT.user;
    const promptPath = opts.path || PROMPT.path;
    const job = { cancelled: false };
    if (el._job) el._job.cancelled = true;
    el._job = job;

    el.textContent = "";
    el.scrollTop = 0;

    const line = makePromptLine(promptUser, promptPath);
    const typed = document.createElement("span");
    typed.className = "prompt-cmd";
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    line.append(typed, cursor);
    el.appendChild(line);

    if (reducedMotion()) {
      cursor.remove();
      typed.textContent = cmd;
      (out || []).forEach(l => el.appendChild(outNode(l)));
      if (opts.note) el.appendChild(noteNode(opts.note));
      return;
    }

    await sleep(opts.startDelay == null ? 300 : opts.startDelay);
    if (job.cancelled) return;

    for (let i = 0; i < cmd.length; i++) {
      typed.textContent += cmd[i];
      await sleep(opts.speed || 32);
      if (job.cancelled) return;
    }
    await sleep(opts.think == null ? 340 : opts.think);
    if (job.cancelled) return;
    cursor.remove();

    const lines = out || [];
    const lineDelay = opts.lineDelay == null ? 60 : opts.lineDelay;
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i];
      el.appendChild(outNode(l));
      el.scrollTop = el.scrollHeight;
      if (l.indexOf("$ ") !== 0 && lines.length <= 14) await sleep(lineDelay);
      if (job.cancelled) return;
    }

    if (opts.note) {
      el.appendChild(noteNode(opts.note));
      el.scrollTop = el.scrollHeight;
    }

    /* prompt finale, come in un terminale vero */
    const end = makePromptLine(promptUser, promptPath);
    const c2 = document.createElement("span");
    c2.className = "cursor";
    end.appendChild(c2);
    el.appendChild(end);
    el.scrollTop = el.scrollHeight;
  }

  function renderStatic(el, cmd, out) {
    el.textContent = "";
    const line = makePromptLine(PROMPT.user, PROMPT.path);
    const c = document.createElement("span");
    c.className = "prompt-cmd";
    c.textContent = cmd;
    line.appendChild(c);
    el.appendChild(line);
    (out || []).forEach(l => el.appendChild(outNode(l)));
  }

  async function runHero() {
    const el = $("#hero-term");
    if (!el) return;
    if (reducedMotion()) {
      renderStatic(el, HERO_DEMOS[0].cmd, HERO_DEMOS[0].out);
      return;
    }
    let i = 0;
    /* piccolo ritardo iniziale, poi il ciclo continua all'infinito */
    await sleep(500);
    for (;;) {
      const d = HERO_DEMOS[i % HERO_DEMOS.length];
      i++;
      await playTerminal(el, d.cmd, d.out, { startDelay: 350, speed: 58, think: 480, lineDelay: 150 });
      await sleep(3200);
    }
  }

  /* ---------------- ricerca e filtri ---------------- */

  const state = { q: "", cat: "all" };

  const STOP = new Set([
    "che", "per", "con", "del", "della", "dei", "degli", "delle", "come", "cosa", "fare", "sono",
    "gli", "una", "uno", "nel", "nella", "sul", "sulla", "tra", "fra", "non", "piu", "senza",
    "quel", "quella", "questo", "questa", "quando", "dove", "da", "di", "a", "il", "lo", "la",
    "le", "i", "e", "o", "un", "in", "su", "al", "alla", "mi", "si", "ti", "ci", "ne", "ho",
    "hai", "ha", "essere", "avere", "serve", "usare", "voglio", "devo", "posso", "faccio",
    "facendo", "ottenere", "posizione"
  ]);

  function searchIndex(cmd) {
    if (!cmd._idx) {
      const cat = catOf(cmd);
      cmd._idx = {
        name: norm(cmd.name),
        tags: norm(cmd.tags.join(" ")),
        short: norm(cmd.short),
        cat: norm(cat.label + " " + cat.id)
      };
    }
    return cmd._idx;
  }

  function scoreCmd(cmd, words) {
    const idx = searchIndex(cmd);
    let score = 0;
    let matched = 0;
    words.forEach(w => {
      let s = 0;
      if (idx.name === w) s += 30;
      else if (idx.name.indexOf(w) === 0) s += 18;
      else if (idx.name.indexOf(w) > 0) s += 8;
      if (idx.tags.indexOf(w) >= 0) s += 10;
      if (idx.short.indexOf(w) >= 0) s += 6;
      if (idx.cat.indexOf(w) >= 0) s += 4;
      if (s > 0) matched++;
      score += s;
    });
    return { score, matched };
  }

  function filterCommands() {
    const q = norm(state.q).trim();
    const words = q ? q.split(/\s+/).filter(Boolean) : [];
    let list = COMMANDS.slice();
    if (state.cat !== "all") list = list.filter(c => c.cat === state.cat);
    if (!words.length) return list;

    const content = words.filter(w => w.length > 2 && !STOP.has(w));
    const use = content.length ? content : words;

    const all = [];
    list.forEach(c => {
      const r = scoreCmd(c, use);
      if (r.matched === use.length) all.push({ c, score: r.score });
    });
    if (all.length) {
      all.sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name));
      return all.map(x => x.c);
    }
    /* nessuno contiene tutte le parole: teniamo quelli che ne contengono almeno una */
    const some = [];
    list.forEach(c => {
      const r = scoreCmd(c, use);
      if (r.matched > 0) some.push({ c, score: r.score });
    });
    some.sort((a, b) => b.score - a.score || a.c.name.localeCompare(b.c.name));
    return some.map(x => x.c);
  }

  function renderChips() {
    const wrap = $("#chips");
    const counts = {};
    COMMANDS.forEach(c => { counts[c.cat] = (counts[c.cat] || 0) + 1; });
    const items = [{ id: "all", label: "Tutti", emoji: "✳️", n: COMMANDS.length }].concat(
      CATEGORIES.map(c => ({ id: c.id, label: c.label, emoji: c.emoji, n: counts[c.id] || 0 }))
    );
    wrap.innerHTML = items.map(it =>
      '<button class="chip" type="button" data-cat="' + it.id + '" aria-pressed="' + (state.cat === it.id) + '">' +
      '<span aria-hidden="true">' + it.emoji + "</span> " + esc(it.label) +
      ' <span class="chip-count">' + it.n + "</span></button>"
    ).join("");
  }

  function renderGrid() {
    const list = filterCommands();
    const grid = $("#grid");
    grid.innerHTML = list.map((c, i) => {
      const cat = catOf(c);
      return '<article class="card" data-cat="' + c.cat + '" style="animation-delay:' + Math.min(i * 16, 200) + 'ms">' +
        '<div class="card-top">' +
          '<button class="card-title" type="button" data-open="' + esc(c.name) + '" aria-label="Apri la scheda del comando ' + esc(c.name) + '"><span class="dollar">$</span> ' + esc(c.name) + "</button>" +
          '<span class="cat-tag">' + cat.emoji + " " + esc(cat.label) + "</span>" +
        "</div>" +
        '<p class="card-short">' + esc(c.short) + "</p>" +
        '<div class="card-foot">' +
          '<button class="btn btn-ghost btn-sm copy-btn" type="button" data-copy="' + esc(c.example.cmd) + '" aria-label="Copia il comando di esempio di ' + esc(c.name) + '">Copia comando</button>' +
          '<button class="btn btn-link btn-sm" type="button" data-open="' + esc(c.name) + '">Dettagli <span aria-hidden="true">→</span></button>' +
        "</div>" +
      "</article>";
    }).join("");

    const total = COMMANDS.length;
    let txt = "<strong>" + list.length + "</strong> " + (list.length === 1 ? "comando" : "comandi");
    if (list.length !== total) txt += " su " + total;
    if (state.cat !== "all") txt += " · categoria: <strong>" + esc(catOf({ cat: state.cat }).label) + "</strong>";
    if (state.q.trim()) txt += " · ricerca: <strong>«" + esc(state.q.trim()) + "»</strong>";
    $("#count").innerHTML = txt;

    const empty = list.length === 0;
    $("#empty").hidden = !empty;
    grid.hidden = empty;
    if (empty) {
      const q = state.q.trim();
      $("#empty-text").textContent = q
        ? "Nessun comando corrisponde a «" + q + "». Prova con un'altra parola, per esempio «file», «rete» o «cowsay»."
        : "In questa categoria non c'è nessun comando.";
    }
    $("#search-clear").hidden = !state.q;
  }

  function resetFilters() {
    state.q = "";
    state.cat = "all";
    $("#search").value = "";
    renderChips();
    renderGrid();
  }

  /* ---------------- scheda dettaglio (modale) ---------------- */

  const TABS = ["esempio", "opzioni", "errori"];
  let current = null;
  let lastFocus = null;
  const modal = $("#modal");

  function selectTab(id) {
    TABS.forEach(t => {
      const tab = $("#tab-" + t);
      const panel = $("#panel-" + t);
      const on = t === id;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      panel.hidden = !on;
    });
  }

  function replay() {
    if (!current) return;
    playTerminal($("#detail-term"), current.example.cmd, current.example.out, {
      startDelay: 260,
      speed: 30,
      think: 360,
      lineDelay: 55,
      note: current.example.note
    });
  }

  function openModal(name) {
    const cmd = BY_NAME[name];
    if (!cmd) return;
    current = cmd;
    const cat = catOf(cmd);

    const panel = $(".modal-panel", modal);
    panel.dataset.cat = cmd.cat;

    const catEl = $("#modal-cat");
    catEl.dataset.cat = cmd.cat;
    catEl.textContent = cat.emoji + " " + cat.label;

    $("#modal-title").innerHTML = '<span class="dollar">$</span> ' + esc(cmd.name);
    $("#modal-short").textContent = cmd.short;
    $("#modal-syntax").textContent = cmd.syntax;
    $("#modal-options").innerHTML = cmd.options.map(o =>
      "<li><code>" + esc(o[0]) + "</code><span>" + fmt(o[1]) + "</span></li>"
    ).join("");
    $("#modal-errors").innerHTML = fmt(cmd.errors);
    $("#copy-note").textContent = "";
    $("#detail-term-title").textContent = PROMPT.user + ": " + PROMPT.path;

    const copyBtn = $("#copy-example");
    copyBtn.textContent = "Copia il comando";
    copyBtn.classList.remove("copied");
    clearTimeout(copyBtn._t);

    if (modal.hidden) {
      lastFocus = document.activeElement;
      modal.hidden = false;
      document.body.classList.add("modal-open");
    }
    selectTab("esempio");
    replay();
    const panelEl = panel;
    panelEl.scrollTop = 0;
    $("#modal-close").focus({ preventScroll: true });
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    const el = $("#detail-term");
    if (el && el._job) el._job.cancelled = true;
    current = null;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    lastFocus = null;
  }

  function initModal() {
    modal.addEventListener("click", e => {
      if (e.target.closest("[data-close]")) closeModal();
    });

    $$(".tab", modal).forEach((tab, idx) => {
      tab.addEventListener("click", () => selectTab(TABS[idx]));
      tab.addEventListener("keydown", e => {
        const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
        if (keys.indexOf(e.key) < 0) return;
        e.preventDefault();
        let n = idx;
        if (e.key === "ArrowRight") n = (idx + 1) % TABS.length;
        if (e.key === "ArrowLeft") n = (idx - 1 + TABS.length) % TABS.length;
        if (e.key === "Home") n = 0;
        if (e.key === "End") n = TABS.length - 1;
        selectTab(TABS[n]);
        $("#tab-" + TABS[n]).focus();
      });
    });

    document.addEventListener("keydown", e => {
      if (modal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        const focusable = $$("button, [href], input, [tabindex]:not([tabindex='-1'])", modal)
          .filter(el => !el.disabled && el.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    $("#replay").addEventListener("click", replay);

    $("#copy-example").addEventListener("click", async () => {
      if (!current) return;
      const btn = $("#copy-example");
      const note = $("#copy-note");
      const ok = await copyText(current.example.cmd);
      if (ok) {
        btn.textContent = "Copiato ✓";
        btn.classList.add("copied");
        note.textContent = "Comando copiato negli appunti.";
      } else {
        note.textContent = "Copia non riuscita: seleziona il comando e copialo a mano.";
      }
      clearTimeout(btn._t);
      btn._t = setTimeout(() => {
        btn.textContent = "Copia il comando";
        btn.classList.remove("copied");
        note.textContent = "";
      }, 2400);
    });

    $("#modal-copy-syntax").addEventListener("click", function () {
      if (current) handleCopy(this, current.syntax);
    });
  }

  /* ---------------- avvio ---------------- */

  /* funzioni condivise con js/try.js (blocco "Prova tu") */
  window.TT = { esc, fmt, catOf, sleep, copyText, handleCopy, openModal };

  function initMain() {
    $("#stat-commands").textContent = String(COMMANDS.length);
    $("#stat-cats").textContent = String(CATEGORIES.length);

    renderChips();
    renderGrid();

    const search = $("#search");
    search.addEventListener("input", () => {
      state.q = search.value;
      renderGrid();
    });
    $("#search-clear").addEventListener("click", () => {
      state.q = "";
      search.value = "";
      renderGrid();
      search.focus();
    });
    $("#chips").addEventListener("click", e => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat;
      renderChips();
      renderGrid();
    });
    $("#grid").addEventListener("click", e => {
      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) { handleCopy(copyBtn, copyBtn.dataset.copy); return; }
      const openBtn = e.target.closest("[data-open]");
      if (openBtn) { openModal(openBtn.dataset.open); return; }
      const card = e.target.closest(".card");
      if (card) openModal($(".card-title", card).dataset.open);
    });
    $("#empty-reset").addEventListener("click", resetFilters);

    initModal();
    runHero();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initMain);
  else initMain();
})();
