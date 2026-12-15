# Contributing to AeroVerde AI

AeroVerde separates modeled environmental data, deterministic calculations and optional AI wording. Contributions should preserve those boundaries. A successful local demo does not require an AI key, and a successful health check is not evidence that the upstream forecast is available.

## Before opening a change

- Use the bug or accessibility issue form to describe a reproducible case. Include the language, platform and exact behavior.
- Use a fictional household and a public city or mocked forecast. Do not include precise personal coordinates, medical details or credentials.
- Report a suspected vulnerability through [SECURITY.md](SECURITY.md), not in a public issue.
- For behavior changes, agree on the expected result before editing several workspaces. Prefer small, coherent commits; keep file-level changes easy to review.

## Local development and testing

Follow the [quick start](docs/QUICKSTART.md). Use the root workspace and run:

```sh
npm ci
npm run check
npm audit --audit-level=high
npm run build
```

The root check runs type checking, linting, formatting, duplication and coverage. Use a focused test first, then the full root suite. Keep new tests deterministic by injecting fake time and providers where the existing architecture supports that. Do not put a real AI key into routine CI commands.

| If you change…                   | Verify…                                                                                                                      |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Forecast calculations or windows | Input boundaries, missing or stale observations, and the assumptions recorded in [methodology](docs/ENVIRONMENTAL_METHOD.md) |
| Consent, prompts or plan caching | No external generation without explicit opt-in, separate cache behavior, invalid responses, and rule-based fallback          |
| Interface or copy                | Equivalent English and Hindi paths, keyboard focus, a narrow viewport, status labels, and readability                        |
| Public schema or API             | Server request parsing, browser response parsing, and updated [examples or reference](docs/API_REFERENCE.md)                 |
| Deployment or release            | Exact CI revision, the actual artifact, permissions and safe rollback; do not overwrite existing version tags                |
| Documentation                    | Working paths and anchors, verifiable examples and diagrams that reflect the implemented behavior                            |

## What to include in a pull request

Explain what changed, why, and which checks you ran. State whether browser testing used real network services or fakes. Identify any checks you could not reproduce. If there is a visible change, add a screenshot using fictional data and note the language and viewport tested. If the change alters an existing contract, document how users migrate.

Read the [architecture guide](docs/ARCHITECTURE.md), [verification guide](docs/VERIFICATION.md), and [license scope](LICENSE_SCOPE.md) before changing boundaries or bundling third-party work.
