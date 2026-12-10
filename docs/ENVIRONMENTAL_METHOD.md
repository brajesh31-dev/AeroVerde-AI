# Environmental methodology

AeroVerde AI calculates an indicative particulate-based NAQI from modeled hourly PM2.5 and PM10 concentrations using the breakpoint implementation in [naqi.ts](../server/src/domain/naqi.ts) and [shared breakpoints](../shared/src/constants/naqi-breakpoints.ts). It does not implement all pollutants or the official monitoring-station averaging requirements.

The window selection engine compares contiguous modeled two-hour intervals during waking hours, within the next 24 hours. A relatively lower score does not mean safe outdoor exposure. Missing samples are not interpolated by the window selection code. Exposure and emissions estimates use documented assumptions in the domain engine and shared constants and are not individual medical risk predictions.

Data source: [Open-Meteo air quality](https://open-meteo.com/en/docs/air-quality-api). Consult official local advisories for health decisions. The AI layer is intended to explain computed values, not invent new ones; model outputs are not independently validated as medical recommendations.
