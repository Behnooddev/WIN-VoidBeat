// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import type { CSSProperties } from 'react';

export interface NavRailItem {
  readonly id: string;
  readonly label: string;
}

export interface NavRailProps {
  items: readonly NavRailItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

const railStyle: CSSProperties = {
  width: 'var(--vb-nav-rail-width)',
  flexShrink: 0,
  background: 'var(--vb-surface)',
  borderRight: '1px solid var(--vb-border)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  paddingTop: 'var(--vb-space-2)',
};

function itemStyle(active: boolean): CSSProperties {
  return {
    border: 'none',
    background: 'transparent',
    color: active ? 'var(--vb-text-primary)' : 'var(--vb-text-tertiary)',
    borderLeft: active ? '2px solid var(--vb-focus)' : '2px solid transparent',
    font: '500 var(--vb-font-size-xs) var(--vb-font-ui)',
    padding: 'var(--vb-space-3) var(--vb-space-1)',
    cursor: 'pointer',
    transition: `color var(--vb-motion-fast), border-color var(--vb-motion-fast)`,
  };
}

/**
 * Vertical navigation between VoidBeat's environments (Home, Studio,
 * Beat, Sound, Mixer, Live, Library, Settings). Kept narrow and
 * label-driven rather than icon-only, so the environment is legible
 * without relying on icon literacy.
 */
export function NavRail({ items, activeId, onSelect }: NavRailProps) {
  return (
    <nav style={railStyle} aria-label="Environments">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          style={itemStyle(item.id === activeId)}
          aria-current={item.id === activeId ? 'page' : undefined}
          onClick={() => onSelect(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
