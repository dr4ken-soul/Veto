import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'Veto, contract stress test',
    description: 'Stress-test contract clauses in your browser with grounded provenance.',
    version: '0.1.0',
    permissions: ['sidePanel', 'activeTab', 'storage', 'scripting'],
    host_permissions: ['http://localhost:3000/*', 'https://veto-tan.vercel.app/*'],
    action: { default_title: 'Open Veto side panel' },
  },
});
