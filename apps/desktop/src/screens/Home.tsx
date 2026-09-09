// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { Panel } from '@voidbeat/ui';

export function Home() {
  return (
    <div
      style={{
        padding: 'var(--vb-space-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--vb-space-4)',
      }}
    >
      <div>
        <h1 style={{ font: '600 var(--vb-font-size-lg) var(--vb-font-ui)', margin: 0 }}>Home</h1>
        <p style={{ color: 'var(--vb-text-secondary)', maxWidth: 560 }}>
          Project selection and recent activity will live here once project persistence is
          implemented (Phase 2).
        </p>
      </div>
      <Panel title="Recent projects">
        <p
          style={{
            color: 'var(--vb-text-tertiary)',
            margin: 0,
            fontSize: 'var(--vb-font-size-sm)',
          }}
        >
          No projects yet. Project creation is introduced in Phase 2 (Studio).
        </p>
      </Panel>
    </div>
  );
}
