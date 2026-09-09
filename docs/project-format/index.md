# Project Format

## Current status (Phase 0)

The project model is defined in `packages/core/src/project/project.ts`.
The serialized format is versioned independently of the application
version via `CURRENT_PROJECT_FORMAT_VERSION` in
`packages/core/src/project/version.ts`, currently version `1`.

No file persistence (save/load to disk) exists yet — see Phase 2
(Studio) in `ROADMAP.md`. The migration registry in `version.ts` is
empty because the format has not changed since its introduction.

## Format version history

| Version | Introduced | Notes                        |
|---------|------------|-------------------------------|
| 1       | Phase 0    | Initial in-memory project shape |
