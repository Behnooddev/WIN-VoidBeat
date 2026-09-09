# Audio Engine

## Current status (Phase 0)

The audio engine currently exists only as TypeScript interfaces
(`packages/audio/src/interfaces/`) plus two implemented, testable
boundary pieces:

- `EngineLifecycle` — validates state transitions
  (`uninitialized → ready → running ⇄ suspended`, with `error`
  reachable from any state and recoverable only back to
  `uninitialized`).
- `AudioContextBootstrap` — owns creation, resume, suspend, and
  disposal of the platform audio context.

No subsystem (Transport, Mixer, Sequencer, Instruments, Sampler,
Effects, Automation, MIDI, Live Engine) has a working implementation
yet. Calling into an unimplemented subsystem is expected to raise
`NotImplementedError` rather than silently succeed.

Full subsystem documentation is written as each subsystem is
implemented, starting in Phase 1 (Audio Core).
