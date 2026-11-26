/* ============================================================
   data/articles.js
   List of articles. The sidebar, the home start button and the
   prev/next links are built from this list.

   To add an article: create the file in /articles and add
   one entry here, in reading order.

   status: "published" → normal link
           "draft"     → shown dimmed, opens the outline page
   ============================================================ */

window.SITE = {
  title: 'Solana Field Manual',
  updated: '18 Nov 2026',
  author: { user: 'josephinney', url: 'https://github.com/josephinney' },
  repo: 'https://github.com/josephinney/solana-field-manual',
  articles: [
    {
      id: '00',
      title: 'Централизованная vs децентрализованная система',
      nav: 'централизация vs децентрализация',
      file: 'articles/00-centralized-vs-decentralized.html',
      status: 'published',
      level: 'начальный',
      minutes: 6
    },
    {
      id: '01',
      title: 'Что такое Solana?',
      nav: 'что такое solana',
      file: 'articles/01-what-is-solana.html',
      status: 'published',
      level: 'начальный',
      minutes: 9
    },
    {
      id: '02',
      title: 'Токены в Solana',
      nav: 'токены',
      file: 'articles/02-spl-tokens.html',
      status: 'published',
      level: 'начальный',
      minutes: 6
    },
    {
      id: '03',
      title: 'Создайте свой токен в devnet',
      nav: 'создать токен',
      file: 'articles/03-create-a-token.html',
      status: 'published',
      level: 'начальный',
      minutes: 15
    },
    {
      id: '04',
      title: 'Кошельки и ключи',
      nav: 'кошельки и ключи',
      file: 'articles/04-wallets-and-keys.html',
      status: 'published',
      level: 'начальный',
      minutes: 8
    },
    {
      id: '05',
      title: 'Транзакции и комиссии',
      nav: 'транзакции и комиссии',
      file: 'articles/05-transactions-and-fees.html',
      status: 'published',
      level: 'начальный',
      minutes: 10
    },
    {
      id: '06',
      title: 'Валидаторы и стейкинг',
      nav: 'валидаторы и стейкинг',
      file: 'articles/06-validators-and-staking.html',
      status: 'published',
      level: 'начальный',
      minutes: 8
    },
    {
      id: '07',
      title: 'Программы',
      nav: 'программы',
      file: 'articles/07-programs.html',
      status: 'published',
      level: 'начальный',
      minutes: 9
    },
    {
      id: '08',
      title: 'Ваша первая программа на Anchor',
      nav: 'первая программа',
      file: 'articles/08-first-program-anchor.html',
      status: 'published',
      level: 'средний',
      minutes: 30
    },
    {
      id: '09',
      title: 'Как писать более безопасные программы',
      nav: 'безопасные программы',
      file: 'articles/09-writing-safer-programs.html',
      status: 'published',
      level: 'средний',
      minutes: 10
    },
    {
      id: '10',
      title: 'Два пути: консенсус или приложения',
      nav: 'два пути',
      file: 'articles/10-two-paths.html',
      status: 'published',
      level: 'начальный',
      minutes: 8
    }
  ]
};
