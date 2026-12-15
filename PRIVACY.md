# AeroVerde AI privacy and consent

This guide describes the current application behavior. AeroVerde is for exploration and planning with modeled data. It is not a personal health record. Do not use identifying notes, precise home locations, or medical records in a public demo.

## What the application handles

| Interaction          | What is processed                                                                                                                                                                                                                          | Control available to you                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Search for a city    | The city query. Common cities can use the bundled list; remote geocoding may receive a query for other places.                                                                                                                             | Select a public city instead of entering a private address.                                                                        |
| Use browser location | The browser requests permission. If granted and selected, the app uses coordinates for the location request. Forecast requests to Open-Meteo may contain coordinates.                                                                      | Decline the request and search by city instead. Revoke browser permission through the browser's site settings.                     |
| Generate a plan      | The selected location, household settings, routines, language and other validated form fields.                                                                                                                                             | Use fictional values for a public demo and leave identifying free text out.                                                        |
| Optional external AI | If configured by the operator and explicitly selected, a narrowed prompt includes structured household context and computed facts. Free-text notes, coordinates, location labels, and the consent flag are excluded from the model prompt. | Leave the opt-in unchecked to use deterministic explanations. Browser location permission and model consent are separate controls. |

## Server storage, caching and logging

There is no end-user account or durable plan database in this implementation. Generated plans use private, no-store HTTP responses, but the server has a bounded **in-memory** plan cache with a maximum one-hour lifetime. Forecast and geocoding caches are separate; the [architecture guide](docs/ARCHITECTURE.md) describes their scope. Consent is included in the plan cache key, so a request without consent does not retrieve an AI explanation from the opted-in cache partition.

Application request logging is configured to avoid logging input query strings, cookies, headers, and client IPs. Hosting and upstream services can have their own logs and retention policies, which this application does not control. Avoid sending private data assuming that clearing a browser permission removes provider logs or previously submitted requests.

## Local and public modes are different

- The public Render demo is intended to run without Gemini credentials; online data fetching for city lookup or forecast can still occur.
- The static GitHub Pages showcase is a separate site with screenshots and project information. It has no plan endpoint.
- Workspace tests use fixtures and mocks. Do not use personal data in tests, commits, issues, PRs or artifacts.
- Operators considering a provider change should review that provider's current privacy terms, document changed data flows, and update the consent and cache tests before enabling it.

To report a privacy or security concern, follow [SECURITY.md](SECURITY.md). For request-by-request detail see [network boundaries](docs/NETWORK_BOUNDARIES.md) and [architecture](docs/ARCHITECTURE.md).
