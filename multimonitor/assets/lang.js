// Pages with one <section class="lang" id="en|pl|de|es"> per language show only one:
// the one in the address (#pl), else the one picked last time, else the browser's, else English.
// Without JavaScript every section stays visible, one under another.
(function () {
  var sections = document.querySelectorAll("section.lang");
  if (!sections.length) return;
  var codes = Array.prototype.map.call(sections, function (s) { return s.id; });
  function stored() { try { return localStorage.getItem("mmLang"); } catch (e) { return null; } }
  function remember(code) { try { localStorage.setItem("mmLang", code); } catch (e) { /* private mode: nothing to keep */ } }
  function pick() {
    var fromHash = location.hash.slice(1);
    if (codes.indexOf(fromHash) >= 0) return fromHash;
    var last = stored();
    if (codes.indexOf(last) >= 0) return last;
    var browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return codes.indexOf(browser) >= 0 ? browser : "en";
  }
  function show() {
    var code = pick();
    remember(code);
    document.documentElement.lang = code;
    sections.forEach(function (s) { s.hidden = s.id !== code; });
    document.querySelectorAll("header.top nav a[hreflang]").forEach(function (a) {
      if (a.getAttribute("hreflang") === code) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }
  show();
  // The language anchor (#pl) is not a place on the page: start at the top, with the header in view.
  if (location.hash) window.addEventListener("load", function () { setTimeout(function () { window.scrollTo(0, 0); }, 0); });
  window.addEventListener("hashchange", function () { show(); window.scrollTo(0, 0); });
})();
