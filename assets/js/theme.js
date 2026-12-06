(() => {
  const savedTheme = localStorage.getItem('theme');
  const theme = savedTheme === 'light' ? 'light' : 'dark';
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');

  const applyTheme = (nextTheme) => {
    root.dataset.theme = nextTheme;
    localStorage.setItem('theme', nextTheme);
    const isDark = nextTheme === 'dark';
    toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
    toggle.querySelector('.theme-toggle-label').textContent = isDark ? 'Light' : 'Dark';
    toggle.querySelector('[aria-hidden="true"]').textContent = isDark ? '☼' : '☾';
  };

  applyTheme(theme);
  toggle.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
})();
