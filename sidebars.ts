import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    'getting-started',
    'architecture',
    'database',
    {
      type: 'category',
      label: 'API Reference',
      items: [
        'api/overview',
        'api/vehicles',
        'api/transit',
        'api/maintenance',
        'api/traffic',
        'api/weather',
        'api/ridership',
        'api/geospatial',
        'api/fare-camera',
        'api/chat',
      ],
    },
    {
      type: 'category',
      label: 'Frontend',
      items: [
        'frontend/overview',
        'frontend/pages',
        'frontend/components',
        'frontend/api-client',
        'frontend/utilities',
      ],
    },
  ],
};

export default sidebars;
