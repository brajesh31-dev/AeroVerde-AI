# AeroVerde AI quick start

AeroVerde includes a local explanation engine. You can verify the build and the API without a Gemini key or a personal location. A normal forecast request still depends on an upstream air-quality service; the fixture-backed tests are the offline option.

## Choose a starting point

| Goal                                                     | Start here                                                         | Expected result                                                   |
| -------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Browse the interface                                     | Open the [showcase](https://brajesh31-dev.github.io/AeroVerde-AI/) | Screenshots and project information; no working API on this host  |
| Run the application                                      | Build locally and open port 8080                                   | React and Express share one origin                                |
| Verify without internet after dependencies are installed | Run the workspace tests                                            | Services and provider boundaries are exercised with test inputs   |
| Deploy an existing version                               | Read the [deployment guide](DEPLOYMENT.md)                         | Tags, hosted versions and static showcase revisions stay distinct |

## Build locally

Use the project's Node version from [the runtime pin](../.nvmrc), then run:

```sh
npm ci
npm run build
HOST=127.0.0.1 GEMINI_API_KEY= npm start
```

The last command uses POSIX shell syntax. In PowerShell, set `$env:HOST = '127.0.0.1'` and `$env:GEMINI_API_KEY = ''` before running `npm start`. Open `http://127.0.0.1:8080/` and confirm the health endpoint:

```sh
curl --fail --silent http://127.0.0.1:8080/api/health
```

A successful health response shows the application is listening. It does not show that the forecast provider is available or that the displayed values are official measurements.

## Try a fictional scenario

1. Start from the default screen and leave location permission off. For a normal manual demo, select a public city, not a street address or precise personal coordinates.
2. Keep the optional Gemini consent unchecked. Use only fictional household settings. The language switch should let you complete the same flow in English or Hindi.
3. If you generate a plan, inspect its source label. Without an API key, any successful plan uses the rule-based `fallback` source.
4. Check any stale-data message before interpreting a displayed forecast. A modeled or previously cached reading is not an official monitoring station reading, and the app is not medical guidance.

## Run the credential-free checks

```sh
npm run test -w @aeroverde/shared
npm run test -w @aeroverde/server
npm run test -w @aeroverde/web
```

Use the [test guide](../TESTING.md) for browser verification and [API reference](API_REFERENCE.md) for request and error contracts. If build or startup fails, first check the active Node version, the terminal running the server, and whether port 8080 is available. If only forecast lookup fails, investigate upstream availability separately from local server health.
