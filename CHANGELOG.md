# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](VERSIONING.md).

## [Unreleased]

### Added

- Repository structure, workspace configuration, and build tooling
  (npm workspaces, TypeScript, ESLint, Prettier, Vitest).
- Copyright and license infrastructure: `LICENSE` (pending selection),
  `COPYRIGHT`, `NOTICE`, `THIRD_PARTY_NOTICES`.
- `@voidbeat/core` package: project model types, project versioning
  scaffold, logging, and configuration modules.
- `@voidbeat/audio` package: audio engine interface definitions
  (Transport, Mixer, Tracks, Sequencer, Instruments, Sampler,
  Effects, Automation, MIDI, Live Engine) and an unimplemented
  reference engine bootstrap.
- `@voidbeat/ui` package: design tokens and a minimal shared
  component set.
- `@voidbeat/desktop` app: application shell with navigation across
  Home, Studio, Beat, Sound, Mixer, Live, Library, and Settings
  environments.
- GitHub repository metadata: issue templates, pull request template,
  CODEOWNERS, Dependabot configuration, and CI workflows.
- Root governance and process documentation.

### Known limitations

- No functional audio processing yet. The audio engine currently
  exposes interfaces and a device/context bootstrap only.
- No project persistence, sequencing, instruments, effects, mixer
  DSP, MIDI I/O, or Live Mode implementation yet.
- License has not been selected; `LICENSE` is a placeholder.

[Unreleased]: https://github.com/behnooddev/win-voidbeat/compare/HEAD...HEAD
