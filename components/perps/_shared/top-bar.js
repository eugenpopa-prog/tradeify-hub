/* Tradeify Perps: the top bar's promo strip.
   Rebuilt from tradeifyperps.co (TopBar, its ticker, the code chip and the
   WebGL light behind them), 30 Dec 2026. Vanilla, no dependencies.
   - Light: same shader and settings as prod. 30 fps max, paused off screen,
     drawn once with reduced motion, skipped if WebGL is missing.
   - Ticker: the message scrolls only when it doesn't fit (3 passes, pauses
     on hover or press).
   - Code chip: copies the code, shows "Copied" for 2 s, a light sweep every
     6 s for 3 passes. The ticket outline follows the chip's width.
   The text and code in the page are placeholders: promos are snapshots. */
(function () {
  'use strict';

  var HUE = 286.759 / 360;
  var HUE_SPREAD = Math.min(0.116498157, (299.3 - 286.759) / 360);
  var P = { intensity: 0.8, speed: 1, scale: 1, size: 0.9, spread: 220, height: 0.87, x: 0, y: -0.62, sway: 30, reach: 420, edge: 1, fill: 1 };
  function f(n) { return Number.isInteger(n) ? n.toFixed(1) : String(n); }

  var VERT = 'attribute vec2 a_pos;\nvoid main() { gl_Position = vec4(a_pos, 0.0, 1.0); }\n';
  var FRAG = [
    'precision highp float;',
    'uniform vec2 u_res; uniform float u_time; uniform vec3 u_brand; uniform vec3 u_accent;',
    'uniform float u_intensity; uniform float u_scale; uniform float u_dpr; uniform vec2 u_code;',
    'uniform float u_spread; uniform float u_sway; uniform float u_reach; uniform float u_edge;',
    'uniform float u_height; uniform float u_churn; uniform float u_soft; uniform float u_grain;',
    'uniform float u_y; uniform float u_x; uniform float u_fill;',
    'float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }',
    'float lattice(vec2 i) { return hash(mod(i, 1024.0)); }',
    'float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);',
    '  return mix(mix(lattice(i), lattice(i + vec2(1.0, 0.0)), u.x), mix(lattice(i + vec2(0.0, 1.0)), lattice(i + vec2(1.0, 1.0)), u.x), u.y); }',
    'float lightX() { float home = (u_code.x + u_code.y) * 0.5 + u_x; return home + sin(u_time * 0.5) * u_sway; }',
    'float lightY() { return u_res.y * u_y; }',
    'float radiusX() { return max(min(u_spread, u_res.x * 0.3), 1.0); }',
    'float breathe(float seed, float amount) { return 1.0 + amount * (0.6 * sin(u_time * 0.53 + seed * 1.7) + 0.4 * sin(u_time * 0.91 + seed * 4.3)); }',
    'float blob(vec2 d, float wobble) { float n = noise(d * 1.6 + vec2(u_time * 0.35, -u_time * 0.27));',
    '  float r = length(d) * (1.0 + (n - 0.5) * wobble); return exp(-r * r); }',
    'vec4 borderLine(float x, vec4 above) { float dx = (x - lightX()) / max(min(u_reach, u_res.x * 0.45), 1.0);',
    '  float lit = exp(-dx * dx) * 0.45 + max(above.r, max(above.g, above.b)) * 0.9;',
    '  vec3 c = u_brand * lit * u_edge; return vec4(c, clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0)); }',
    'const float HUE = ' + f(HUE) + ';',
    'const float HUE_SPREAD = ' + f(HUE_SPREAD) + ';',
    'const float HUE_TRAVEL = 1.60641599; const float CHROMA = 0.2; const float LIGHTNESS = 0.557831883;',
    'const float COLOUR_CYCLE = 0.195348069; const float THETA = 2.14220548; const float SHEAR = 0.957028329;',
    'const float SHRINK = 0.947810173; const float LAYERS = 74.0; const float WARP_FREQ_X = 0.488346159;',
    'const float WARP_FREQ_Y = 2.85021257; const float WARP_AMP_X = 0.10323523; const float WARP_AMP_Y = 0.0292822365;',
    'const float ASPECT_X = 2.26853561; const float ASPECT_Y = 0.176691636; const float OFFSET_X = 0.362506211;',
    'const float OFFSET_Y = 0.000810430618; const float TILT = -1.84355676; const float ZOOM = 1.14343107;',
    'const float GLOW_SIZE = 0.00204197853; const float FALLOFF = 0.380933493; const float FLOW_SPEED = 0.501356721;',
    'const float FLOW_DIRECTION = -1.0; const float BREATH_RATE = 0.388150603; const float BREATH_AMOUNT = 0.0957267284;',
    'const float PHASE = 26.318922; const float ECHO = 0.664829373; const float ECHO_SHIFT = 0.133535013;',
    'const float SOFTNESS = 0.00166363909; const float LIGHT_SWING = 0.170561433; const float TAU = 6.28318530718;',
    'vec3 oklchToLinear(float L, float C, float h) { float a = C * cos(h), b = C * sin(h);',
    '  float l_ = L + 0.3963377774 * a + 0.2158037573 * b; float m_ = L - 0.1055613458 * a - 0.0638541728 * b;',
    '  float s_ = L - 0.0894841775 * a - 1.2914855480 * b; vec3 lms = vec3(l_, m_, s_); lms = lms * lms * lms;',
    '  return mat3(4.0767416621, -1.2684380046, -0.0041960863, -3.3077115913, 2.6097574011, -0.7034186147, 0.2309699292, -0.3413193965, 1.7076147010) * lms; }',
    'vec3 field(vec2 frag) {',
    '  vec2 local = (frag - vec2(lightX(), lightY())) / vec2(radiusX() * 1.2, u_res.y * u_height);',
    '  float t = u_time * FLOW_SPEED * FLOW_DIRECTION + PHASE;',
    '  float breath = (-sin(u_time * BREATH_RATE * 1.5) + sin(u_time * BREATH_RATE + 1.0)) * 0.25 + 0.5;',
    '  breath = mix(0.5, breath, 0.5);',
    '  vec2 u = local / max(u_scale, 0.2) * (ZOOM - breath * BREATH_AMOUNT);',
    '  float ct = cos(TILT), st = sin(TILT); u = mat2(ct, st, -st, ct) * u;',
    '  mat2 fold = mat2(cos(THETA), sin(THETA), -SHEAR, cos(THETA));',
    '  float hue0 = HUE * TAU; float hue1 = hue0 + HUE_SPREAD * TAU; vec3 color = vec3(0.0);',
    '  for (float i = 1.0; i <= 96.0; i += 1.0) {',
    '    if (i > LAYERS) break;',
    '    u.x += -sin(u.y * WARP_FREQ_X + t + i * 0.007) * WARP_AMP_X;',
    '    u.y += -sin(u.x * WARP_FREQ_Y - t + i * 0.02) * WARP_AMP_Y;',
    '    u = fold * u * SHRINK;',
    '    vec2 q = u - vec2(OFFSET_X + breath * 0.1, OFFSET_Y);',
    '    vec2 s = vec2(q.x * ASPECT_X, q.y * ASPECT_Y);',
    '    float glow = GLOW_SIZE / (dot(s, s) + SOFTNESS);',
    '    vec2 e = vec2((q.x - ECHO_SHIFT) * ASPECT_X, s.y);',
    '    glow += ECHO * GLOW_SIZE / (dot(e, e) + SOFTNESS);',
    '    glow *= 0.25 + breath * 0.4;',
    '    float r = length(u);',
    '    float k = sin(i * COLOUR_CYCLE + t * 1.2 + r * HUE_TRAVEL) * 0.5 + 0.5;',
    '    vec3 tint = clamp(oklchToLinear(LIGHTNESS + LIGHT_SWING * k, CHROMA * (0.75 + 0.35 * k), mix(hue0, hue1, k)), 0.0, 1.0);',
    '    color += glow * tint * exp2(-r * FALLOFF);',
    '  }',
    '  vec3 core = clamp(oklchToLinear(LIGHTNESS + LIGHT_SWING * 0.5, CHROMA * 0.93, mix(hue0, hue1, 0.5)), 0.0, 1.0);',
    '  color += core * u_fill * exp(-dot(local, local) / 0.22);',
    '  vec3 x = max(color, 0.0);',
    '  color = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);',
    '  color = pow(clamp(color, 0.0, 1.0), vec3(0.85, 0.92, 0.98)) * u_intensity;',
    '  vec2 bd = vec2((frag.x - lightX()) / (radiusX() * 1.15 * breathe(7.0, 0.15)), (frag.y - lightY()) / (u_res.y * u_height * breathe(8.0, 0.25)));',
    '  return color * blob(bd, 0.5);',
    '}',
    'vec4 lightOf(vec3 c) { return vec4(c, clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0)); }',
    'void main() {',
    '  if (gl_FragCoord.y < u_dpr) { gl_FragColor = borderLine(gl_FragCoord.x, lightOf(field(vec2(gl_FragCoord.x, 3.0 * u_dpr)))); return; }',
    '  gl_FragColor = lightOf(field(gl_FragCoord.xy));',
    '}'
  ].join('\n');

  function cssColor(name) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    var c = document.createElement('canvas').getContext('2d');
    if (!c || !v) return [0.55, 0.47, 1];
    c.fillStyle = v; c.fillRect(0, 0, 1, 1);
    var d = c.getImageData(0, 0, 1, 1).data;
    return [d[0] / 255, d[1] / 255, d[2] / 255];
  }

  /* ---------- The light behind the bar ---------- */
  function light(bar) {
    var canvas = bar.querySelector('canvas[data-top-bar-light]');
    var focus = bar.querySelector('[data-top-bar-focus]');
    if (!canvas) return;
    var gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' });
    if (!gl) return;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.bindAttribLocation(prog, 0, 'a_pos');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    var loc = {};
    function set(n) {
      var a = [].slice.call(arguments, 1);
      var l = loc[n] !== undefined ? loc[n] : (loc[n] = gl.getUniformLocation(prog, n));
      if (a.length === 1) gl.uniform1f(l, a[0]); else if (a.length === 2) gl.uniform2f(l, a[0], a[1]); else gl.uniform3f(l, a[0], a[1], a[2]);
    }
    var density = 1;
    set.apply(null, ['u_brand'].concat(cssColor('--brand')));
    set.apply(null, ['u_accent'].concat(cssColor('--brand-accent')));
    set('u_intensity', P.intensity); set('u_scale', P.scale); set('u_dpr', density);
    set('u_spread', P.spread * P.size * density); set('u_sway', P.sway * density); set('u_reach', P.reach * density);
    set('u_edge', P.edge); set('u_height', P.height * P.size); set('u_churn', 0.3); set('u_soft', 0.5); set('u_grain', 0);
    set('u_x', P.x * density); set('u_y', P.y); set('u_fill', P.fill);

    var time = 12;
    function code() {
      var r = canvas.getBoundingClientRect();
      function span(el) { if (!el) return null; var b = el.getBoundingClientRect(); return b.width > 0 ? [(b.left - r.left) * density, (b.right - r.left) * density] : null; }
      var a = span(focus) || [0.6 * canvas.width, 0.9 * canvas.width];
      var b = span(focus && focus.querySelector('button')) || [a[1], a[1]];
      set('u_code', b[0], b[1]);
    }
    function size() {
      var r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * density));
      canvas.height = Math.max(1, Math.round(r.height * density));
      gl.viewport(0, 0, canvas.width, canvas.height);
      set('u_res', canvas.width, canvas.height);
      code();
    }
    function draw() { set('u_time', time); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }

    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var raf = 0, last = 0, visible = true, step = 1000 / 30 - 1;
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < step) return;
      time += Math.min(now - last, 100) / 1000 * P.speed;
      last = now; draw();
    }
    function run() {
      cancelAnimationFrame(raf); raf = 0;
      if (visible && !reduce.matches && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
      else draw();
    }
    size(); draw();
    new ResizeObserver(function () { size(); draw(); }).observe(canvas);
    if (focus) new ResizeObserver(function () { code(); draw(); }).observe(focus);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; run(); }).observe(canvas);
    document.addEventListener('visibilitychange', run);
    if (reduce.addEventListener) reduce.addEventListener('change', run);
    canvas.setAttribute('data-ready', '');
    run();
  }

  /* ---------- The message: scrolls only when it doesn't fit ---------- */
  function ticker(box) {
    var still = box.querySelector('p[data-still]');
    var track = box.querySelector('[data-track]');
    var wrap = box.querySelector('[data-ticker]');
    if (!still || !track || !wrap) return;
    var row = box.parentElement;
    function fit() {
      var w = still.firstElementChild ? still.firstElementChild.getBoundingClientRect().width : 0;
      var room = box.clientWidth;
      if (row) {
        var kids = [].filter.call(row.children, function (e) { var cs = getComputedStyle(e); return cs.position !== 'absolute' && cs.display !== 'none'; });
        var others = kids.filter(function (e) { return e !== box; }).reduce(function (s, e) { return s + e.offsetWidth; }, 0);
        room = row.clientWidth - others - (parseFloat(getComputedStyle(row).columnGap) || 0) * (kids.length - 1);
      }
      var fits = w <= room - 12, dist = w + 32;
      box.classList.toggle('max-md:flex-initial', fits);
      still.classList.toggle('invisible', !fits); still.classList.toggle('absolute', !fits);
      still.classList.toggle('top-0', !fits); still.classList.toggle('right-0', !fits);
      wrap.hidden = fits;
      if (!fits && track.getAttribute('data-dist') !== String(dist)) {
        track.setAttribute('data-dist', String(dist));
        track.style.setProperty('--marquee-distance', dist + 'px');
        track.style.animationDuration = dist / 32 + 's';
        track.style.animationDelay = '1.5s';
        track.style.animationIterationCount = '3';
        track.classList.remove('animate-none');
        /* restart the 3 passes when the distance changes */
        track.style.animationName = 'none'; void track.offsetWidth; track.style.animationName = '';
      }
    }
    fit();
    var ro = new ResizeObserver(fit); ro.observe(box); ro.observe(still); if (row) ro.observe(row);
  }

  /* ---------- The code chip: copy, "Copied" tip, light sweep ---------- */
  function chip(btn) {
    var codeEl = btn.querySelector('[data-code]');
    var ticket = btn.querySelector('[data-ticket]');
    var svg = btn.querySelector('svg[data-outline]');
    var sweep = btn.querySelector('[data-sweep]');
    var live = btn.querySelector('[aria-live]');
    var icons = btn.querySelectorAll('[data-icon]');
    var code = codeEl ? codeEl.textContent.trim() : '';
    var label = btn.getAttribute('aria-label');

    function outline() {
      if (!ticket || !svg) return;
      var m = ticket.offsetWidth; if (!m) return;
      svg.setAttribute('width', m);
      svg.querySelector('path').setAttribute('d', 'M 4 0.5 H ' + (m - 4) + ' A 3.5 3.5 0 0 1 ' + (m - 0.5) + ' 4 V 12 A 4 4 0 0 0 ' + (m - 0.5) + ' 20 V 28 A 3.5 3.5 0 0 1 ' + (m - 4) + ' 31.5 H 4 A 3.5 3.5 0 0 1 0.5 28 V 20 A 4 4 0 0 0 0.5 12 V 4 A 3.5 3.5 0 0 1 4 0.5 Z');
    }
    outline(); if (ticket) new ResizeObserver(outline).observe(ticket);

    /* tip, placed to the right with 8px gap, kept 8px inside the screen */
    var tip = document.createElement('div');
    tip.setAttribute('aria-hidden', 'true');
    tip.className = 'rounded-lg bg-background-elevated px-2.5 py-1.5 text-label-13 text-foreground-primary shadow-tip';
    tip.style.cssText = 'position:fixed;z-index:50;pointer-events:none;opacity:0;scale:.95;transition:opacity .15s var(--ease-out),scale .15s var(--ease-out)';
    tip.textContent = 'Copied';
    document.body.appendChild(tip);
    function place() {
      var b = btn.getBoundingClientRect(), t = tip.getBoundingClientRect();
      var left = b.right + 8, top = b.top + b.height / 2 - t.height / 2;
      if (left + t.width > window.innerWidth - 8) left = Math.max(8, b.left - 8 - t.width);
      tip.style.left = left + 'px'; tip.style.top = Math.max(8, top) + 'px';
    }

    var timer = 0;
    function show(copied) {
      icons[0] && icons[0].classList.toggle('opacity-0', copied); icons[0] && icons[0].classList.toggle('scale-50', copied);
      icons[0] && icons[0].classList.toggle('opacity-60', !copied);
      icons[1] && icons[1].classList.toggle('opacity-0', !copied); icons[1] && icons[1].classList.toggle('scale-50', !copied);
      icons[1] && icons[1].classList.toggle('opacity-100', copied);
      btn.setAttribute('aria-label', copied ? 'Copied ' + code : label);
      if (live) live.textContent = copied ? 'Copied to clipboard' : '';
      if (copied) { place(); tip.style.opacity = '1'; tip.style.scale = '1'; } else { tip.style.opacity = '0'; tip.style.scale = '.95'; }
    }
    function fallback() {
      var r = document.createRange(); r.selectNodeContents(codeEl);
      var s = getSelection(); s.removeAllRanges(); s.addRange(r);
      try { document.execCommand('copy'); } catch (e) { /* the code stays selected */ }
    }
    btn.addEventListener('click', function () {
      stopSweep = true;
      var done = function () { show(true); clearTimeout(timer); timer = setTimeout(function () { show(false); }, 2000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () { fallback(); done(); });
      else { fallback(); done(); }
    });
    window.addEventListener('scroll', function () { if (tip.style.opacity === '1') place(); }, { passive: true });

    /* light sweep: after 2 s, every 6 s, 3 passes; waits while hovered or focused */
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    var passes = 0, busy = false, owed = false, stopSweep = false, anim = null, st;
    function pass() {
      if (stopSweep || reduce.matches || !sweep || !sweep.animate) return;
      if (busy) { owed = true; return; }
      anim = sweep.animate([{ transform: 'translateX(-100%)' }, { transform: 'translateX(300%)' }], { duration: 800, easing: 'cubic-bezier(.645, .045, .355, 1)' });
      if (++passes < 3) st = setTimeout(pass, 6000);
    }
    ['pointerenter', 'focus'].forEach(function (e) { btn.addEventListener(e, function () { busy = true; }); });
    ['pointerleave', 'blur'].forEach(function (e) {
      btn.addEventListener(e, function () {
        busy = btn.matches(':hover') || btn.matches(':focus-visible');
        if (!busy && owed) { owed = false; pass(); }
      });
    });
    st = setTimeout(pass, 2000);
  }

  function init() {
    document.querySelectorAll('[data-top-bar]').forEach(function (bar) {
      bar.querySelectorAll('[data-ticker-box]').forEach(ticker);
      bar.querySelectorAll('button[data-code-chip]').forEach(chip);
      light(bar);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
