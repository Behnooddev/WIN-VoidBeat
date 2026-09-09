// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { CSSProperties } from 'react';

export interface TransportBarProps {
  bpm: number;
  timeSignature: { numerator: number; denominator: number };
  /**
   * Phase 0 has no audio engine wired in yet. Controls are rendered
   * disabled rather than wired to no-ops, so the shell never presents
   * inert buttons as working transport controls.
   */
  connected: boolean;
}

const barStyle: CSSProperties = {
  height: 'var(--vb-transport-bar-height)',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--vb-space-4)',
  padding: `0 var(--vb-space-4)`,
  background: 'var(--vb-surface)',
  borderBottom: '1px solid var(--vb-border)',
};

const buttonGroupStyle: CSSProperties = {
  display: 'flex',
  gap: 'var(--vb-space-2)',
};

function transportButtonStyle(enabled: boolean): CSSProperties {
  return {
    width: 32,
    height: 32,
    borderRadius: 'var(--vb-radius-sm)',
    border: '1px solid var(--vb-border-strong)',
    background: 'var(--vb-surface-raised)',
    color: enabled ? 'var(--vb-text-primary)' : 'var(--vb-text-tertiary)',
    cursor: enabled ? 'pointer' : 'not-allowed',
    font: '600 var(--vb-font-size-sm) var(--vb-font-ui)',
  };
}

const readoutStyle: CSSProperties = {
  font: '500 var(--vb-font-size-md) var(--vb-font-mono)',
  color: 'var(--vb-text-primary)',
  letterSpacing: '0.02em',
};

const statusStyle: CSSProperties = {
  marginLeft: 'auto',
  font: '500 var(--vb-font-size-xs) var(--vb-font-ui)',
  color: 'var(--vb-text-tertiary)',
};

export function TransportBar({ bpm, timeSignature, connected }: TransportBarProps) {
  return (
    <header style={barStyle}>
      <div style={buttonGroupStyle}>
        <button
          type="button"
          disabled={!connected}
          style={transportButtonStyle(connected)}
          title={connected ? 'Play' : 'Audio engine not connected yet (Phase 1)'}
        >
          ▶
        </button>
        <button
          type="button"
          disabled={!connected}
          style={transportButtonStyle(connected)}
          title={connected ? 'Stop' : 'Audio engine not connected yet (Phase 1)'}
        >
          ■
        </button>
        <button
          type="button"
          disabled={!connected}
          style={transportButtonStyle(connected)}
          title={connected ? 'Record' : 'Audio engine not connected yet (Phase 1)'}
        >
          ●
        </button>
      </div>
      <div style={readoutStyle}>
        {bpm.toFixed(1)} BPM · {timeSignature.numerator}/{timeSignature.denominator}
      </div>
      <div style={statusStyle}>{connected ? 'Engine connected' : 'Engine not connected'}</div>
    </header>
  );
}
