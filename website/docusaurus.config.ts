import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'African Smart City Toolkit',
  tagline: 'The open source bridge between African geospatial data and 3D city platforms.',
  favicon: 'img/favicon.ico',

  url: 'https://your-org.github.io',
  baseUrl: '/african-smart-city-toolkit/',

  organizationName: 'your-org',
  projectName: 'african-smart-city-toolkit',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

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
          editUrl: 'https://github.com/your-org/african-smart-city-toolkit/tree/main/website/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'African Smart City Toolkit',
      logo: {
        alt: 'African Smart City Toolkit',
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
          href: 'https://github.com/your-org/african-smart-city-toolkit',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Getting Started', to: '/docs/getting-started' },
            { label: 'Nigeria Importer', to: '/docs/api/nigeria-importer' },
            { label: 'OSM Cesium', to: '/docs/api/osm-cesium' },
          ],
        },
        {
          title: 'Tutorials',
          items: [
            { label: 'Lagos 3D Map', to: '/docs/tutorials/lagos-3d-map' },
            { label: 'Flood Simulation', to: '/docs/tutorials/flood-simulation' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/your-org/african-smart-city-toolkit' },
            { label: 'Issues', href: 'https://github.com/your-org/african-smart-city-toolkit/issues' },
            { label: 'Discussions', href: 'https://github.com/your-org/african-smart-city-toolkit/discussions' },
          ],
        },
      ],
      copyright: `Built with the African Smart City Toolkit. Open source, community driven.`,
    },
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
      additionalLanguages: ['bash', 'python', 'json'],
    },
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
