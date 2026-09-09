# Architecture

## Overview

VoidBeat separates real-time audio processing from application state
and presentation. The UI layer never performs real-time audio work
directly; it reads and writes application state and issues commands
to the audio engine through a defined interface boundary.

```
UI
│
├── Application State
│
├── Project Engine
│
└── Audio Engine
    ├── Transport
    ├── Mixer
    ├── Tracks
    ├── Sequencer
    ├── Instruments
    ├── Sampler
    ├── Effects
    ├── Automation
    ├── MIDI
    └── Live Engine
```

## Workspace layout

```
packages/
  core/    @voidbeat/core    Project model, versioning, logging, configuration
  audio/   @voidbeat/audio   Audio engine interfaces and engine bootstrap
  ui/      @voidbeat/ui      Design tokens and shared UI components
apps/
  desktop/ @voidbeat/desktop Application shell (Home, Studio, Beat, Sound,
                              Mixer, Live, Library, Settings)
```

Each package has an explicit public interface (`src/index.ts`).
Cross-package dependencies flow one direction only:

```
apps/desktop → packages/ui → packages/core
apps/desktop → packages/audio → packages/core
```

`packages/audio` never depends on `packages/ui`. UI components never
perform audio processing directly — they call into `@voidbeat/audio`
through its public interface.

## Audio engine boundary

`@voidbeat/audio` defines TypeScript interfaces for every audio
subsystem (`src/interfaces/`). These interfaces are the contract the
rest of the application programs against. Concrete implementations
live in `src/engine/` and are introduced incrementally per the phase
plan in `ROADMAP.md`. As of Phase 0, only the audio context bootstrap
(`src/engine/audio-context.ts`) is implemented; all other engine
modules are interface-only and are marked `NotImplementedError` at
the boundary so that incomplete functionality cannot silently appear
to work.

## Project model and versioning

`@voidbeat/core` defines the project data model
(`src/project/project.ts`) and a schema version
(`src/project/version.ts`). The project format is versioned
independently of the application version so that future format
changes can be migrated without breaking existing projects. See
`docs/project-format/`.

## Phase 0 scope

Phase 0 establishes structure only:

- Workspace, build, lint, format, and test tooling.
- Package boundaries and public interfaces.
- Application shell with navigation between environments, no
  functional audio.
- Copyright and license infrastructure.

No audio processing, project persistence, sequencing, or effects
are implemented in this phase. See `CHANGELOG.md` for exact status.
