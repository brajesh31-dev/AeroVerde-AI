# Security

AeroVerde AI is a public informational application maintained by Brajesh Kumar. It has no user accounts or durable plan database. Security measures reduce risks but are not a guarantee of production-grade privacy or uninterrupted availability.

## Threat model

- Untrusted clients may submit malformed or oversized requests, attempt prompt injection, or exhaust upstream quotas.
- Air-quality and geocoding providers can fail, return partial forecasts or change response contracts.
- Household details and location are potentially sensitive. Avoid entering identifying information or medical details.
- Generated model text may be inaccurate even when it conforms to the expected schema.

## Controls

- Strict Zod request and response validation, bounded input lengths and a 10 kB JSON request limit.
- Per-IP plan and general API rate limits, bounded upstream timeouts and retries.
- Same-origin frontend and API, Helmet security headers and a restricted permissions policy.
- Credentials remain on the server. Request logs omit query strings, cookies, headers and client IPs; model failure logging avoids prompts and output text.
- Gemini is optional. The unchecked-by-default form checkbox sends a literal boolean opt-in only when selected. Missing or false consent selects the deterministic fallback even if a generator is configured. Consent partitions plan cache keys.
- External prompts exclude free-text notes, coordinates, location labels and the consent flag. Structured household data and computed facts are escaped and fenced as untrusted data. Output is schema-validated; impact figures and titles are deterministic.
- Generated plans use private, no-store HTTP responses. The bounded in-memory plan cache retains results for at most one hour. Forecasts can be served from stale cache with an explicit stale indicator.
- The public Render demo uses no Gemini credentials. A provider privacy and terms review is required before enabling external inference.

## Verification

The dependency remediation run on December 10, 2026 passed all 560 then-existing tests, a zero-finding npm audit, a production build and Docker health verification. See the [recorded run](https://github.com/brajesh31-dev/AeroVerde-AI/actions/runs/48553393443). The release candidate adds explicit consent tests; current results must be taken from [GitHub Actions](https://github.com/brajesh31-dev/AeroVerde-AI/actions), not inherited figures.

The release workflow requires the same commit to pass CI, CodeQL, Docker, Chromium and Pages, and verifies the public deployment and fallback. Successful automated checks are not a substitute for independent security assessment.

## Reporting a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/AeroVerde-AI/security) if enabled, or contact the maintainer privately via the contact route in [MAINTAINERS.md](MAINTAINERS.md). Include affected version, reproducible steps, impact and sanitized logs. Do not publish credentials, personal data or exploit details in public issues. Do not perform destructive testing, volumetric load testing or access other users' data.

## Related documentation

[Privacy](PRIVACY.md) · [Configuration](docs/CONFIGURATION.md) · [API reference](docs/API_REFERENCE.md) · [Disclaimer](DISCLAIMER.md)
