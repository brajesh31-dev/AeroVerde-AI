# AeroVerde API reference

The React app and Express API use the same origin in a complete application deployment. There is no API behind the static Pages showcase. See the [shared schemas](../shared/src/schemas/) for the authoritative request and response types.

| Method and route                              | Input                                  | Success establishes                                                                        |
| --------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------ |
| `GET /api/health`                             | None                                   | The process responds with `{"status":"ok"}`. It does not contact an upstream provider.     |
| `GET /api/geocode?q=<query>`                  | A city search query                    | The geocoding layer returned matching places. It does not prove forecast availability.     |
| `GET /api/air?lat=<latitude>&lon=<longitude>` | Two coordinate query parameters        | A modeled forecast or an eligible cached snapshot was returned. Inspect the age indicator. |
| `POST /api/plan`                              | JSON object with a validated `profile` | A plan was returned with forecast facts, routine text, impacts and explanation source.     |

## Credential-free health check

```sh
curl --fail --silent http://127.0.0.1:8080/api/health
```

When the hosting environment supplies a valid Render commit ID, the health route also returns `X-AeroVerde-Commit` so operators can verify the deployment independently of the showcase. The header is not required for local operation.

## Plan inputs and outputs

The body wraps a [profile](../shared/src/schemas/profile.ts) in `profile`. The profile schema defines location, household counts, language, commute, work and exercise settings, cooking fuel, purifier use and optional notes. The API validates the values; editing free-form text cannot substitute for valid fields. Use fictional household values when testing.

- Only a literal boolean `geminiConsent: true` plus an eligible server configuration permits optional Gemini processing. An omitted or false value selects rule-based guidance.
- `source: "ai"` or `"fallback"` describes the explanation, not how pollutant and impact figures were calculated.
- Forecast age and generation time refer to different things. An eligible older snapshot can be used when upstream retrieval fails; the plan itself can be generated later.
- A plan response is marked no-store. Bounded server-side caches still exist, and separate consent values cannot share the same plan cache entry.

## Handling failures

Treat invalid or excessive inputs as input problems rather than retrying them unchanged. Check the body error code and fix the specified field. If a city cannot be resolved, use a different city search rather than sending repeated identical requests. For temporary upstream failures or rate limits, slow down and avoid repeated immediate calls. Do not treat liveness success as evidence that location or forecast requests must succeed.

See [network boundaries](NETWORK_BOUNDARIES.md), [troubleshooting](../TROUBLESHOOTING.md), and [verification](VERIFICATION.md) for credential-free checks and deployment evidence.
