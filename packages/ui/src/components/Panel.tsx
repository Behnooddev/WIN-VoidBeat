// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { CSSProperties, PropsWithChildren } from 'react';

export interface PanelProps {
  title?: string;
  style?: CSSProperties;
}

const panelStyle: CSSProperties = {
  background: 'var(--vb-surface)',
  border: '1px solid var(--vb-border)',
  borderRadius: 'var(--vb-radius-md)',
  padding: 'var(--vb-space-4)',
};

const titleStyle: CSSProperties = {
  font: '600 var(--vb-font-size-sm) var(--vb-font-ui)',
  color: 'var(--vb-text-secondary)',
  marginBottom: 'var(--vb-space-3)',
};

/**
 * A bordered surface used to group related controls. Intentionally
 * plain — VoidBeat's visual interest comes from waveforms, meters,
 * and pads, not from decorative container chrome.
 */
export function Panel({ title, style, children }: PropsWithChildren<PanelProps>) {
  return (
    <section style={{ ...panelStyle, ...style }}>
      {title ? <div style={titleStyle}>{title}</div> : null}
      {children}
    </section>
  );
}
