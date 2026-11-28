/** Side panel bootstrap: map shared design tokens to CSS variables, then mount. */

import { designTokens } from '@veto/shared';
import { createRoot } from 'react-dom/client';
import Panel from './Panel';
import './panel.css';

const tokenVariables: Record<string, string> = {
  '--veto-bg': designTokens.bg,
  '--veto-bg-elevated': designTokens.bgElevated,
  '--veto-bg-panel': designTokens.bgPanel,
  '--veto-bg-soft': designTokens.bgSoft,
  '--veto-text': designTokens.text,
  '--veto-text-muted': designTokens.textMuted,
  '--veto-text-dim': designTokens.textDim,
  '--veto-accent': designTokens.accent,
  '--veto-accent-hover': designTokens.accentHover,
  '--veto-accent-soft': 'rgba(217, 74, 58, 0.14)',
  '--veto-success': designTokens.success,
  '--veto-warning': designTokens.warning,
  '--veto-info': designTokens.info,
  '--veto-border': designTokens.border,
};

for (const [name, value] of Object.entries(tokenVariables)) {
  document.documentElement.style.setProperty(name, value);
}

const container = document.getElementById('root');
if (!container) {
  throw new Error('Veto side panel root element is missing');
}

createRoot(container).render(<Panel />);
