(() => {
  if (window.__ummamStarted) return;
  window.__ummamStarted = true;

  const STR = {
    id: {
      hint: "Ketuk buku untuk melihat fakta unik",
      next: "Lihat Fakta Unik Selanjutnya",
      preparing: "Menyiapkan fakta unik...",
      theme: "Ganti tema",
      lang: "Bahasa",
      error: "Fakta tidak dapat dimuat.",
      empty: "Tidak ada fakta yang ditemukan."
    },
    en: {
      hint: "Tap the book to discover a fun fact",
      next: "Discover the Next Fun Fact",
      preparing: "Preparing your next fun fact...",
      theme: "Toggle theme",
      lang: "Language",
      error: "Facts could not be loaded.",
      empty: "No facts were found."
    }
  };

  const KEY_THEME = "thisisummam.theme";
  const KEY_LANG = "thisisummam.lang";
  const KEY_BAG = "thisisummam.bag";
  const OPEN_MS = 1120;
  const CLOSE_MS = 1050;
  const FALL_MS = 1320;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const body = document.body;
  const book = document.getElementById("book");
  const rig = document.getElementById("rig");
  const hint = document.getElementById("hint");
  const next = document.getElementById("next");
  const factEl = document.getElementById("fact");
  const sheet = document.getElementById("sheet");
  const live = document.getElementById("live");
  const themeBtn = document.getElementById("theme");
  const langGroup = document.querySelector(".lang");

  if (!book || !rig || !hint || !next || !factEl || !sheet) return;

  const base = (document.currentScript && document.currentScript.src)
    ? document.currentScript.src.replace(/[^/]*$/, "")
    : new URL("thisisummam/", location.href).href;

  const clickSnd = audio(base + "click.mp3", 0.4);
  const openSnd = audio(base + "open.mp3", 0.55);

  const storedTheme = stored(KEY_THEME);
  const storedLang = stored(KEY_LANG);
  let lang = storedLang === "en" || storedLang === "id" ? storedLang : (root.lang === "en" ? "en" : "id");
  let theme = storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : (root.dataset.theme === "light" ? "light" : "dark");
  let facts = [];
  let bag = null;
  let ready = false;
  let phase = "falling";
  let timer = 0;
  let token = 0;
  let pending = "";

  applyTheme(theme, false);
  applyLang(lang, false);
  if (reduced) {
    phase = "closed";
    rig.classList.add("landed");
  } else {
    window.setTimeout(land, FALL_MS);
    rig.addEventListener("animationend", (event) => {
      if (event.target === rig && event.animationName === "drop") land();
    });
  }

  book.addEventListener("click", openBook);
  book.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBook();
    }
  });
  next.addEventListener("click", closeBook);
  themeBtn?.addEventListener("click", () => {
    play(clickSnd);
    applyTheme(theme === "dark" ? "light" : "dark", true);
  });
  langGroup?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (!button || button.dataset.lang === lang) return;
    play(clickSnd);
    applyLang(button.dataset.lang, true);
  });

  loadFacts();

  function land() {
    if (phase !== "falling") return;
    phase = "closed";
    rig.classList.add("landed");
    if (ready) hint.classList.add("show");
  }

  async function loadFacts() {
    try {
      const response = await fetch(base + "fact_dataset.csv");
      if (!response.ok) throw new Error(String(response.status));
      let text = await response.text();
      if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
      facts = parseFacts(text);
      root.dataset.facts = String(facts.length);
      if (!facts.length) throw new Error("empty");
      ready = true;
      if (phase === "closed") hint.classList.add("show");
    } catch (err) {
      ready = false;
      hint.textContent = err && err.message === "empty" ? STR[lang].empty : STR[lang].error;
      hint.classList.add("show");
      book.setAttribute("aria-disabled", "true");
    }
  }

  function openBook() {
    if (!ready || phase !== "closed") return;
    pending = peek();
    if (!pending) return;
    phase = "opening";
    rig.classList.add("is-locked");
    present(pending);
    play(openSnd);
    body.classList.add("is-open");
    book.setAttribute("aria-expanded", "true");
    after(reduced ? 0 : OPEN_MS, () => {
      if (phase !== "opening") return;
      commit();
      phase = "open";
      body.classList.add("is-ready");
      if (live) live.textContent = pending;
    });
  }

  function closeBook() {
    if (phase !== "open") return;
    phase = "closing";
    play(clickSnd);
    body.classList.remove("is-ready");
    hint.textContent = STR[lang].preparing;
    hint.classList.add("show");
    body.classList.remove("is-open");
    book.setAttribute("aria-expanded", "false");
    after(reduced ? 0 : CLOSE_MS, () => {
      if (phase !== "closing") return;
      phase = "closed";
      rig.classList.remove("is-locked");
      factEl.textContent = "";
      if (live) live.textContent = "";
      sheet.classList.remove("is-long");
      hint.textContent = STR[lang].hint;
      sheet.scrollTop = 0;
    });
  }

  function present(text) {
    factEl.textContent = text;
    const long = text.length > 220;
    sheet.classList.toggle("is-long", long);
    factEl.style.fontSize = text.length > 460 ? "0.78rem" : text.length > 300 ? "0.86rem" : "";
  }

  function peek() {
    const bag = ensureBag();
    return facts[bag.order[bag.i]] || "";
  }

  function commit() {
    const bag = ensureBag();
    const shown = bag.order[bag.i];
    bag.i += 1;
    if (bag.i >= facts.length) {
      bag.order = shuffle(facts.length);
      if (bag.order.length > 1 && bag.order[0] === shown) {
        bag.order[0] = bag.order[1];
        bag.order[1] = shown;
      }
      bag.i = 0;
    }
    saveBag(bag);
  }

  function ensureBag() {
    const fp = fingerprint(facts);
    if (bag && validBag(bag, fp)) return bag;
    const saved = readBag();
    bag = validBag(saved, fp) ? saved : { fp, order: shuffle(facts.length), i: 0 };
    return bag;
  }

  function validBag(bag, fp) {
    if (!bag || bag.fp !== fp || !Array.isArray(bag.order) || bag.order.length !== facts.length) return false;
    if (!Number.isInteger(bag.i) || bag.i < 0 || bag.i >= facts.length) return false;
    const seen = new Uint8Array(facts.length);
    for (let i = 0; i < bag.order.length; i++) {
      const n = bag.order[i];
      if (!Number.isInteger(n) || n < 0 || n >= facts.length || seen[n]) return false;
      seen[n] = 1;
    }
    return true;
  }

  function stored(key) {
    try { return localStorage.getItem(key); }
    catch (err) { return null; }
  }

  function readBag() {
    try { return JSON.parse(localStorage.getItem(KEY_BAG) || ""); }
    catch (err) { return null; }
  }

  function saveBag(bag) {
    try { localStorage.setItem(KEY_BAG, JSON.stringify(bag)); }
    catch (err) {}
  }

  function shuffle(size) {
    const order = new Array(size);
    for (let i = 0; i < size; i++) order[i] = i;
    for (let i = size - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const swap = order[i];
      order[i] = order[j];
      order[j] = swap;
    }
    return order;
  }

  function fingerprint(list) {
    const n = list.length;
    const sample = (list[0] || "").slice(0, 64) + "|" + (list[n - 1] || "").slice(-64);
    let hash = n >>> 0;
    for (let i = 0; i < sample.length; i++) hash = (Math.imul(hash, 33) + sample.charCodeAt(i)) >>> 0;
    return n + ":" + hash;
  }

  function applyTheme(nextTheme, persist) {
    theme = nextTheme === "light" ? "light" : "dark";
    if (theme === "dark") delete root.dataset.theme;
    else root.dataset.theme = "light";
    if (themeBtn) themeBtn.setAttribute("aria-label", STR[lang].theme);
    if (persist) {
      try { localStorage.setItem(KEY_THEME, theme); }
      catch (err) {}
    }
  }

  function applyLang(nextLang, persist) {
    lang = nextLang === "en" ? "en" : "id";
    root.lang = lang;
    const copy = STR[lang];
    if (langGroup) langGroup.setAttribute("aria-label", copy.lang);
    document.getElementById("lang-id")?.setAttribute("aria-pressed", lang === "id" ? "true" : "false");
    document.getElementById("lang-en")?.setAttribute("aria-pressed", lang === "en" ? "true" : "false");
    if (themeBtn) themeBtn.setAttribute("aria-label", copy.theme);
    book.setAttribute("aria-label", copy.hint);
    next.textContent = copy.next;
    if (phase === "closed" || phase === "falling") hint.textContent = ready || phase === "falling" ? copy.hint : hint.textContent;
    if (phase === "closing") hint.textContent = copy.preparing;
    if (persist) {
      try { localStorage.setItem(KEY_LANG, lang); }
      catch (err) {}
    }
  }

  function after(ms, fn) {
    const id = ++token;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (id === token) fn();
    }, ms);
  }

  function audio(src, volume) {
    try {
      const node = new Audio(src);
      node.preload = "auto";
      node.volume = volume;
      return node;
    } catch (err) {
      return null;
    }
  }

  function play(node) {
    if (!node) return;
    try {
      node.currentTime = 0;
      const pendingPlay = node.play();
      if (pendingPlay) pendingPlay.catch(() => {});
    } catch (err) {}
  }

  function parseFacts(text) {
    const rows = [];
    let field = "";
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (quoted) {
        if (char === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else quoted = false;
        } else field += char;
        continue;
      }
      if (char === '"') { quoted = true; continue; }
      if (char === "\n" || char === "\r") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        push(field);
        field = "";
        continue;
      }
      field += char;
    }
    push(field);
    if (rows.length > 1 && isHeader(rows[0])) rows.shift();
    return rows;

    function push(value) {
      if (value.trim()) rows.push(value);
    }
  }

  function isHeader(value) {
    return /^(fact|facts|text|content|fun fact|description|kalimat|fakta|quote|title)$/i.test(value.trim());
  }
})();
