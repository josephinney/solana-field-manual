/* i18n.js: the languages of the site and the interface text in each one.

   The text of the guides lives in each language's folder. This file only holds
   the short labels that the scripts write: the sidebar, "on this page", the
   copy buttons, the previous/next links, the footer and the 404 page.

   To add a language:
     1. Add it to `languages`. `dir` is its folder, ending in "/".
     2. Add a block to `strings` with the same keys as `en`.
     3. Copy the `ru/` folder to the new folder and translate its pages. */
window.I18N = {
  // the first language is the default one, served from the site root
  languages: [
    { code: 'en', label: 'en', name: 'English', dir: '' },
    { code: 'ru', label: 'ru', name: 'Русский', dir: 'ru/' }
  ],

  strings: {
    en: {
      home: 'home',
      glossary: 'glossary',
      index: 'index',
      localTime: 'Local time',
      language: 'Language',
      onThisPage: 'on this page',
      copy: 'copy',
      copied: 'copied',
      selectText: 'select text',
      noMatch: 'no match',
      tryAnother: 'Try another term.',
      prev: 'prev',
      next: 'next',
      reportError: 'found an error? open an issue ↗',
      errorIn: 'Error in: ',
      notFoundTitle: 'Not found',
      notFoundBar: 'not found',
      terminal: 'terminal',
      notFoundText: 'The page you were looking for does not exist, or it moved when the guide was reorganized. ' +
        'The index on the left lists every guide, and you can also go back to the start.',
      backHome: 'back to home >>'
    },

    ru: {
      home: 'главная',
      glossary: 'глоссарий',
      index: 'оглавление',
      localTime: 'Местное время',
      language: 'Язык',
      onThisPage: 'на этой странице',
      copy: 'копировать',
      copied: 'скопировано',
      selectText: 'выделите текст',
      noMatch: 'ничего не найдено',
      tryAnother: 'Попробуйте другой термин.',
      prev: 'назад',
      next: 'далее',
      reportError: 'нашли ошибку? откройте issue ↗',
      errorIn: 'Ошибка в: ',
      notFoundTitle: 'Не найдено',
      notFoundBar: 'не найдено',
      terminal: 'терминал',
      notFoundText: 'Страницы, которую вы искали, нет, или она переехала, когда руководство перестроили. ' +
        'В оглавлении слева есть все руководства, а ещё можно вернуться в начало.',
      backHome: 'на главную >>'
    }
  }
};
