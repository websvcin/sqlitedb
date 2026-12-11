// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    { type: 'category', label: 'Getting started', collapsed: false, items: ['getting-started/overview', 'getting-started/add-to-your-app', 'getting-started/quickstart', 'getting-started/packages', 'getting-started/how-it-works', 'getting-started/core-concepts'] },
    { type: 'category', label: 'The portal', items: ['portal/first-time-setup', 'portal/tour', 'portal/developers', 'portal/table-browser'] },
    { type: 'category', label: 'API', items: ['api/overview', 'api/admin-api', 'api/data-api', 'api/errors'] },
    { type: 'category', label: 'Guides', items: ['guides/dotnet-client', 'guides/ado-net-dapper', 'guides/use-with-dbmanagement', 'guides/read-only-reporting'] },
    { type: 'category', label: 'Running it', items: ['operations/configuration', 'operations/security', 'operations/self-hosting', 'operations/troubleshooting'] },
    'changelog',
  ],
};

module.exports = sidebars;
