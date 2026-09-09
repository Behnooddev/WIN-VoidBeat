# VoidBeat

VoidBeat is a music creation and live performance environment
combining a digital audio workstation, step sequencer, sampler,
synthesizers, mixing and effects processing, MIDI, automation, and a
real-time live performance mode in a single application.

> Simple enough to play. Powerful enough to create.

## Status

VoidBeat is in early, pre-release development. Phase 0
(Architecture) is in progress: the current state is a working
repository structure, build pipeline, and application shell with
**no functional audio processing yet**. See `ROADMAP.md` for the
full phase plan and `CHANGELOG.md` for exactly what has shipped.

## What it can do today

- Launch an application shell with navigation across the eight
  primary environments (Home, Studio, Beat, Sound, Mixer, Live,
  Library, Settings).
- Nothing else yet. Every environment other than Home and Settings
  is a placeholder that states which phase implements it.

## Supported platforms

The application shell currently runs as a web target (Vite + React).
Desktop packaging is scoped to Phase 13 (Release Engineering) and is
not implemented yet.

## Installation

No packaged builds exist yet. Run from source — see Development
setup below.

## Development setup

Requirements: Node.js 20+, npm 10+.

```bash
git clone https://github.com/behnooddev/win-voidbeat.git
cd win-voidbeat
npm install
npm run dev
```

See `DEVELOPMENT.md` for the full list of workspace commands.

## Building

```bash
npm run build
```

See `BUILDING.md`.

## Testing

```bash
npm run test
```

See `docs/testing/`.

## Project structure

```
packages/
  core/    @voidbeat/core    Project model, versioning, logging, configuration
  audio/   @voidbeat/audio   Audio engine interfaces and engine bootstrap
  ui/      @voidbeat/ui      Design tokens and shared UI components
apps/
  desktop/ @voidbeat/desktop Application shell
docs/                         Architecture and subsystem documentation
```

See `ARCHITECTURE.md` for the full architecture and dependency rules.

## Contributing

See `CONTRIBUTING.md`.

## License

A license has not been selected yet. See `LICENSE`.

## Copyright

Copyright © 2026 Behnood Shafiei. All rights reserved.
