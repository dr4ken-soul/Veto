import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'Veto, contract stress test',
    description: 'Stress-test contract clauses in your browser with grounded provenance.',
    version: '0.1.5',
    permissions: ['sidePanel', 'activeTab', 'storage', 'scripting'],
    host_permissions: ['http://localhost:3000/*', 'https://veto-tan.vercel.app/*'],
    action: { default_title: 'Open Veto side panel', default_icon: { 16: 'icon/16.png', 32: 'icon/32.png', 48: 'icon/48.png', 128: 'icon/128.png' } },
    icons: { 16: 'icon/16.png', 32: 'icon/32.png', 48: 'icon/48.png', 128: 'icon/128.png' },
  },
});
