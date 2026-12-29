(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const status = document.getElementById('copy-status');
  try { root.dataset.theme = localStorage.getItem('genui-cookbook-theme') || 'dark'; } catch { root.dataset.theme = 'dark'; }
  function updateThemeLabel() { toggle.textContent = root.dataset.theme === 'light' ? 'Mørkt tema' : 'Lyst tema'; }
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('genui-cookbook-theme', root.dataset.theme); } catch {}
    updateThemeLabel();
  });
  updateThemeLabel();
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const code = document.getElementById(button.dataset.copy);
      try {
        await navigator.clipboard.writeText(code.textContent);
        button.textContent = 'Kopieret';
        status.textContent = 'Prompten er kopieret.';
        setTimeout(() => { button.textContent = 'Kopiér'; }, 1800);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        button.textContent = 'Markering klar';
        status.textContent = 'Automatisk kopiering blev blokeret. Prompten er markeret. Tryk Command+C eller Ctrl+C.';
        setTimeout(() => { button.textContent = 'Kopiér'; }, 2500);
      }
    });
  });
})();
