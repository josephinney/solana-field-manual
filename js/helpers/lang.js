/* lang.js: knows the language of the current page, gives the scripts their
   interface text and builds the language selector under the clock.

   The language comes from <html lang="...">. The text comes from data/i18n.js.

   Every language has the same file names, so switching language only changes
   the language folder in the address and keeps the page and the section:
     articles/07-programs.html#s3  →  ru/articles/07-programs.html#s3 */
window.FM = window.FM || {};

FM.lang = {
  code() {
    const langs = (window.I18N && window.I18N.languages) || [];
    const code = document.documentElement.lang;
    return langs.some((l) => l.code === code) ? code : 'en';
  },

  // interface text for the current language, falling back to English
  t(key) {
    const s = (window.I18N && window.I18N.strings) || {};
    const own = s[this.code()] || {};
    return own[key] !== undefined ? own[key] : (s.en || {})[key] || key;
  },

  // fills every element marked with data-i18n="key" (used by the 404 page)
  apply(root = document) {
    root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = this.t(el.dataset.i18n); });
  },

  /**
   * Builds the selector, e.g. "[en] ru".
   * @param {HTMLElement} el
   * @param {string} base  path back to the site root (where the English pages live)
   * @param {string} page  data-page of the current page
   */
  selector(el, base, page) {
    const langs = (window.I18N && window.I18N.languages) || [];
    if (!el || langs.length < 2) return;

    // the page's path inside its language folder: 'index.html', 'glossary.html' or 'articles/…'
    const parts = location.pathname.split('/');
    const file = parts.pop() || 'index.html';
    let rel = parts[parts.length - 1] === 'articles' ? `articles/${file}` : file;
    if (page === '404') rel = 'index.html';

    const current = this.code();
    el.innerHTML = langs.map((l) => {
      const label = l.code === current ? `[${l.label}]` : l.label;
      const href = base + l.dir + rel + location.hash;
      const attrs = l.code === current ? ' aria-current="true"' : '';
      return `<a href="${href}" hreflang="${l.code}" lang="${l.code}" title="${l.name}"${attrs}>${label}</a>`;
    }).join(' ');
    el.setAttribute('aria-label', this.t('language'));
  }
};
