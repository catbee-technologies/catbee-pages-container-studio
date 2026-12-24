import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { themes as prismThemes } from 'prism-react-renderer';
import { createNavbar, createFooter, headTags } from '@catbee-internal/shared-pages/config';

const navbar = createNavbar('/catbee-container-studio/');
const footer = createFooter('/catbee-container-studio/');

const config: Config = {
  title: 'CatBee',
  tagline: 'Production-Grade Utilities for Angular & TypeScript',
  favicon: 'media/favicon/favicon.ico',
  url: 'https://catbee.in',
  baseUrl: '/catbee-container-studio/',
  organizationName: 'catbee-technologies',
  projectName: 'catbee-pages-container-studio',
  onBrokenLinks: 'warn',
  markdown: { hooks: { onBrokenMarkdownLinks: 'warn' } },
  headTags,
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },
  plugins: ['docusaurus-plugin-sass', './plugins/module-federation.ts'],
  presets: [
    [
      'classic',
      {
        docs: {
          path: 'container-studio-docs',
          routeBasePath: 'docs',
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
          editUrl: 'https://github.com/catbee-technologies/catbee-pages-container-studio/tree/main/',
          sidebarPath: './sidebarsContainerStudio.ts'
        },
        blog: false,
        theme: {
          customCss: [
            require.resolve('@catbee-internal/shared-pages/style.css'),
            require.resolve('@catbee-internal/shared-pages/theme')
          ]
        }
      } satisfies Preset.Options
    ]
  ],
  themeConfig: {
    colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
    navbar: {
      ...navbar,
      title: 'CatBee',
      items: [
        {
          to: '/catbee-container-studio/docs/',
          position: 'left',
          label: 'Documentation',
          className: 'navbar-docs-link'
        },
        {
          type: 'search',
          position: 'right'
        },
        {
          href: 'https://github.com/catbee-technologies/catbee-container-studio',
          label: 'GitHub',
          className: 'navbar-github-dropdown',
          position: 'right'
        }
      ]
    },
    footer,
    algolia: {
      appId: process.env.ALGOLIA_APP_ID ?? 'SULA4ODR5K',
      apiKey: process.env.ALGOLIA_SEARCH_API_KEY ?? 'c1ca6b1bdecb0c04ec41317e3e0983dc',
      indexName: 'catbee_docs',
      externalUrlRegex: '^https?://[^/]+/(?!catbee-container-studio(?:/|$))',
      contextualSearch: false
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.dracula,
      magicComments: [
        {
          className: 'code-block-diff-old',
          line: 'code-block-diff-old',
          block: { start: 'code-block-diff-old-start', end: 'code-block-diff-old-end' }
        },
        {
          className: 'code-block-diff-new',
          line: 'code-block-diff-new',
          block: { start: 'code-block-diff-new-start', end: 'code-block-diff-new-end' }
        }
      ]
    }
  } satisfies Preset.ThemeConfig
};

export default config;
