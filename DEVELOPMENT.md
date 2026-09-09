# Development

## Requirements

- Node.js 20 or later
- npm 10 or later

## Setup

```bash
git clone https://github.com/behnooddev/win-voidbeat.git
cd win-voidbeat
npm install
```

## Common tasks

```bash
npm run dev         # Run the desktop app shell in development mode
npm run build        # Build all packages and apps
npm run test          # Run all test suites
npm run typecheck      # Type-check all workspaces
npm run lint            # Lint all workspaces
npm run format           # Format the repository with Prettier
```

## Workspace structure

See `ARCHITECTURE.md` for the package layout and dependency rules.

## Adding a package

1. Create `packages/<name>` with its own `package.json`, `tsconfig.json`,
   and `src/index.ts` public entry point.
2. Add the package to the relevant `tsconfig.base.json` references if
   it is consumed by another workspace at build time.
3. Document the package's responsibility in `ARCHITECTURE.md`.

## Coding conventions

See `CONTRIBUTING.md` for code style, commit conventions, and pull
request expectations.
