/* Preview helper, Futures only. Shows a yellow bar when the brand font did not load, so a stand-in font is never mistaken for the real one.
   Tradeify Metric (numbers) is not hosted anywhere a page can load it, so numbers fall back to Mona Sans unless it is installed. See docs/fonts.md. */
(function () {
  var FAMILY = ["Mona Sans", "MonasansVF", "Monasans"];
  function bar(text) {
    var p = document.createElement('p');
    p.id = 'hub-font-note';
    p.setAttribute('role', 'note');
    p.style.cssText = 'margin:0;padding:8px 16px;background:#3a2a00;color:#ffd27a;font:500 13px/18px Arial,sans-serif;text-align:center;position:relative;z-index:2147483000';
    p.textContent = text;
    document.body.insertBefore(p, document.body.firstChild);
  }
  function check() {
    var ok = FAMILY.some(function (f) { return document.fonts.check('600 16px "' + f + '"') && [].some.call(document.fonts, function (ff) { return ff.family.replace(/"/g, '') === f && ff.status === 'loaded'; }); });
    document.documentElement.setAttribute('data-hub-font', ok ? 'loaded' : 'missing');
    if (!ok) bar('Stand-in font: ' + FAMILY[0] + ' did not load (offline or blocked), so this preview shows a fallback font.');
  }
  if (document.fonts && document.fonts.ready) {
    var t = setTimeout(check, 4000);
    document.fonts.ready.then(function () { clearTimeout(t); setTimeout(check, 300); });
  }
})();
