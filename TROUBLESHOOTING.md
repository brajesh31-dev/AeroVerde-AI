# Troubleshooting AeroVerde AI

Start by identifying the surface: a local development server, the hosted Render application, or the static GitHub Pages showcase. The showcase cannot respond to an API request or generate a plan.

| Symptom                                  | Check first                                                                                         | What the check tells you                                                                                              |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Install or build fails                   | Compare `node --version` with the pinned local runtime and use `npm ci` from the repository root    | A runtime or lockfile mismatch is separate from an application error                                                  |
| Port 8080 does not answer                | Read the local server terminal and check that only the intended server owns the port                | A successful frontend build does not prove that Express is listening                                                  |
| Health passes but air data does not load | Review the API error, city resolution and upstream availability using a fictional location scenario | The health check indicates liveness, not upstream readiness                                                           |
| City is not listed                       | Try a nearby public city or check the spelling; do not use precise personal locations in reports    | A bundled city match and a remote geocoding result are different paths                                                |
| An older forecast appears                | Check the visible stale-data indicator and the observation time                                     | Cached data can keep the interface usable when the upstream service fails                                             |
| The plan says fallback                   | Check whether consent was explicitly enabled, then whether Gemini was configured                    | Fallback is expected with consent off, an absent key, or a model error; the numerical facts are calculated separately |
| The screenshot and live app differ       | Compare the Pages capture manifest and the hosted deployment revision                               | The screenshot reflects a particular browser run, not necessarily the live app release                                |

## What to include in a report

Provide the commit or version, the affected screen or endpoint, browser/device and interface language, what you expected, and the shortest steps with an invented profile. A redacted error code or screenshot can help. Do not attach real addresses, personal coordinates, names, API keys, or raw profile logs.

Use the [support guide](SUPPORT.md) to select a reporting channel. Report possible security issues privately as described in [SECURITY.md](SECURITY.md). For a clean setup follow the [quick start](docs/QUICKSTART.md); for evidence boundaries and fallbacks read [network boundaries](docs/NETWORK_BOUNDARIES.md).
