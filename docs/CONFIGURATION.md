# Configuration

Use Node.js 22.22 or newer and npm workspaces. The root .env.example documents optional credentials. In production, set environment variables in Render rather than uploading .env. GEMINI_API_KEY and GEMINI_MODEL(S) must both be configured for external inference. The public deployment deliberately has neither.

A request must also contain explicit geminiConsent: true to invoke the configured generator. A missing or false value selects the deterministic engine. External prompts exclude free-text notes and location labels; review Google terms and data handling before enabling this mode. Rate limits and bounded caches protect the service from excessive requests. Environment configuration is validated by server/src/config.ts.

Health is liveness only; test data provider availability separately. Use the Docker build and health check before deploying.
