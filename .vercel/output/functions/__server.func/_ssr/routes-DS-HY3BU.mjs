import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import "./router-CSM_hcqX.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-DS-HY3BU.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function bodyMarkup(html) {
	return (html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? "").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
}
var markup = bodyMarkup("<!DOCTYPE html>\n<html lang=\"id\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>thisisummam — Random Fun Facts</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n  <script>\n    try {\n      var t = localStorage.getItem(\"thisisummam.theme\");\n      var l = localStorage.getItem(\"thisisummam.lang\");\n      if (t === \"light\" || t === \"dark\") document.documentElement.dataset.theme = t;\n      if (l === \"en\" || l === \"id\") document.documentElement.lang = l;\n    } catch (e) {}\n  <\/script>\n</head>\n<body>\n  <div class=\"ambient\" aria-hidden=\"true\"></div>\n  <div class=\"veil\" aria-hidden=\"true\"></div>\n  <header class=\"top\">\n    <div class=\"brand\">\n      <p class=\"brand-name\">thisisummam</p>\n      <p class=\"brand-tag\">Random Fun Facts</p>\n    </div>\n    <div class=\"controls\">\n      <div class=\"lang\" role=\"group\" aria-label=\"Bahasa\">\n        <button type=\"button\" id=\"lang-id\" data-lang=\"id\" aria-pressed=\"true\">ID</button>\n        <button type=\"button\" id=\"lang-en\" data-lang=\"en\" aria-pressed=\"false\">EN</button>\n      </div>\n      <button type=\"button\" id=\"theme\" aria-label=\"Ganti tema\">\n        <svg class=\"icon icon-moon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M15.5 3.2a8.8 8.8 0 1 0 5.3 14.2A8.2 8.2 0 0 1 15.5 3.2z\"/></svg>\n        <svg class=\"icon icon-sun\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19\"/></svg>\n      </button>\n    </div>\n  </header>\n  <main class=\"stage\">\n    <div class=\"book-zone\">\n      <div class=\"cast\" aria-hidden=\"true\"></div>\n      <div class=\"scaler\" id=\"scaler\">\n        <div class=\"rig\" id=\"rig\">\n          <div class=\"book\" id=\"book\" role=\"button\" tabindex=\"0\" aria-expanded=\"false\" aria-label=\"Ketuk buku untuk melihat fakta unik\">\n            <div class=\"back\"></div>\n            <div class=\"edge edge-top\" aria-hidden=\"true\"></div>\n            <div class=\"edge edge-fore\" aria-hidden=\"true\"></div>\n            <div class=\"edge edge-bottom\" aria-hidden=\"true\"></div>\n            <div class=\"spine\" aria-hidden=\"true\"><span class=\"bands\"></span></div>\n            <div class=\"pages\">\n              <article class=\"sheet\" id=\"sheet\">\n                <p class=\"fact\" id=\"fact\"></p>\n              </article>\n            </div>\n            <div class=\"hinge\" id=\"hinge\">\n              <div class=\"board\">\n                <div class=\"cover-front\"><span class=\"gilt\"></span></div>\n                <div class=\"cover-in\"></div>\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    <p class=\"hint\" id=\"hint\">Ketuk buku untuk melihat fakta unik</p>\n    <button type=\"button\" class=\"next\" id=\"next\">Lihat Fakta Unik Selanjutnya</button>\n    <p class=\"sr\" id=\"live\" aria-live=\"polite\"></p>\n  </main>\n  <script src=\"script.js\"><\/script>\n</body>\n</html>\n");
function Home() {
	(0, import_react.useEffect)(() => {
		const host = window;
		if (host.__ummamBoot) return;
		host.__ummamBoot = true;
		const script = document.createElement("script");
		script.src = new URL("thisisummam/script.js", document.baseURI).href;
		script.async = false;
		document.body.appendChild(script);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ummam-root",
		dangerouslySetInnerHTML: { __html: markup }
	});
}
export { Home as component };
