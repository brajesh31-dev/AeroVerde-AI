# Intended use and limitations

AeroVerde AI is an informational demonstration of air-quality forecasting and routine planning. It is not a government monitoring product, emergency warning system, medical device, or substitute for professional advice.

## Interpreting the app

- The particulate-based index is computed from modeled PM2.5 and PM10, not all official pollutants or station measurements.
- A lower modeled forecast window is a comparison against other windows, not permission to treat conditions as safe.
- Routine suggestions and impact estimates are based on inputs and assumptions. They do not account for an individual's medical history or measure actual exposure.
- Optional AI text can be inaccurate even if it passes formatting checks. The built-in fallback is deterministic, not clinical guidance.
- The air-quality service may be unavailable or return older data. The health endpoint confirms that the application responds; it does not certify live upstream data.

Consult applicable official air-quality guidance and qualified support for decisions about health, exposure, or emergencies. For the computation and its evidence see [environmental methodology](docs/ENVIRONMENTAL_METHOD.md), and for data handling see [privacy](PRIVACY.md).
