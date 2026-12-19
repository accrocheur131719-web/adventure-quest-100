(() => {
  'use strict';
  const group = document.querySelector('.themePick');
  const picker = document.getElementById('players');
  if (!group || !picker) return;
  const caption = group.querySelector('span');
  const buttons = Array.from(group.querySelectorAll('[data-pick-theme]'));
  const allowed = new Set(['buddy', 'jump']);
  function active() {
    const profiles = Array.from(picker.querySelectorAll('button'));
    const i = profiles.findIndex(button => button.getAttribute('aria-pressed') === 'true') === 1 ? 1 : 0;
    return {i, name: profiles[i]?.textContent.trim() || (i === 1 ? '下の子' : '上の子')};
  }
  function paint() {
    const {i, name} = active();
    const theme = window.deckSync?.child(i)?.theme ?? 'buddy';
    document.documentElement.dataset.cardTheme = theme;
    const text = name + 'のカードデザイン';
    if (caption && caption.textContent !== text) caption.textContent = text;
    group.setAttribute('aria-label', text);
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.pickTheme === theme));
  }
  for (const button of buttons) {
    button.addEventListener('click', async () => {
      const theme = button.dataset.pickTheme;
      if (!allowed.has(theme)) return;
      try {await deckSync.profile(active().i,{theme});paint()}
      catch(e){deckSync.feedback(e)}
    });
  }

  paint();
  // Both the profile tabs and family suggestions can change the active child.
  if (typeof MutationObserver === 'function') {
    new MutationObserver(paint).observe(picker, {
      childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed']
    });
  }
})();
