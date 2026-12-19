(() => {
  'use strict';
  const key = 'quest100-card-theme-v1';
  const buttons = Array.from(document.querySelectorAll('[data-pick-theme]'));
  const allowed = new Set(['buddy','jump']);
  function select(theme, remember = false) {
    if (!allowed.has(theme)) return;
    document.documentElement.dataset.cardTheme = theme;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.pickTheme === theme));
    if (remember) try { localStorage.setItem(key, theme); } catch {}
  }
  let current = 'buddy';
  try { const previous=localStorage.getItem(key); if(allowed.has(previous)) current=previous; } catch {}
  select(current);
  for (const button of buttons) button.addEventListener('click', () => select(button.dataset.pickTheme, true));
})();
