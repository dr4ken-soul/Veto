import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'Veto, contract stress test',
    description: 'Stress-test contract clauses in your browser with grounded provenance.',
    version: '0.1.0',
    permissions: ['sidePanel', 'activeTab', 'storage'],
    action: { default_title: 'Open Veto side panel' },
  },
});
