# Deployment

AeroVerde AI uses one Node.js Docker service. The compiled Express application serves the Vite build and the API from the same origin.

## Local container

```sh
docker build -t aeroverde-ai .
docker run --rm -p 8080:8080 aeroverde-ai
curl -fsS http://localhost:8080/api/health
```

## Render

Use the [Render Blueprint](../render.yaml) with the free Docker web service configuration. No Gemini key is necessary for the deterministic planner, but it requires valid Open-Meteo air-quality data. Do not configure a Gemini key for the public demo until a provider review is complete; the application requires explicit per-request opt-in.

Health: GET /api/health. This is a process liveness check, not a guarantee that external providers are available. Verify city search, modeled air quality and plan generation separately. Free instances may sleep when idle.

## Release gate

Require TypeScript, lint, formatting, coverage, dependency audit, Docker health and desktop/mobile browser checks. Verify both languages and label actual screenshot captures with their source commit. Do not publish personal location or household information in screenshots.

### Verify without creating a release

Pushes to `main` run CI, CodeQL, and the browser showcase workflow. They do
not publish a GitHub Release. The [release workflow](../.github/workflows/release.yml)
is a separate manual action. Leave **Publish a new version** off to check the
exact commit currently running on Render and the Pages screenshot showcase.
The smoke tests use fictional profiles and never opt in to Gemini. A healthy
process with stale or unavailable forecast data does not pass the full smoke
check.

For an approved new version, the input tag must match the version in
`package.json`, and its release notes must exist in `docs/releases`.
Confirm that CI, CodeQL, and the browser workflow passed on the selected
`main` commit before dispatching. The release job checks the current commit
again before publishing and rejects any existing tag that points elsewhere.
Do not retarget or overwrite an earlier release to publish a maintenance fix.
