# AeroVerde AI configuration

The Express server reads configuration from its environment using [the validated parser](../server/src/config.ts). The example file [`.env.example`](../.env.example) is a list of settings, not a production configuration or proof that a model is available. Never commit a populated `.env` or copy provider keys into a frontend build.

## Runtime reference

| Variable                | Default if omitted | When to change it                                                                                                                                             |
| ----------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PORT`                  | `8080`             | A container or hosting service may supply a port. It must be a valid integer from 1 to 65535.                                                                 |
| `HOST`                  | `0.0.0.0`          | Use `127.0.0.1` for local-only access. Hosted containers must bind where their router can reach them.                                                         |
| `NODE_ENV`              | `development`      | Choose `production` for deployed builds; automated tests can use `test`.                                                                                      |
| `LOG_LEVEL`             | `info`             | Change the logging threshold only when useful. Sanitized evidence is usually sufficient for support.                                                          |
| `WEB_DIST_DIR`          | `web/dist`         | Change only if the server's process needs to serve a different built frontend directory.                                                                      |
| `GEMINI_API_KEY`        | unset              | Optional server-side secret; omitted or blank leaves Gemini disabled.                                                                                         |
| `GEMINI_MODEL`          | unset              | Optional single model ID, used when the ordered list below is unset or blank.                                                                                 |
| `GEMINI_MODELS`         | unset              | Optional comma-separated model IDs, tried in order. Blank entries and duplicates are removed. A nonblank list takes precedence over the single model setting. |
| `GEMINI_THINKING_LEVEL` | unset              | Optional `low`, `medium`, or `high`. Leave blank unless the chosen model and response budget call for it.                                                     |

## Three useful configurations

1. **Local preview:** leave the Gemini key blank, bind to loopback, and follow the [quick start](QUICKSTART.md). No paid provider is needed to test a build or the health endpoint.
2. **Hosted fallback:** supply the host's port and serve the built frontend and API together. Keep model credentials unset. The absence of Gemini does not turn forecast or geocoding requests into offline operations.
3. **Authorized external explanation:** an operator must set a server-side key and at least one model ID. The request must also contain literal boolean `geminiConsent: true`. Missing or false consent selects the rule-based engine even when the server is configured. Operator configuration does not constitute user consent.

## Validate without exposing a credential

Start the service with the intended non-secret configuration; check that the process starts, the app is reachable, and `/api/health` responds. This only checks liveness. Use the fixture-backed test suite to verify consent and provider failure handling. Never attach raw environment dumps to a report. For production configuration, use the hosting platform's environment controls and restart the intended service intentionally.

See [network boundaries](NETWORK_BOUNDARIES.md), [privacy](../PRIVACY.md), and the [deployment guide](DEPLOYMENT.md).
