# API reference

All endpoints use the same origin as the React app. The source contracts live in shared/src/schemas and are validated with Zod.

| Method | Path                         | Purpose                                     |
| ------ | ---------------------------- | ------------------------------------------- |
| GET    | /api/health                  | Liveness                                    |
| GET    | /api/geocode?q=Delhi         | City lookup                                 |
| GET    | /api/air?lat=28.65&lon=77.23 | Modeled particulate-based NAQI and forecast |
| POST   | /api/plan                    | Personalized routine and impact estimates   |

The plan request wraps a validated UserProfile in an object named profile. See [profile schema](../shared/src/schemas/profile.ts) for household counts, commute, work schedule, exercise, cooking fuel, purifier, language and optional notes and optional boolean `geminiConsent`. Only literal true authorizes a configured Gemini generator; missing or false selects the fallback. Do not provide identifying or medical details. Responses use private cache policies; plans are marked no-store. The server maintains bounded in-memory caches.

Air data is modeled, not official station AQI. A staleMinutes value indicates fallback to cached forecasts; estimates are not medical advice. The plan source indicates either AI or deterministic fallback. Health success does not imply upstream availability.
