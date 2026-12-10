# AeroVerde AI

![AeroVerde AI — Intelligent Air Quality and Sustainable Living](assets/branding/banner.svg)

[![CI](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/ci.yml) [![CodeQL](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/codeql.yml/badge.svg)](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/codeql.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Understand your air. Plan your day.**

Maintained by [Brajesh Kumar](https://brajesh31.com/) ([brajesh31-dev](https://github.com/brajesh31-dev), brajesh31).

AeroVerde AI combines modeled air-quality forecasts, indicative NAQI estimates, household routines and optional Gemini explanations. A deterministic fallback provides planning without Gemini, but still requires air-quality data. The project is an informational planner, not a medical service or official monitoring station.

## Features

- City search and optional browser geolocation.
- Current air-quality information and forecast windows.
- Household, commute and daily routine inputs.
- Personalized planning with estimated exposure and emissions impact.
- English and Hindi interface.
- Rule-based fallback when the configured Gemini integration is unavailable.

## Architecture

| Workspace | Responsibility                                                       |
| --------- | -------------------------------------------------------------------- |
| `web/`    | React interface, bilingual copy, user inputs and results             |
| `server/` | Express API, data providers, planning and environmental calculations |
| `shared/` | Zod contracts, common types and constants                            |

See [Architecture](docs/ARCHITECTURE.md) for the inherited implementation details.

## Quick start

Use Node.js >=22.22.0 and npm.

```sh
npm ci
npm run build
npm start
```

For development, run `npm run dev:server` and `npm run dev:web` in separate terminals. Copy `.env.example` to `.env` if needed. The optional Gemini API key belongs on the server only; never commit credentials.

## Verification

```sh
npm run typecheck
npm run lint
npm run test:coverage
npm run build
```

The complete 206-file supplied source snapshot has been imported and rebranded. Its 52 test files are present. The rebranded dashboard passed 560 tests across 52 files (69 shared, 411 server, 80 web), TypeScript, lint, formatting and duplication checks in [the verification run](https://github.com/brajesh31-dev/AeroVerde-AI/actions/runs/48553070231). The dependency audit found issues that were subsequently addressed in the lockfile; final revalidation is required. Historical audit figures are not new AeroVerde AI test results. Follow [GitHub Actions](https://github.com/brajesh31-dev/AeroVerde-AI/actions) for current verification. The application has not yet been publicly deployed under its new identity.

## Engineering documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Testing](TESTING.md)
- [Security](SECURITY.md)
- [Accessibility](ACCESSIBILITY.md)
- [Code quality](CODE_QUALITY.md)
- [Efficiency](EFFICIENCY.md)
- [Problem alignment](PROBLEM_ALIGNMENT.md)
- [Source provenance](PROVENANCE.md)

## License

[MIT](LICENSE). Copyright (c) 2026 Brajesh Kumar. Historical source licensing evidence is retained in the provenance record. See [source provenance](PROVENANCE.md) for the verified source snapshot.
