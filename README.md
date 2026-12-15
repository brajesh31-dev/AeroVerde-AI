<p align="center">
  <img src="assets/branding/readme-cover.svg" width="1200" alt="AeroVerde AI: modeled air-quality forecasts and a daily planner in English and Hindi" />
</p>

# AeroVerde AI

**See how the air changes. Build a plan around it.** AeroVerde brings together hourly air-quality forecasts and a bilingual household planner. The forecast and calculations come from the same deterministic pipeline whether you use the built-in explanation or opt in to Gemini.

<p align="center">
  <a href="https://aeroverde-ai.onrender.com/"><strong>Open the app ↗</strong></a>
  &nbsp;·&nbsp;
  <a href="#screenshots"><strong>Explore the interface</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/QUICKSTART.md"><strong>Run it locally</strong></a>
  &nbsp;·&nbsp;
  <a href="docs/README.md"><strong>Read the docs</strong></a>
</p>

[![CI](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/ci.yml/badge.svg)](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/ci.yml) [![CodeQL](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/codeql.yml/badge.svg)](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/codeql.yml) [![Browser and showcase](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/browser-smoke.yml/badge.svg)](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/browser-smoke.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

| 🌿 Read the forecast                                                 | 🗓️ Compare the day                                                                              | 🔒 Choose the explanation                                                                             |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Inspect modeled particulate levels and see when a forecast is stale. | Compare lower- and higher-pollution windows, then explore a household plan in English or Hindi. | Start with built-in guidance. Gemini is optional, and using it does not change the calculated values. |

The hosted app runs without Gemini. Air-quality values are **modeled estimates**, not official station readings or medical advice. Maintained by [Brajesh Kumar](https://brajesh31.com/) · [Project showcase](https://brajesh31-dev.github.io/AeroVerde-AI/) · [API health](https://aeroverde-ai.onrender.com/api/health) · [Releases](https://github.com/brajesh31-dev/AeroVerde-AI/releases)

## Contents

- [Overview](#overview)
- [Features](#features)
- [Screenshots](#screenshots)
- [Try it without a Gemini key](#try-it-without-a-gemini-key)
- [Architecture](#architecture)
- [Quick start](#quick-start)
- [Configuration](#configuration)
- [API](#api)
- [Environmental methodology](#environmental-methodology)
- [Privacy and consent](#privacy-and-consent)
- [Verification](#verification)
- [Deployment](#deployment)
- [Documentation](#documentation)
- [Limitations](#limitations)
- [Contributing](#contributing)
- [License](#license)

## Overview

AeroVerde AI combines modeled air-quality forecasts, indicative particulate-based NAQI estimates, household routines and optional Gemini explanations. Deterministic TypeScript calculations produce the underlying environmental facts. The fallback does not require Gemini, but it still requires air-quality data. This is an informational planner, not a medical service or an official monitoring station.

## Features

- Search cities or optionally share browser location.
- Display indicative air quality, hourly forecast and relative lower/higher pollution windows.
- Customize household, commute, work, exercise and indoor environment.
- Generate a daily routine, sustainable alternatives and estimated environmental impact.
- Switch the entire interface between English and Hindi.
- Explicitly opt in to optional external Gemini processing; otherwise use built-in guidance.
- Keep generated impact values separate from model-authored explanatory prose.

## Screenshots

The real app, at desktop and mobile widths. These captures come from Chromium CI with no location selected and no Gemini key. The hero above is original vector artwork, not a forecast.

<table>
  <thead>
    <tr><th>Desktop · English</th><th>Mobile · Hindi</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="https://brajesh31-dev.github.io/AeroVerde-AI/screenshots/desktop-en.png"><img src="https://brajesh31-dev.github.io/AeroVerde-AI/screenshots/desktop-en.png" width="660" alt="AeroVerde desktop interface in English before a location is selected" /></a></td>
      <td><a href="https://brajesh31-dev.github.io/AeroVerde-AI/screenshots/mobile-hi.png"><img src="https://brajesh31-dev.github.io/AeroVerde-AI/screenshots/mobile-hi.png" width="235" alt="AeroVerde mobile interface in Hindi before a location is selected" /></a></td>
    </tr>
  </tbody>
</table>

[Desktop in Hindi](https://brajesh31-dev.github.io/AeroVerde-AI/screenshots/desktop-hi.png) · [Mobile in English](https://brajesh31-dev.github.io/AeroVerde-AI/screenshots/mobile-en.png) · [Capture revision and workflow](https://brajesh31-dev.github.io/AeroVerde-AI/capture.json)

## Try it without a Gemini key

| Start here                                                          | What you can verify                                                                                                        |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 🌿 [Static showcase](https://brajesh31-dev.github.io/AeroVerde-AI/) | Review the actual English and Hindi interface captures at desktop and mobile widths. The showcase does not have a backend. |
| 🧪 [Local quick start](docs/QUICKSTART.md)                          | Build the app, test the health route, and verify the workspace using synthetic data without enabling Gemini.               |
| 🛡️ [Privacy and network boundaries](docs/NETWORK_BOUNDARIES.md)     | See what goes to the forecast service, what may go to optional Gemini, and what stays in the app.                          |

No model key is required for the rule-based explanation, but a normal forecast still needs air-quality data. Use fictional inputs and keep optional AI consent off for a local preview. The [verification guide](docs/VERIFICATION.md) explains how to tell the source commit, live app version, and screenshot revision apart.

## Architecture

| Workspace | Responsibility                                                       |
| --------- | -------------------------------------------------------------------- |
| `web/`    | React, Vite, Tailwind CSS, accessible UI and bilingual copy          |
| `server/` | Express API, Open-Meteo providers, validation, rate limits, planning |
| `shared/` | Zod contracts, common types, environmental constants                 |

```mermaid
flowchart TD
  A[React dashboard] --> B[Express API]
  B --> C[Open-Meteo forecasts and geocoding]
  C --> D[Deterministic environmental engine]
  B --> D
  D --> E{Consent and configured Gemini?}
  E -->|Yes| F[Gemini explanations]
  E -->|No or model failure| G[Rule-based guidance]
  F --> H[Validated plan and calculated impacts]
  G --> H
  H --> A
```

See [Architecture](docs/ARCHITECTURE.md) for implementation details.

## Quick start

Use Node.js >=22.22.0 and npm.

```sh
npm ci
npm run build
npm start
```

Open http://localhost:8080. For development run `npm run dev:server` and `npm run dev:web` separately.

## Configuration

Copy `.env.example` to `.env` if needed. For a production container, configure environment variables in the hosting service. Keep any API key server-side and never commit it.

| Variable                     | Purpose                       |
| ---------------------------- | ----------------------------- |
| PORT                         | HTTP port, default 8080       |
| HOST                         | Bind address, default 0.0.0.0 |
| NODE_ENV                     | Runtime environment           |
| LOG_LEVEL                    | Structured logging level      |
| WEB_DIST_DIR                 | Built frontend directory      |
| GEMINI_API_KEY               | Optional provider credential  |
| GEMINI_MODEL / GEMINI_MODELS | Optional model selection      |
| GEMINI_THINKING_LEVEL        | Optional reasoning effort     |

## API

| Method | Endpoint                     |
| ------ | ---------------------------- |
| GET    | /api/health                  |
| GET    | /api/geocode?q=Delhi         |
| GET    | /api/air?lat=28.65&lon=77.23 |
| POST   | /api/plan                    |

The shared profile schema defines the request. Only literal boolean `geminiConsent: true` permits a configured external generator. See [API reference](docs/API_REFERENCE.md).

## Environmental methodology

Modeled hourly PM2.5 and PM10 feed an indicative NAQI calculation. Contiguous forecast windows are compared over the next 24 hours. Impact estimates depend on assumptions about exposure, activity and emissions. Read [Environmental methodology](docs/ENVIRONMENTAL_METHOD.md) and [Open-Meteo data documentation](https://open-meteo.com/en/docs/air-quality-api).

## Privacy and consent

The opt-in is unchecked by default. Missing or false consent selects the deterministic generator, including when Gemini is configured. Consented and non-consented cache entries are distinct. Free-text notes and location labels are excluded from the external prompt. Never enter identifying information or medical records. See [Privacy](PRIVACY.md) and [Security](SECURITY.md).

## Verification

```sh
npm run typecheck
npm run lint
npm run format:check
npm run duplication
npm run test:coverage
npm audit --audit-level=high
npm run build
docker build -t aeroverde-ai .
```

[Initial verified security remediation](https://github.com/brajesh31-dev/AeroVerde-AI/actions/runs/48553393443) passed 560 tests, zero reported npm vulnerabilities, production build and Docker health. The v1.0.0 implementation subsequently passed 563 tests across 52 files, a zero-finding npm audit, CI, CodeQL, Docker and bilingual Chromium. The v1.0.1 documentation patch requires those checks, Pages and public API verification again on its exact commit. See [Actions](https://github.com/brajesh31-dev/AeroVerde-AI/actions) for exact current results.

## Deployment

The Docker image serves the built React frontend and Express API together on Render. GitHub Pages is a separate static showcase, not a functioning backend. See [Deployment](docs/DEPLOYMENT.md).

## Documentation

| Resource                                                  | Purpose                                                 |
| --------------------------------------------------------- | ------------------------------------------------------- |
| [Quick start](docs/QUICKSTART.md)                         | First run and credential-free checks                    |
| [Network boundaries](docs/NETWORK_BOUNDARIES.md)          | Provider boundaries and failure behavior                |
| [Verification evidence](docs/VERIFICATION.md)             | Source, showcase and hosted revision checks             |
| [Architecture](docs/ARCHITECTURE.md)                      | System boundaries and data flow                         |
| [API reference](docs/API_REFERENCE.md)                    | API contracts                                           |
| [Environmental methodology](docs/ENVIRONMENTAL_METHOD.md) | Assumptions and calculation limits                      |
| [Deployment](docs/DEPLOYMENT.md)                          | Hosting and release checks                              |
| [Configuration](docs/CONFIGURATION.md)                    | Runtime and optional AI                                 |
| [Testing](TESTING.md)                                     | Test strategy and historical baseline                   |
| [Accessibility](ACCESSIBILITY.md)                         | Accessible interactions                                 |
| [Security](SECURITY.md)                                   | Security model and reports                              |
| [Privacy](PRIVACY.md)                                     | Consent and data handling                               |
| [Code quality](CODE_QUALITY.md)                           | Engineering standards                                   |
| [Efficiency](EFFICIENCY.md)                               | Caching and performance                                 |
| [Problem alignment](PROBLEM_ALIGNMENT.md)                 | Product scope                                           |
| [Roadmap](ROADMAP.md)                                     | Planned improvements                                    |
| [Changelog](CHANGELOG.md)                                 | Release changes                                         |
| [Troubleshooting](TROUBLESHOOTING.md)                     | Diagnose local, hosted and provider failures            |
| [License scope](LICENSE_SCOPE.md)                         | Original source, third-party notices and provider terms |
| [Provenance](PROVENANCE.md)                               | Historical source licensing evidence                    |

## Limitations

- Forecasts are modeled and may be stale or unavailable. Lower relative pollution does not mean safe air.
- Indicative NAQI is not official station AQI. Estimates are not clinical or individual risk predictions.
- Free hosting may sleep; the first request may be slow.
- No user accounts or durable plan history. The server uses bounded caches.
- External Gemini is optional and disabled in the public demo; the fallback still requires valid forecast data.

## Contributing

See [Contributing](CONTRIBUTING.md), [Code of conduct](CODE_OF_CONDUCT.md) and [Support](SUPPORT.md).

## License

[MIT](LICENSE). Copyright (c) 2026 Brajesh Kumar. Historical licensing evidence is preserved in [Provenance](PROVENANCE.md).
