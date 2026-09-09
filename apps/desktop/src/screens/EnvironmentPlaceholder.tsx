// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { Panel } from '@voidbeat/ui';

export interface EnvironmentPlaceholderProps {
  title: string;
  description: string;
  phase: string;
}

/**
 * Shared placeholder for environments whose functionality has not
 * been implemented yet. Explicitly states what phase introduces the
 * real functionality rather than presenting an empty or misleading
 * screen as finished.
 */
export function EnvironmentPlaceholder({ title, description, phase }: EnvironmentPlaceholderProps) {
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
        <h1 style={{ font: '600 var(--vb-font-size-lg) var(--vb-font-ui)', margin: 0 }}>{title}</h1>
        <p style={{ color: 'var(--vb-text-secondary)', maxWidth: 560 }}>{description}</p>
      </div>
      <Panel title="Status">
        <p
          style={{
            color: 'var(--vb-text-tertiary)',
            margin: 0,
            fontSize: 'var(--vb-font-size-sm)',
          }}
        >
          Not implemented yet. Scheduled for {phase}. See ROADMAP.md.
        </p>
      </Panel>
    </div>
  );
}
