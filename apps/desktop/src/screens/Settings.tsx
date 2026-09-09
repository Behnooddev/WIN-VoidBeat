// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { APP_CONFIG } from '@voidbeat/core';
import { Panel } from '@voidbeat/ui';

export function Settings() {
  return (
    <div
      style={{
        padding: 'var(--vb-space-6)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--vb-space-4)',
      }}
    >
      <h1 style={{ font: '600 var(--vb-font-size-lg) var(--vb-font-ui)', margin: 0 }}>Settings</h1>

      <Panel title="About">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--vb-space-1)' }}>
          <strong style={{ font: '600 var(--vb-font-size-md) var(--vb-font-ui)' }}>
            {APP_CONFIG.appName}
          </strong>
          <span style={{ color: 'var(--vb-text-secondary)', fontSize: 'var(--vb-font-size-sm)' }}>
            Version {APP_CONFIG.appVersion}
          </span>
          <span style={{ color: 'var(--vb-text-tertiary)', fontSize: 'var(--vb-font-size-xs)' }}>
            {APP_CONFIG.copyrightNotice}
          </span>
        </div>
      </Panel>

      <Panel title="Audio device">
        <p
          style={{
            color: 'var(--vb-text-tertiary)',
            margin: 0,
            fontSize: 'var(--vb-font-size-sm)',
          }}
        >
          Audio device selection is introduced in Phase 1 (Audio Core).
        </p>
      </Panel>
    </div>
  );
}
