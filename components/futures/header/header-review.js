// Preserve the live Webflow type metrics while rendering the repository's button and motion.
const typePairs = [...document.querySelectorAll('[data-futures-cta-slot]')].map(slot => ({
  source: slot.querySelector('.tdfy-style-text > div'),
  target: slot.querySelector('.pp-nav-cta-face > span'),
})).filter(({ source, target }) => source && target);
const textProps = ['font-family','font-size','font-weight','font-style','font-stretch','line-height','letter-spacing','text-transform','font-variation-settings','font-feature-settings','font-kerning','white-space','word-break','overflow-wrap'];
function syncHeaderType() {
  for (const { source, target } of typePairs) {
    const style = getComputedStyle(source);
    target.classList.add('futures-cta-label');
    for (const key of textProps) target.style.setProperty(key, style.getPropertyValue(key));
    const width = source.getBoundingClientRect().width;
    if (width > 0) target.style.maxWidth = width + 'px';
  }
}
syncHeaderType();
addEventListener('resize', syncHeaderType, { passive: true });
document.fonts?.ready.then(syncHeaderType);

for (const box of document.querySelectorAll('[data-discount-code]')) {
  const code = box.querySelector('[code-to-copy]')?.textContent.trim();
  if (!code) continue;
  box.setAttribute('role', 'button');
  box.setAttribute('tabindex', '0');
  box.setAttribute('aria-label', 'Copy promo code ' + code);
  box.style.position = 'relative';
  box.style.overflow = 'visible';
  const status = document.createElement('span');
  status.className = 'futures-coupon-status';
  status.setAttribute('role', 'status');
  box.append(status);
  let timer;
  async function copyCode() {
    let copied = false;
    try {
      await navigator.clipboard.writeText(code);
      copied = true;
    } catch {
      const field = document.createElement('textarea');
      field.value = code;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;left:-999px;top:0';
      document.body.append(field);
      field.select();
      try { copied = document.execCommand('copy'); }
      catch {}
      field.remove();
      box.focus({ preventScroll:true });
    }
    status.textContent = copied ? 'Copied!' : 'Code: ' + code;
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 2400);
  }
  box.addEventListener('click', copyCode);
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      copyCode();
    }
  });
}
