// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { useState } from 'react';
import { NavRail, TransportBar } from '@voidbeat/ui';
import { Home } from './screens/Home.js';
import { Settings } from './screens/Settings.js';
import { EnvironmentPlaceholder } from './screens/EnvironmentPlaceholder.js';
import { ENVIRONMENTS } from './environments.js';

function renderEnvironment(id: string) {
  switch (id) {
    case 'home':
      return <Home />;
    case 'settings':
      return <Settings />;
    case 'studio':
      return (
        <EnvironmentPlaceholder
          title="Studio"
          description="Timeline, tracks, and clip editing."
          phase="Phase 2 — Studio"
        />
      );
    case 'beat':
      return (
        <EnvironmentPlaceholder
          title="Beat"
          description="Step sequencing and drum patterns."
          phase="Phase 3 — Beat Engine"
        />
      );
    case 'sound':
      return (
        <EnvironmentPlaceholder
          title="Sound"
          description="Synthesizer and sampler sound design."
          phase="Phase 4 — Instruments"
        />
      );
    case 'mixer':
      return (
        <EnvironmentPlaceholder
          title="Mixer"
          description="Channels, sends, buses, and metering."
          phase="Phase 6 — Mixer"
        />
      );
    case 'live':
      return (
        <EnvironmentPlaceholder
          title="Live"
          description="Clip launching and real-time performance."
          phase="Phase 7 — Live Engine"
        />
      );
    case 'library':
      return (
        <EnvironmentPlaceholder
          title="Library"
          description="Searchable sounds, presets, and projects."
          phase="Phase 9 — Library"
        />
      );
    default:
      return null;
  }
}

export function App() {
  const [activeId, setActiveId] = useState<string>('home');

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <TransportBar bpm={120} timeSignature={{ numerator: 4, denominator: 4 }} connected={false} />
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <NavRail items={ENVIRONMENTS} activeId={activeId} onSelect={setActiveId} />
        <main style={{ flex: 1, overflow: 'auto' }}>{renderEnvironment(activeId)}</main>
      </div>
    </div>
  );
}
