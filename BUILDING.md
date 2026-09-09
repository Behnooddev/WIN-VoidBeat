# Building

## Development build

```bash
npm install
npm run build
```

This builds every workspace package (`packages/*`) followed by every
application (`apps/*`), using each workspace's own `build` script.

## Per-workspace build

```bash
npm run build --workspace=@voidbeat/core
npm run build --workspace=@voidbeat/audio
npm run build --workspace=@voidbeat/ui
npm run build --workspace=@voidbeat/desktop
```

## Production packaging

Production packaging (installable application artifacts per
platform) is introduced in Phase 13 (Release Engineering) and is not
yet implemented. See `ROADMAP.md`.
