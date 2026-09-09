# Testing

## Framework

Vitest, run per-workspace (`npm run test --workspace=<name>`) or for
the whole repository (`npm run test`).

## Current coverage (Phase 0)

- `@voidbeat/core`: project model creation, project format migration
  error paths, structured logger level filtering and data passthrough.
- `@voidbeat/audio`: engine lifecycle state machine (valid and
  invalid transitions, listener notification/unsubscription), audio
  context bootstrap (creation, reuse, failure wrapping, suspend/
  resume/dispose delegation), the `NotImplementedError` helper.
- `@voidbeat/ui`: a token contract test asserting every custom
  property the shared components depend on is defined in
  `tokens.css`.
- `@voidbeat/desktop`: the environment navigation list matches the
  eight environments defined in the product specification and has
  unique ids.

No end-to-end or full DOM-rendering tests exist yet; there is no
functional audio path to exercise end-to-end at this phase.
