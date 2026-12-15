# Environmental methodology

AeroVerde AI summarizes modeled particulate data for exploration. Its output is **not** the official station AQI, a guarantee of safe exposure, an individual risk estimate, or a medical recommendation. For decisions about health or an active pollution emergency, refer to official local advisories and appropriate professional guidance.

## From forecast to displayed values

1. The air-quality provider supplies hourly modeled PM2.5 and PM10 values. The model grid may not reflect conditions on a particular street or inside a home.
2. [The NAQI domain calculation](../server/src/domain/naqi.ts) computes indicative particulate sub-indices using the project's [breakpoint constants](../shared/src/constants/naqi-breakpoints.ts). This application does not implement the full pollutant set or official monitoring-station averaging requirements.
3. The window selection engine compares contiguous modeled two-hour intervals during waking hours, within the next 24 hours. Missing samples are not filled by the window selector. A lower-scoring window is a relative comparison, not a safe-exposure determination.
4. The planner combines forecast facts with selected routine inputs and the assumptions in the domain functions. The model, if enabled, explains these findings; it does not replace the calculation or create impact figures.

| Display                                | Meaning                                                                | Important limit                                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Particulate-based index                | An indicative score computed from modeled particulate values           | Not a full regulatory or station AQI                                                                    |
| Relative window                        | A comparison of candidate periods in the forecast horizon              | Weather and pollutant conditions can change; a lower score is not zero risk                             |
| Stale age                              | An older eligible forecast was reused when refresh failed              | Treat the forecast as a cached view, not a newly observed condition                                     |
| Estimated exposure or emissions impact | An illustration driven by selected activity and documented assumptions | Not a personal exposure measurement, a medical risk estimate, or a verified emissions claim             |
| AI or fallback label                   | Which system wrote the text                                            | Both paths depend on the same deterministic facts; neither label certifies scientific or medical advice |

## Reproducibility and limitations

Use the existing boundary tests for particulate breakpoints and fixture-backed time-window tests rather than copying a nominal result out of the live app. Tests demonstrate algorithm behavior for their inputs, not forecast accuracy in a specific city. To reproduce a model-independent result in development, use the same synthetic hourly samples, local time and requested plan settings, with optional AI disabled.

The [Open-Meteo air-quality documentation](https://open-meteo.com/en/docs/air-quality-api) describes the upstream products. See [testing](../TESTING.md) for test scope, [architecture](ARCHITECTURE.md) for the processing boundary, and [disclaimer](../DISCLAIMER.md) for intended use.
