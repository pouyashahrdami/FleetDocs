import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'FleetAi Docs',
  tagline: 'AI-powered fleet management for Durham Region Transit',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://FleetAi.example.com',
  baseUrl: '/',

  organizationName: 'FleetAi',
  projectName: 'FleetAi',

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'FleetAi',
      logo: {
        alt: 'FleetAi Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/pouyashahrdami/FleetAi/',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Overview', to: '/docs/intro' },
            { label: 'API Reference', to: '/docs/api/overview' },
            { label: 'Frontend', to: '/docs/frontend/overview' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'Architecture', to: '/docs/architecture' },
            { label: 'Database Schema', to: '/docs/database' },
            { label: 'Getting Started', to: '/docs/getting-started' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} FleetAi — Durham Region Transit Hackathon Project.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
