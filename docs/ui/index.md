# UI

## Design tokens

Shared design tokens live in `packages/ui/src/theme/tokens.css` and
are covered by an automated contract test
(`packages/ui/src/theme/__tests__/tokens.test.ts`) that fails if a
token a shared component depends on is removed or renamed.

## Shared components (Phase 0)

- `NavRail` — navigation between environments.
- `TransportBar` — transport readout; controls render disabled until
  an audio engine is connected (Phase 1).
- `Panel` — bordered content grouping.

## Application shell

`apps/desktop` renders the eight primary environments (Home, Studio,
Beat, Sound, Mixer, Live, Library, Settings). All environments other
than Home and Settings are placeholders that state which phase
implements them.
