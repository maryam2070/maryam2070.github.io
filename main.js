/**
 * main.js — Crispy Android
 *
 * Responsibilities:
 *   1. Dark-mode toggle (persisted via localStorage, honours OS preference)
 *   2. Single-page router — swaps .page containers with a fade transition
 *   3. Calls each page module's render() on first visit to inject HTML
 *
 * Load order in index.html must be:
 *   pages/home.js  → pages/about.js  → pages/article.js  → main.js
 */

(function () {
  'use strict';

  /* ──────────────────────────────────────────────
     THEME
  ────────────────────────────────────────────── */

  const themeToggle = document.getElementById('themeToggle');
  const iconSun     = document.getElementById('iconSun');
  const iconMoon    = document.getElementById('iconMoon');

  /**
   * Apply or remove dark mode and persist the choice.
   * @param {boolean} isDark
   */
  function setTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    if (iconSun)  iconSun.style.display  = isDark ? 'block' : 'none';
    if (iconMoon) iconMoon.style.display = isDark ? 'none'  : 'block';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  // Initialise: saved preference → OS preference → light
  const savedTheme  = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(savedTheme === 'dark' || (!savedTheme && prefersDark));

  if (themeToggle) {
    themeToggle.addEventListener('click', () =>
      setTheme(!document.body.classList.contains('dark'))
    );
  }


  /* ──────────────────────────────────────────────
     ROUTER
  ────────────────────────────────────────────── */

  // Track which pages have already been rendered
  const rendered = new Set();

  // Map page ids to their render functions (defined in page modules)
  const pageRenderers = {
    'home':            window.renderHome,
    'about':           window.renderAbout,
    'article-builder': (container) => {
      // If we had a separate article.js module, we'd call it here
      // For now, redirect to the real HTML file if it's not a SPA transition
      window.location.href = 'builder-pattern.html';
    },
  };

  /**
   * Navigate to the page matching pageId.
   */
  function navigateTo(pageId) {
    if (pageId === 'article-builder') {
       window.location.href = 'builder-pattern.html';
       return;
    }

    const allPages = document.querySelectorAll('.page');
    const target   = document.getElementById('page-' + pageId);
    if (!target) return;

    // Render page content on first visit
    if (!rendered.has(pageId) && typeof pageRenderers[pageId] === 'function') {
      pageRenderers[pageId](target);
      rendered.add(pageId);
      attachNavListeners();
    }

    // Fade out
    allPages.forEach(page => {
      if (page.classList.contains('active')) page.style.opacity = '0';
    });

    // Swap
    setTimeout(() => {
      allPages.forEach(page => page.classList.remove('active'));
      target.classList.add('active');
      
      // Trigger reveal animations by forcing a reflow or just letting CSS take over
      setTimeout(() => target.style.opacity = '1', 50);

      // Update nav link highlights
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active-link', link.dataset.page === pageId);
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  }

  // Expose globally so page modules can trigger navigation if needed
  window.navigateTo = navigateTo;


  /* ──────────────────────────────────────────────
     EVENT DELEGATION
  ────────────────────────────────────────────── */

  /**
   * Attach click → navigate to every element with a [data-page] attribute.
   * Safe to call multiple times — uses a flag to avoid double-binding.
   */
  function attachNavListeners() {
    document.querySelectorAll('[data-page]:not([data-nav-bound])').forEach(el => {
      el.setAttribute('data-nav-bound', 'true');
      el.addEventListener('click', (e) => {
        // Let real anchor links (external URLs without data-page) pass through
        if (e.target.closest('a[href]:not([data-page])')) return;
        e.preventDefault();
        const page = el.dataset.page;
        if (page) navigateTo(page);
      });
    });
  }

  attachNavListeners();


  /* ──────────────────────────────────────────────
     BOOT
  ────────────────────────────────────────────── */

  // Navigate to home on first load
  navigateTo('home');

})();
