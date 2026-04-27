import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'getting-started',
      label: 'Getting Started',
    },
    {
      type: 'category',
      label: 'API Reference',
      items: [
        'api/nigeria-importer',
        'api/osm-cesium',
        'api/terrain-tools',
      ],
    },
    {
      type: 'category',
      label: 'Tutorials',
      items: [
        'tutorials/lagos-3d-map',
        'tutorials/import-roads',
        'tutorials/flood-simulation',
      ],
    },
    {
      type: 'doc',
      id: 'country-data',
      label: 'Country Data',
    },
  ],
};

export default sidebars;
