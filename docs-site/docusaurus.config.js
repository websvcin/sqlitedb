// @ts-check
// Public documentation for SqLiteDb. A standalone Docusaurus project, the same pattern as the other products' docs sites.
const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'SqLiteDb Docs',
  tagline: 'SQLite databases as a service: real files, their own tokens, a web portal and a small HTTP API.',
  favicon: 'img/favicon.svg',

  url: 'https://websvcin.github.io',
  baseUrl: '/sqlitedb/',

  organizationName: 'websvcin',
  projectName: 'sqlitedb',

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'warn' } },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/websvcin/sqlitedb/edit/main/docs-site/',
          routeBasePath: '/',
        },
        blog: false,
        theme: { customCss: require.resolve('./src/css/custom.css') },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { defaultMode: 'light', respectPrefersColorScheme: true },
      navbar: {
        title: 'SqLiteDb Docs',
        logo: { alt: 'SqLiteDb', src: 'img/logo.svg' },
        items: [
          { type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: 'Docs' },
          { to: '/getting-started/add-to-your-app', label: 'Install', position: 'left' },
          { to: '/api/overview', label: 'API', position: 'left' },
          { href: 'https://github.com/websvcin/sqlitedb', label: 'GitHub', position: 'right' },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          { title: 'Docs', items: [{ label: 'Overview', to: '/' }, { label: 'Add it to your app', to: '/getting-started/add-to-your-app' }, { label: 'Quickstart', to: '/getting-started/quickstart' }, { label: 'API', to: '/api/overview' }] },
          { title: 'More', items: [
            { label: 'GitHub', href: 'https://github.com/websvcin/sqlitedb' },
            { label: 'NuGet: WebSvc.SqLiteDb', href: 'https://www.nuget.org/packages/WebSvc.SqLiteDb' },
            { label: 'SuiteApp docs', href: 'https://websvcin.github.io/suite-apps/' },
            { label: 'LoginLink docs', href: 'https://websvcin.github.io/loginlink/' },
            { label: 'CrudApi docs', href: 'https://websvcin.github.io/crudapi/' },
            { label: 'PayLink docs', href: 'https://websvcin.github.io/paylink/' },
          ] },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} WebSvc. MIT licence.`,
      },
      prism: { theme: lightCodeTheme, darkTheme: darkCodeTheme, additionalLanguages: ['csharp', 'bash', 'json'] },
    }),
};

module.exports = config;
