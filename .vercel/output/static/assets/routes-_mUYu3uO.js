import{n as e,r as t,t as n}from"./index-CMdSArw6.js";var r=t(e()),i=`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>thisisummam — Random Fun Facts</title>
  <link rel="stylesheet" href="style.css">
  <script>
    try {
      var t = localStorage.getItem("thisisummam.theme");
      var l = localStorage.getItem("thisisummam.lang");
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
      if (l === "en" || l === "id") document.documentElement.lang = l;
    } catch (e) {}
  <\/script>
</head>
<body>
  <div class="ambient" aria-hidden="true"></div>
  <div class="veil" aria-hidden="true"></div>
  <header class="top">
    <div class="brand">
      <p class="brand-name">thisisummam</p>
      <p class="brand-tag">Random Fun Facts</p>
    </div>
    <div class="controls">
      <div class="lang" role="group" aria-label="Bahasa">
        <button type="button" id="lang-id" data-lang="id" aria-pressed="true">ID</button>
        <button type="button" id="lang-en" data-lang="en" aria-pressed="false">EN</button>
      </div>
      <button type="button" id="theme" aria-label="Ganti tema">
        <svg class="icon icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 3.2a8.8 8.8 0 1 0 5.3 14.2A8.2 8.2 0 0 1 15.5 3.2z"/></svg>
        <svg class="icon icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19"/></svg>
      </button>
    </div>
  </header>
  <main class="stage">
    <div class="book-zone">
      <div class="cast" aria-hidden="true"></div>
      <div class="scaler" id="scaler">
        <div class="rig" id="rig">
          <div class="book" id="book" role="button" tabindex="0" aria-expanded="false" aria-label="Ketuk buku untuk melihat fakta unik">
            <div class="back"></div>
            <div class="edge edge-top" aria-hidden="true"></div>
            <div class="edge edge-fore" aria-hidden="true"></div>
            <div class="edge edge-bottom" aria-hidden="true"></div>
            <div class="spine" aria-hidden="true"><span class="bands"></span></div>
            <div class="pages">
              <article class="sheet" id="sheet">
                <p class="fact" id="fact"></p>
              </article>
            </div>
            <div class="hinge" id="hinge">
              <div class="board">
                <div class="cover-front"><span class="gilt"></span></div>
                <div class="cover-in"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p class="hint" id="hint">Ketuk buku untuk melihat fakta unik</p>
    <button type="button" class="next" id="next">Lihat Fakta Unik Selanjutnya</button>
    <p class="sr" id="live" aria-live="polite"></p>
  </main>
  <script src="script.js"><\/script>
</body>
</html>
`,a=n();function o(e){return(e.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1]??``).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,``)}var s=o(i);function c(){return(0,r.useEffect)(()=>{let e=window;if(e.__ummamBoot)return;e.__ummamBoot=!0;let t=document.createElement(`script`);t.src=new URL(`thisisummam/script.js`,document.baseURI).href,t.async=!1,document.body.appendChild(t)},[]),(0,a.jsx)(`div`,{className:`ummam-root`,dangerouslySetInnerHTML:{__html:s}})}export{c as component};