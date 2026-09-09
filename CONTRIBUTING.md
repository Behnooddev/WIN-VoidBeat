# Contributing

## Development setup

See `DEVELOPMENT.md`.

## Repository structure

See `ARCHITECTURE.md`.

## Branching

- `main` is always expected to build and pass tests.
- Create feature branches from `main`: `feature/<short-description>`,
  `fix/<short-description>`.

## Commit conventions

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <summary>

feat(audio): add transport interface
fix(core): correct project version comparison
docs(architecture): document package dependency rules
test(audio): cover transport state transitions
```

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `perf`, `chore`, `build`, `ci`.

## Testing

- Every subsystem change must include or update tests covering
  behavior, not merely existence of a function.
- Run `npm run test` before opening a pull request.

## Code style

- TypeScript, strict mode.
- Formatting is enforced by Prettier (`npm run format`).
- Linting is enforced by ESLint (`npm run lint`).
- Keep modules small and focused; avoid unrelated systems in a
  single file.

## Pull requests

- Fill in the pull request template completely.
- Reference the related issue, if any.
- Describe what was tested and how.
- Update `CHANGELOG.md` under `[Unreleased]` for user-facing or
  architecturally significant changes.
- Update relevant documentation in `docs/` when behavior changes.

## Documentation expectations

Documentation must describe actually implemented behavior. Do not
document planned or partial functionality as complete.
