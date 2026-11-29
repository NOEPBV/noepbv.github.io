import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'NÖPBV',
  tagline: 'Niederösterreichischer Pool Billard Verband',
  favicon: 'img/favicon.png',

  // Production URL of your site
  url: 'https://noepbv.github.io',
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'NOEPBV',
  projectName: 'noepbv.github.io',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'de',
    locales: ['de'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'jugendreferat',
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
      logo: {
        alt: 'NÖPBV Logo',
        src: 'img/noepbv-logo.png',
        srcDark: 'img/noepbv-logo-dark.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'jugendreferatSidebar',
          position: 'left',
          label: 'Jugendreferat (Aufgaben & Mitwirkung)',
        },
        {
          href: 'https://github.com/NOEPBV/noepbv.github.io',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Jugendreferat',
          items: [
            {
              label: 'Übersicht Aufgabenbereiche',
              to: '/jugendreferat',
            },
            {
              label: 'Ausstattung & Verbandsbekleidung',
              to: '/jugendreferat/ausstattung-bekleidung',
            },
          ],
        },
        {
          title: 'Verband & Kontakt',
          items: [
            {
              label: 'E-Mail Jugendreferat',
              href: 'mailto:jugend@noepbv.at',
            },
            {
              label: 'NÖPBV Verbandsseite',
              href: 'https://noepbv.at',
            },
          ],
        },
        {
          title: 'Repository',
          items: [
            {
              label: 'GitHub Organisation',
              href: 'https://github.com/NOEPBV',
            },
            {
              label: 'GitHub Repository',
              href: 'https://github.com/NOEPBV/noepbv.github.io',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Niederösterreichischer Pool Billard Verband (NÖPBV).`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
