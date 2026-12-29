/* Tradeify Perps: the live site's interactions, without its React runtime. Perps only.
   Rebuilt from the production code on https://www.tradeifyperps.co (read 2026-12-29):
   - Glow buttons (GlowButton + usePointerLight): the edge light follows the pointer on a stiff spring,
     waits 1 s after the pointer leaves, then glides back to 4 px inside the right edge. The halo fades
     as the light nears the middle. Touch and reduced motion: no tracking.
   - Pricing: the rule toggles slide their pill and update every card's price and rows; the cards flip
     to their Funded side on the same spring as live; the dashed labels open a tip above them on click.
   - Header: the mobile menu opens and closes.
   - Markets: the card hands play their entrance when they scroll into view; "View all assets" opens the list.
   Prices come from the pricing section's data-list-prices (full list prices, a snapshot). No sale prices. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- A small spring, like motion's spring() ---------- */
  function Spring(value, onChange) { this.v = value; this.vel = 0; this.target = value; this.cfg = null; this.on = onChange; this.raf = 0; }
  Spring.prototype.jump = function (v) { cancelAnimationFrame(this.raf); this.raf = 0; this.v = this.target = v; this.vel = 0; this.on(v); };
  Spring.prototype.to = function (target, cfg) {
    this.target = target; this.cfg = cfg;
    if (reduced.matches) return this.jump(target);
    if (this.raf) return;
    var self = this, last = performance.now();
    function step(now) {
      var dt = Math.min(0.064, (now - last) / 1000); last = now;
      var k = self.cfg.stiffness, c = self.cfg.damping, m = self.cfg.mass || 1, n = Math.max(1, Math.ceil(dt / 0.001)), h = dt / n;
      for (var i = 0; i < n; i++) { var a = (-k * (self.v - self.target) - c * self.vel) / m; self.vel += a * h; self.v += self.vel * h; }
      var rd = self.cfg.restDelta || 0.01, rs = self.cfg.restSpeed || 0.05;
      if (Math.abs(self.v - self.target) < rd && Math.abs(self.vel) < rs) { self.v = self.target; self.vel = 0; self.raf = 0; self.on(self.v); return; }
      self.on(self.v); self.raf = requestAnimationFrame(step);
    }
    this.raf = requestAnimationFrame(step);
  };
  // The live site's spring presets (motion.ts): follow, settle (0.5 s, no bounce), glow fade, card flip, toggle pill.
  var FOLLOW = { stiffness: 10000, damping: 200, restDelta: 0.05, restSpeed: 1 };
  var SETTLE = { stiffness: 157.9, damping: 25.1, restDelta: 0.05, restSpeed: 1 };
  var FADE = { stiffness: 400, damping: 40, restDelta: 0.001, restSpeed: 0.01 };
  var FLIP = { stiffness: 128, damping: 21.25, mass: 1.65, restDelta: 0.08, restSpeed: 0.6 };
  var PILL = { stiffness: 322, damping: 28.7, restDelta: 0.1, restSpeed: 1 };

  /* ---------- Glow buttons ---------- */
  function glow(el) {
    if (el.__hub) return; el.__hub = 1;
    var lights = el.querySelectorAll('.button-tradeify-border-light, .button-tradeify-shine');
    var halo = el.querySelector('.button-tradeify-halo');
    var disabled = el.hasAttribute('data-disabled');
    var rest = Math.max(0, el.getBoundingClientRect().width / 2 - 4), inside = false, timer = 0;
    var fade = new Spring(1, function (v) { if (halo) halo.style.setProperty('--glow-fade', v); });
    var x = new Spring(rest, function (v) {
      var k = Math.max(-rest, Math.min(rest, v));
      for (var i = 0; i < lights.length; i++) lights[i].style.transform = 'translateX(' + k + 'px)';
      var m = Math.min(1, Math.max(0, (Math.abs(k) / Math.max(1, rest) - 0.4) / 0.5));
      fade.to(m * m * (3 - 2 * m), FADE);
    });
    x.jump(rest);
    function move(e) {
      if (e.pointerType === 'touch' || reduced.matches || disabled) return;
      inside = true; clearTimeout(timer);
      var r = el.getBoundingClientRect();
      x.to(e.clientX - r.left - r.width / 2, FOLLOW);
    }
    el.addEventListener('pointerenter', move);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', function () {
      inside = false; clearTimeout(timer);
      if (reduced.matches || disabled) return;
      timer = setTimeout(function () { x.to(rest, SETTLE); }, 1000);
    });
    el.addEventListener('pointercancel', function () { inside = false; clearTimeout(timer); x.jump(rest); });
    new ResizeObserver(function () {
      rest = Math.max(0, el.getBoundingClientRect().width / 2 - 4);
      if (!inside) { clearTimeout(timer); x.jump(rest); fade.jump(1); }
    }).observe(el);
  }

  /* ---------- Pricing ---------- */
  var TIPS = {
    'profit split': ['About the profit split', ['Request payouts of 80% of your profit. Another 10% goes into your Live Fund, toward a live account.']],
    'leverage': ['About leverage', ['Leverage is set per instrument, from 2× up to 40×. Your total exposure is capped at 40× your balance.', 'Choosing no daily loss limit halves your leverage for the account.']],
    'daily loss': ['About the daily loss limit', ['Balance-based, so only realised losses count toward it.', 'Choosing no daily loss limit halves your leverage for the account.']],
    'consistency': ['About consistency', ['Only in evaluation. Add a 50% consistency rule to lower the price, or trade without one.']],
    'trading fees': ['About Pro', ['Pro cuts your trading fees in evaluation and funded: half on digital assets, a quarter on everything else. It costs 10% of the list price on top. Discount codes don\'t apply to the add-on.']],
    'live fund': ['About the Live Fund', ['We add 10% of every payout to your Live Fund, from our share. From $3,000 in the Live Fund, you can take it live on a $100k account whenever you want.']]
  };
  function tipFor(label) {
    label = label.toLowerCase();
    for (var k in TIPS) if (label.indexOf(k) >= 0) return TIPS[k];
    return null;
  }
  var openTip = null;
  function closeTip(returnFocus) {
    if (!openTip) return;
    var t = openTip; openTip = null;
    t.btn.setAttribute('aria-expanded', 'false'); t.btn.removeAttribute('data-popup-open');
    var d = t.pop.firstChild;
    if (reduced.matches) t.pop.remove();
    else { d.setAttribute('data-ending-style', ''); setTimeout(function () { t.pop.remove(); }, 160); }
    if (returnFocus) t.btn.focus();
  }
  function placeTip(btn, pop) {
    var b = btn.getBoundingClientRect(), d = pop.firstChild, w = d.offsetWidth, h = d.offsetHeight, vw = document.documentElement.clientWidth;
    var side = b.top - h - 8 >= 8 ? 'top' : 'bottom';
    var left = Math.max(8, Math.min(b.left, vw - w - 8));
    var top = side === 'top' ? b.top - h - 8 : b.bottom + 8;
    pop.style.transform = 'translate(' + Math.round(left + scrollX) + 'px,' + Math.round(top + scrollY) + 'px)';
    pop.setAttribute('data-side', side); d.setAttribute('data-side', side);
    d.style.setProperty('--transform-origin', (b.left - left) + 'px ' + (side === 'top' ? 'calc(100% + 8px)' : '-8px'));
  }
  function toggleTip(btn) {
    if (openTip && openTip.btn === btn) return closeTip(false);
    closeTip(false);
    var tip = tipFor(btn.textContent); if (!tip) return;
    var id = 'hub-tip-' + Math.random().toString(36).slice(2, 8);
    var pop = document.createElement('div');
    pop.className = 'z-50'; pop.setAttribute('role', 'presentation');
    pop.style.cssText = 'position:absolute;top:0;left:0';
    pop.innerHTML = '<div role="dialog" tabindex="-1" aria-labelledby="' + id + '-t" class="z-50 w-max max-w-[min(28em,calc(100vw-2rem))] rounded-xl bg-background-elevated px-4 py-3 text-copy-16 text-foreground-primary shadow-tip-spotlight origin-(--transform-origin) outline-none transition-[opacity,scale] duration-small ease-out data-ending-style:duration-small-exit data-starting-style:scale-[0.97] data-starting-style:opacity-0 data-ending-style:scale-[0.97] data-ending-style:opacity-0 motion-reduce:data-starting-style:scale-100 motion-reduce:data-ending-style:scale-100" data-starting-style=""><h2 id="' + id + '-t" class="sr-only"></h2><div class="flex flex-col gap-2"></div></div>';
    pop.querySelector('h2').textContent = tip[0];
    var body = pop.querySelector('.flex');
    tip[1].forEach(function (p) { var el = document.createElement('p'); el.textContent = p; body.appendChild(el); });
    document.body.appendChild(pop);
    placeTip(btn, pop);
    btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('data-popup-open', '');
    openTip = { btn: btn, pop: pop };
    requestAnimationFrame(function () { requestAnimationFrame(function () { pop.firstChild.removeAttribute('data-starting-style'); }); });
    pop.firstChild.focus({ preventScroll: true });
  }
  document.addEventListener('pointerdown', function (e) {
    if (openTip && !openTip.pop.contains(e.target) && !openTip.btn.contains(e.target)) closeTip(false);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openTip) closeTip(true); });
  addEventListener('resize', function () { if (openTip) placeTip(openTip.btn, openTip.pop); });

  function money(n) { return '$' + n.toLocaleString('en-US'); }
  function sizeOf(label) { var m = /(\d+)K/.exec(label || ''); return m ? +m[1] * 1000 : 0; }
  function rollTo(span, text) {
    if (span.textContent === text) return;
    span.textContent = text;
    if (!reduced.matches && span.animate) span.animate([{ transform: 'translateY(35%)', opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
  }

  function pricing(sec) {
    var list = {}; try { list = JSON.parse(sec.getAttribute('data-list-prices') || '{}'); } catch (e) {}
    var groups = sec.querySelectorAll('[role=radiogroup]');
    var live = sec.querySelector('p[aria-live]');
    function state() {
      var s = {};
      groups.forEach(function (g) {
        var on = g.querySelector('[role=radio][aria-checked=true]'), v = on ? on.nextElementSibling && on.nextElementSibling.value : '';
        var label = (g.getAttribute('aria-label') || '').toLowerCase();
        if (label.indexOf('daily') >= 0) s.daily = v === 'none' ? 'none' : '3%';
        else if (label.indexOf('consistency') >= 0) s.cons = v === '50%' ? '50%' : 'none';
        else if (label.indexOf('fees') >= 0) s.pro = v === 'half';
      });
      return s;
    }
    function priceOf(size, s) {
      var row = list[s.daily + ':' + s.cons]; if (!row || !row[size]) return null;
      var p = row[size];
      return s.pro ? Math.ceil(p * 110 / 100 - 1e-9) : p;
    }
    function update(announce) {
      var s = state(), said = [];
      sec.querySelectorAll('ul[aria-label="Account sizes"] > li').forEach(function (li) {
        var h3 = li.querySelector('h3'), size = sizeOf(h3 && h3.textContent), p = priceOf(size, s);
        if (!p) return;
        said.push(h3.textContent + ' ' + money(p));
        li.querySelectorAll('number-flow-react > span').forEach(function (sp) { rollTo(sp, money(p)); });
        li.querySelectorAll('[aria-label^="Buy "]').forEach(function (a) { a.setAttribute('aria-label', a.getAttribute('aria-label').replace(/\$[\d,]+/, money(p))); });
        li.querySelectorAll('[data-face=front] dl > div').forEach(function (row) {
          var dt = row.querySelector('dt').textContent.toLowerCase(), dd = row.querySelector('dd');
          if (dt.indexOf('daily loss') >= 0) dd.textContent = s.daily === 'none' ? 'None' : '3% · ' + money(size * 3 / 100);
          else if (dt.indexOf('consistency') >= 0) dd.textContent = s.cons === '50%' ? '50%' : 'None';
        });
      });
      if (announce && live) live.textContent = 'Prices updated: ' + said.join(', ') + '.';
    }
    groups.forEach(function (g) {
      var radios = [].slice.call(g.querySelectorAll('[role=radio]'));
      var pill = g.querySelector(':scope > span[aria-hidden]');
      var pos = { x: 0, w: 0 };
      var xs = new Spring(0, function (v) { pos.x = v; draw(); }), ws = new Spring(0, function (v) { pos.w = v; draw(); });
      function draw() { if (pill) { pill.style.width = pos.w + 'px'; pill.style.transform = 'translateX(' + pos.x + 'px)'; } }
      function sync(animate) {
        var on = g.querySelector('[role=radio][aria-checked=true]'); if (!on || !on.offsetWidth) return;
        if (animate) { xs.to(on.offsetLeft, PILL); ws.to(on.offsetWidth, PILL); } else { xs.jump(on.offsetLeft); ws.jump(on.offsetWidth); }
      }
      function select(r, focus) {
        radios.forEach(function (o) {
          var on = o === r;
          o.setAttribute('aria-checked', on); o.tabIndex = on ? 0 : -1;
          if (on) { o.setAttribute('data-checked', ''); o.removeAttribute('data-unchecked'); } else { o.removeAttribute('data-checked'); o.setAttribute('data-unchecked', ''); }
          var input = o.nextElementSibling; if (input && input.type === 'radio') input.checked = on;
        });
        if (focus) r.focus();
        sync(true); update(true);
      }
      radios.forEach(function (r, i) {
        r.addEventListener('click', function () { if (r.getAttribute('aria-checked') !== 'true') select(r, false); });
        r.addEventListener('keydown', function (e) {
          var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
          if (!d) return; e.preventDefault(); select(radios[(i + d + radios.length) % radios.length], true);
        });
      });
      sync(false);
      new ResizeObserver(function () { sync(false); }).observe(g);
    });

    // Card flip, as live: rotateY on a spring, with lift, depth, a passing shine and a stretching shadow.
    sec.querySelectorAll('ul[aria-label="Account sizes"] > li').forEach(function (li) {
      var wrap = li.querySelector('.perspective-\\[1700px\\]'); if (!wrap) return;
      var shadow = wrap.firstElementChild, card = wrap.querySelector('.transform-3d');
      var faces = card.querySelectorAll(':scope > [data-face]'), back = false, used = false;
      var spring = new Spring(0, function (a) {
        var s = Math.abs(Math.sin(a * Math.PI / 180));
        card.style.transform = 'translateY(' + (-18 * s).toFixed(2) + 'px) translateZ(' + (115 * s).toFixed(2) + 'px) rotateY(' + a.toFixed(2) + 'deg)';
        shadow.style.transform = 'translateX(-50%) translateY(' + (30 * s).toFixed(1) + 'px) scale(' + (1 + 0.26 * s).toFixed(3) + ')';
        shadow.style.opacity = 0.5 - 0.34 * s;
        faces.forEach(function (f) { var sh = f.querySelector(':scope > .z-5'); if (sh) { sh.style.opacity = Math.pow(s, 1.4); sh.style.backgroundPosition = (50 + 70 * Math.sin(a * Math.PI / 180)).toFixed(1) + '% 0'; } });
      });
      li.querySelectorAll('[data-flip]').forEach(function (b) {
        b.addEventListener('click', function () {
          back = !back; used = true;
          faces.forEach(function (f) {
            var hidden = (f.getAttribute('data-face') === 'back') ? !back : back;
            if (hidden) { f.setAttribute('inert', ''); f.setAttribute('aria-hidden', 'true'); } else { f.removeAttribute('inert'); f.removeAttribute('aria-hidden'); }
          });
          spring.to(back ? 180 : 0, FLIP);
          var other = card.querySelector('[data-face="' + (back ? 'back' : 'front') + '"] [data-flip]');
          if (other && used) other.focus({ preventScroll: true });
        });
      });
    });

    sec.querySelectorAll('button[aria-haspopup=dialog]').forEach(function (b) {
      b.addEventListener('click', function () { toggleTip(b); });
    });
    update(false);
  }

  /* ---------- Header: mobile menu ---------- */
  function menu() {
    var btn = document.querySelector('header button[aria-controls]'); if (!btn) return;
    var nav = document.getElementById(btn.getAttribute('aria-controls')), icon = btn.querySelector('.group\\/icon');
    function set(open) {
      btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      [nav, icon].forEach(function (el) { if (el) { if (open) el.setAttribute('data-open', ''); else el.removeAttribute('data-open'); } });
      if (open) document.body.setAttribute('data-menu-open', ''); else document.body.removeAttribute('data-menu-open');
      document.documentElement.style.overflow = open ? 'hidden' : '';
    }
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    if (nav) nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
    addEventListener('resize', function () { if (innerWidth >= 1024) set(false); });
  }

  /* ---------- Reveal on scroll (markets hands) ---------- */
  function reveal() {
    var els = document.querySelectorAll('[data-reveal="wait"]');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.setAttribute('data-reveal', ''); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.setAttribute('data-reveal', ''); io.unobserve(en.target); } });
    }, { threshold: 0.2 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Dialogs opened by a button (markets: View all assets) ---------- */
  function dialogs() {
    document.querySelectorAll('section button[aria-haspopup=dialog]').forEach(function (b) {
      if (b.closest('#pricing')) return;
      var d = b.closest('section').querySelector('dialog'); if (!d || !d.showModal) return;
      b.addEventListener('click', function () { d.showModal(); d.setAttribute('data-open', ''); document.documentElement.style.overflow = 'hidden'; });
      d.addEventListener('close', function () { d.removeAttribute('data-open'); document.documentElement.style.overflow = ''; b.focus(); });
      d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
    });
  }

  function init() {
    document.querySelectorAll('.button-glow').forEach(glow);
    document.querySelectorAll('section#pricing').forEach(pricing);
    menu(); reveal(); dialogs();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
