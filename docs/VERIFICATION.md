# Verification and release evidence

A successful run is evidence for its exact commit, not for every version currently available on the internet. Keep source, static showcase, and deployed app evidence separate.

| Claim                                      | Where to look                                                                                                                                 | Acceptance evidence                                                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Source compiles and tests pass             | [CI](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/ci.yml)                                                                  | Exact commit, successful test and build jobs, dependency audit and container health check                               |
| Static analysis completed                  | [CodeQL](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/codeql.yml)                                                          | Exact successful scan and open findings reviewed separately                                                             |
| Web app behaves on desktop and mobile      | [Browser workflow](https://github.com/brajesh31-dev/AeroVerde-AI/actions/workflows/browser-smoke.yml)                                         | Actual built interface, desktop/mobile Chromium, English/Hindi, no AI credential                                        |
| Showcase reflects the browser run          | [Capture manifest](https://brajesh31-dev.github.io/AeroVerde-AI/capture.json)                                                                 | Expected source commit and run ID, and all four screenshots available                                                   |
| Hosted app serves the intended release     | [Health endpoint](https://aeroverde-ai.onrender.com/api/health) and [GitHub releases](https://github.com/brajesh31-dev/AeroVerde-AI/releases) | Confirm both availability and the deployed revision; do not infer that a green Pages run updated Render                 |
| Dependency, code and secret alerts checked | [GitHub security](https://github.com/brajesh31-dev/AeroVerde-AI/security)                                                                     | Review the open alert state for the appropriate branch. Record disabled or inaccessible scans as unverified, not clean. |

## Before marking a maintenance pass complete

Use a clean checkout or verify the working tree. Run `npm run check`, `npm run build`, and compare demo artifacts with their declared revision. Check rendered documentation links, the docs table of contents and diagrams, and the public author and license links. For UI changes verify both languages, a narrow viewport, keyboard navigation and the same fallback behavior with or without optional location permission.

Decide separately whether publishing is needed. A docs update should not move an existing version tag, change the application release, or silently deploy to Render. Use the [deployment guide](DEPLOYMENT.md) for an explicitly approved release. Do not include raw user input in logs or check evidence.

When recording a result in a PR, use: **commit → workflow/run → result → limitations**. Example: `<sha> → Browser smoke tests → English/Hindi desktop/mobile passed → static showcase only; Render unchanged`.
