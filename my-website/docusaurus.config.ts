import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'TSW PC Editor Docs',
  tagline: 'Unofficial Train Sim World Editor Guides',
  url: 'https://your-tsw-site.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  organizationName: 'matin5598', //[cite: 1]
  projectName: 'tsw-editor-docs',

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/your-repo/edit/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'TSW Editor Docs',
      items: [
        {type: 'doc', docId: 'intro', position: 'left', label: 'Tutorials'},
        {href: 'https://wiki.trainsimcommunity.com/en/train-sim-world/modding/guides', label: 'TSC Wiki', position: 'right'}, //[cite: 1]
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;