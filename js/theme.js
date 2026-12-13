/**
 * Theme Controller — Dark / Light mode with localStorage persistence
 */
(() => {
  'use strict';

  const STORAGE_KEY = 'portfolio-theme';
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const metaTheme = document.getElementById('meta-theme-color');

  function applyTheme(theme, persist = true) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f8f9fb' : '#0b1118');
    }
    if (toggleBtn) {
      const nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      toggleBtn.setAttribute('aria-label', nextLabel);
      toggleBtn.setAttribute('title', nextLabel);
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (_) {
        // Ignore storage restrictions
      }
    }
    window.dispatchEvent(new CustomEvent('portfolio:themechange', { detail: { theme } }));
  }

  const initial = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(initial, false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Sync with OS preference if user hasn't explicitly chosen a theme
  const media = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)');
  if (media && media.addEventListener) {
    media.addEventListener('change', (event) => {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(event.matches ? 'light' : 'dark', false);
        }
      } catch (_) {
        // Ignore
      }
    });
  }
})();
