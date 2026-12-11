// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'SimuGraph Docs',
  tagline: 'Node reference for SimuGraph',
  favicon: 'img/favicon.ico',

  url: 'http://localhost:3000',   // change when you deploy
  baseUrl: '/',

  onBrokenLinks: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'warn' } },

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',            // docs live at the site root
          sidebarPath: './sidebars.js',
        },
        blog: false,                     // no blog
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'SimuGraph',
      items: [],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} SimuGraph.`,
    },
    prism: { 
      theme: prismThemes.vsDark,
      darkTheme: prismThemes.vsDark, 
    },
  },
  themes: [
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      { hashed: true, docsRouteBasePath: '/', indexBlog: false },
    ],
  ],
};

export default config;