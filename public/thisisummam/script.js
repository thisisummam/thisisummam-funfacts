(() => {
  if (window.__ummamStarted) return;
  window.__ummamStarted = true;

  const STR = {
    id: {
      hint: "Ketuk buku untuk melihat fakta unik",
      next: "Lihat Fakta Unik Selanjutnya",
      share: "Bagikan",
      shared: "Tersalin!",
      shareFail: "Gagal menyalin fakta.",
      shareFooter: "Fakta unik dari thisisummam",
      preparing: "Menyiapkan fakta unik...",
      translating: "Menerjemahkan...",
      theme: "Ganti tema",
      lang: "Bahasa",
      error: "Fakta tidak dapat dimuat.",
      empty: "Tidak ada fakta yang ditemukan."
    },
    en: {
      hint: "Tap the book to discover a fun fact",
      next: "Discover the Next Fun Fact",
      share: "Share",
      shared: "Copied!",
      shareFail: "Could not copy fact.",
      shareFooter: "Fun fact from thisisummam",
      preparing: "Preparing your next fun fact...",
      translating: "Translating...",
      theme: "Toggle theme",
      lang: "Language",
      error: "Facts could not be loaded.",
      empty: "No facts were found."
    }
  };

  const KEY_THEME = "thisisummam.theme";
  const KEY_LANG = "thisisummam.lang";
  const KEY_BAG = "thisisummam.bag";
  const KEY_ID_CACHE = "thisisummam.id_cache";
  const OPEN_MS = 1150;
  const CLOSE_MS = 1150;
  const FALL_MS = 1320;
  const MAX_CACHE = 400;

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
  const hinge = document.getElementById("hinge");
  const cast = document.querySelector(".cast");
  const shareBtn = document.getElementById("share");
  const shareLabel = document.getElementById("share-label");

  if (!book || !rig || !hint || !next || !factEl || !sheet) return;

  const base = (document.currentScript && document.currentScript.src)
    ? document.currentScript.src.replace(/[^/]*$/, "")
    : new URL("thisisummam/", location.href).href;

  const clickSnd = audio(base + "click.mp3", 0.4);
  const openSnd = audio(base + "open.mp3", 0.55);
  const hoverSnd = audio(base + "hover.mp3", 0.45);

  const storedTheme = stored(KEY_THEME);
  const storedLang = stored(KEY_LANG);
  let lang = storedLang === "en" || storedLang === "id" ? storedLang : (root.lang === "en" ? "en" : "id");
  let theme = storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : (root.dataset.theme === "light" || root.classList.contains("light") ? "light" : "dark");

  // Tiap item: { en: string, id: string | null }
  let facts = [];
  let bag = null;
  let ready = false;
  let phase = "falling";
  let timer = 0;
  let token = 0;
  let currentIndex = -1;
  let currentText = "";
  let shareResetTimer = 0;
  let renderSeq = 0;
  let idCache = readCache();
  const inflight = new Map();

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
  book.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || phase !== "closed" || reduced) return;
    rig.classList.add("is-hovered");
    play(hoverSnd);
  });

  book.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || phase !== "closed" || reduced) return;
    const rect = book.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rig.style.setProperty("--tilt-x", `${(18 - ny * 14).toFixed(2)}deg`);
    rig.style.setProperty("--tilt-y", `${(-22 + nx * 18).toFixed(2)}deg`);
  });

  book.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    clearHover();
  });
  next.addEventListener("click", closeBook);
  shareBtn?.addEventListener("click", shareFact);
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
    cast?.classList.add("landed");
    if (ready) hint.classList.add("show");
  }

  function clearHover() {
    rig.classList.remove("is-hovered");
    rig.style.removeProperty("--tilt-x");
    rig.style.removeProperty("--tilt-y");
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
      if (lang === "id") prefetchIndex(peekIndex());
    } catch (err) {
      ready = false;
      hint.textContent = err && err.message === "empty" ? STR[lang].empty : STR[lang].error;
      hint.classList.add("show");
      book.setAttribute("aria-disabled", "true");
    }
  }

  function openBook() {
    if (!ready || phase !== "closed") return;
    const idx = peekIndex();
    if (idx < 0 || !facts[idx]) return;
    currentIndex = idx;
    phase = "opening";

    // Tangkap transform aktif saat hover/float supaya transisi tidak melompat
    const rigTransform = window.getComputedStyle(rig).transform;
    const hingeTransform = hinge ? window.getComputedStyle(hinge).transform : "";

    if (!reduced) {
      rig.style.transition = "none";
      rig.style.transform = rigTransform;
      if (hinge && hingeTransform && hingeTransform !== "none") {
        hinge.style.transition = "none";
        hinge.style.transform = hingeTransform;
      }
    }

    rig.classList.add("is-locked");
    clearHover();
    renderFact(idx, lang);
    play(openSnd);

    const startOpen = () => {
      if (phase !== "opening") return;
      rig.style.transition = "";
      rig.style.transform = "";
      if (hinge) {
        hinge.style.transition = "";
        hinge.style.transform = "";
      }
      body.classList.add("is-open");
      book.setAttribute("aria-expanded", "true");
    };

    if (reduced) {
      startOpen();
    } else {
      void rig.offsetWidth;
      window.requestAnimationFrame(startOpen);
    }

    after(reduced ? 0 : OPEN_MS, () => {
      if (phase !== "opening") return;
      commit();
      phase = "open";
      body.classList.add("is-ready");
      if (lang === "id") prefetchIndex(peekIndex());
    });
  }

  function closeBook() {
    if (phase !== "open") return;
    phase = "closing";
    renderSeq++;
    resetShareBtn();
    play(clickSnd);
    body.classList.remove("is-ready");
    hint.textContent = STR[lang].preparing;
    hint.classList.add("show");
    body.classList.remove("is-open");
    book.setAttribute("aria-expanded", "false");
    after(reduced ? 0 : CLOSE_MS, () => {
      if (phase !== "closing") return;
      phase = "closed";
      currentIndex = -1;
      currentText = "";
      if (shareBtn) shareBtn.disabled = true;
      rig.classList.remove("is-locked");
      factEl.textContent = "";
      factEl.classList.remove("is-translating");
      if (live) live.textContent = "";
      sheet.classList.remove("is-long");
      hint.textContent = STR[lang].hint;
      sheet.scrollTop = 0;
    });
  }

  async function renderFact(idx, targetLang) {
    const item = facts[idx];
    if (!item) return;
    const seq = ++renderSeq;

    if (targetLang === "en") {
      factEl.classList.remove("is-translating");
      currentText = item.en;
      if (shareBtn) shareBtn.disabled = false;
      present(item.en);
      if (live) live.textContent = item.en;
      return;
    }

    const immediate = item.id || idCache[idx];
    if (immediate) {
      factEl.classList.remove("is-translating");
      currentText = immediate;
      if (shareBtn) shareBtn.disabled = false;
      present(immediate);
      if (live) live.textContent = immediate;
      return;
    }

    factEl.classList.add("is-translating");
    currentText = "";
    if (shareBtn) shareBtn.disabled = true;
    present(STR.id.translating);
    const translated = await translateFact(idx);
    if (seq !== renderSeq || lang !== "id") return;
    factEl.classList.remove("is-translating");
    currentText = translated;
    if (shareBtn) shareBtn.disabled = !translated;
    present(translated);
    if (live) live.textContent = translated;
  }

  async function shareFact() {
    if (!currentText || phase !== "open") return;
    play(clickSnd);
    const copy = STR[lang];
    const url = window.location.href;
    const shareText = `"${currentText}"\n\n— ${copy.shareFooter}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "thisisummam — Random Fun Facts",
          text: shareText,
          url
        });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    const fallbackText = `${shareText}\n${url}`;
    const ok = await copyText(fallbackText);
    if (!shareBtn || !shareLabel) return;
    window.clearTimeout(shareResetTimer);
    if (ok) {
      shareBtn.classList.add("is-copied");
      shareLabel.textContent = copy.shared;
      if (live) live.textContent = copy.shared;
    } else {
      if (live) live.textContent = copy.shareFail;
    }
    shareResetTimer = window.setTimeout(resetShareBtn, 2000);
  }

  function resetShareBtn() {
    window.clearTimeout(shareResetTimer);
    if (shareBtn) shareBtn.classList.remove("is-copied");
    if (shareLabel) shareLabel.textContent = STR[lang].share;
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {}
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (err) {
      return false;
    }
  }

  function present(text) {
    factEl.textContent = text;
    const long = text.length > 220;
    sheet.classList.toggle("is-long", long);
    factEl.style.fontSize = text.length > 460 ? "0.78rem" : text.length > 300 ? "0.86rem" : "";
  }

  function prefetchIndex(idx) {
    if (idx < 0 || !facts[idx]) return;
    if (facts[idx].id || idCache[idx] || inflight.has(idx)) return;
    translateFact(idx);
  }

  function translateFact(idx) {
    const item = facts[idx];
    if (!item) return Promise.resolve("");
    if (item.id) return Promise.resolve(item.id);
    if (idCache[idx]) return Promise.resolve(idCache[idx]);
    if (inflight.has(idx)) return inflight.get(idx);

    const job = fetchTranslation(item.en)
      .then((result) => {
        if (result && result !== item.en) {
          idCache[idx] = result;
          saveCache();
        }
        return result || item.en;
      })
      .catch(() => item.en)
      .finally(() => {
        inflight.delete(idx);
      });

    inflight.set(idx, job);
    return job;
  }

  async function fetchTranslation(text) {
    // Utama: Google Translate public endpoint
    try {
      const url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&dt=t&q=" + encodeURIComponent(text);
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const joined = data[0].map((part) => (part && part[0]) ? part[0] : "").join("").trim();
          if (joined) return joined;
        }
      }
    } catch (err) {}

    // Cadangan: MyMemory API
    try {
      const url = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=en|id";
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const out = data && data.responseData && data.responseData.translatedText;
        if (typeof out === "string" && out.trim()) return out.trim();
      }
    } catch (err) {}

    return text;
  }

  function peekIndex() {
    if (!facts.length) return -1;
    const b = ensureBag();
    return b.order[b.i];
  }

  function commit() {
    const b = ensureBag();
    const shown = b.order[b.i];
    b.i += 1;
    if (b.i >= facts.length) {
      b.order = shuffle(facts.length);
      if (b.order.length > 1 && b.order[0] === shown) {
        b.order[0] = b.order[1];
        b.order[1] = shown;
      }
      b.i = 0;
    }
    saveBag(b);
  }

  function ensureBag() {
    const fp = fingerprint(facts);
    if (bag && validBag(bag, fp)) return bag;
    const saved = readBag();
    bag = validBag(saved, fp) ? saved : { fp, order: shuffle(facts.length), i: 0 };
    return bag;
  }

  function validBag(b, fp) {
    if (!b || b.fp !== fp || !Array.isArray(b.order) || b.order.length !== facts.length) return false;
    if (!Number.isInteger(b.i) || b.i < 0 || b.i >= facts.length) return false;
    const seen = new Uint8Array(facts.length);
    for (let i = 0; i < b.order.length; i++) {
      const n = b.order[i];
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

  function saveBag(b) {
    try { localStorage.setItem(KEY_BAG, JSON.stringify(b)); }
    catch (err) {}
  }

  function readCache() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY_ID_CACHE) || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function saveCache() {
    try {
      const keys = Object.keys(idCache);
      if (keys.length > MAX_CACHE) {
        const drop = keys.length - MAX_CACHE;
        for (let i = 0; i < drop; i++) delete idCache[keys[i]];
      }
      localStorage.setItem(KEY_ID_CACHE, JSON.stringify(idCache));
    } catch (err) {}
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
    const first = list[0] ? list[0].en : "";
    const last = list[n - 1] ? list[n - 1].en : "";
    const sample = first.slice(0, 64) + "|" + last.slice(-64);
    let hash = n >>> 0;
    for (let i = 0; i < sample.length; i++) hash = (Math.imul(hash, 33) + sample.charCodeAt(i)) >>> 0;
    return n + ":" + hash;
  }

  function applyTheme(nextTheme, persist) {
    theme = nextTheme === "light" ? "light" : "dark";
    if (theme === "dark") {
      delete root.dataset.theme;
      root.classList.remove("light");
    } else {
      root.dataset.theme = "light";
      root.classList.add("light");
    }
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
    if (shareLabel && !shareBtn?.classList.contains("is-copied")) shareLabel.textContent = copy.share;
    if (shareBtn) shareBtn.setAttribute("aria-label", copy.share);
    if (phase === "closed" || phase === "falling") hint.textContent = ready || phase === "falling" ? copy.hint : hint.textContent;
    if (phase === "closing") hint.textContent = copy.preparing;
    if ((phase === "open" || phase === "opening") && currentIndex >= 0) {
      renderFact(currentIndex, lang);
    } else if (ready && lang === "id") {
      prefetchIndex(peekIndex());
    }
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

  // Mendukung 1 kolom (en) maupun 2 kolom (en,id)
  function parseFacts(text) {
    const rows = [];
    let row = [];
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
      if (char === ",") {
        if (rows.length === 0 || isHeader(row[0] || "")) {
          row.push(field);
          field = "";
          continue;
        }
        // Pertahankan koma dalam kalimat untuk CSV 1 kolom
        field += char;
        continue;
      }
      if (char === "\n" || char === "\r") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        row.push(field);
        field = "";
        const en = (row[0] || "").trim();
        const id = (row[1] || "").trim() || null;
        if (en) rows.push({ en, id });
        row = [];
        continue;
      }
      field += char;
    }
    if (field.trim() || row.length) {
      row.push(field);
      const en = (row[0] || "").trim();
      const id = (row[1] || "").trim() || null;
      if (en) rows.push({ en, id });
    }
    if (rows.length > 1 && isHeader(rows[0].en)) rows.shift();
    return rows;
  }

  function isHeader(value) {
    return /^(fact|facts|text|content|fun fact|description|kalimat|fakta|quote|title|en)$/i.test(value.trim());
  }
})();