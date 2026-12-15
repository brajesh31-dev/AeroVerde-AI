# Network and data boundaries

AeroVerde has three distinct operating surfaces. The live backend serves an app and API, the project showcase contains reviewed static screenshots, and the test suite can exercise the behavior with fakes. Passing one surface does not prove that either of the others is current.

| Boundary                          | What leaves the app                                                                                | What it does not imply                                                                                      |
| --------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Browser → same-origin Express API | A city query or coordinates if provided, or the submitted planning form                            | Opening the static showcase does not invoke this API. A browser geolocation grant does not enable Gemini.   |
| Express → Open-Meteo              | Queries needed for forecast or geocoding when local data and caches do not suffice                 | This is not official monitoring-station AQI, and local explanation mode still needs forecast data.          |
| Express → optional Gemini         | A narrowed structured prompt only when the server is configured and the request explicitly opts in | Free-form notes and location labels are excluded. The model does not calculate pollutant or impact figures. |
| GitHub Actions → GitHub Pages     | Selected static site files, captured screenshots and capture revision metadata                     | No Express server, service credentials, user-profile store or live AI integration is deployed to Pages.     |

## Reading the failure modes

- **Optional AI unavailable:** When validated forecast facts are available, rule-based English or Hindi copy supplies the explanation. The response source is `fallback`.
- **Forecast unavailable with eligible cached data:** The forecast path can reuse older data within its configured window and labels its age. This is not a successful fresh upstream fetch.
- **Forecast unavailable without eligible data:** The server reports the failure. It must not manufacture a reading in order to return a plan.
- **Geocoding unavailable:** Common bundled-city lookups can still work. A successful lookup does not prove that air-quality data for that location can be retrieved.

## Reviewer checklist

1. Exercise the public app with fictional profile details and consent off. Do not copy real household data into logs, issue forms, or screenshots.
2. Use fixture-backed workspace tests for timeouts, invalid data, fallback behavior and cache isolation. A routine CI check should not need an AI credential.
3. Treat the health endpoint as a server liveness check. Verify deployment version separately and compare the showcase capture revision against its own workflow.
4. If a future provider requires extra data, review the new boundary before changing defaults. Update the [privacy policy](../PRIVACY.md), the [configuration guide](CONFIGURATION.md), and the consent tests together.

See [architecture](ARCHITECTURE.md), [deployment](DEPLOYMENT.md), and the [security policy](../SECURITY.md).
