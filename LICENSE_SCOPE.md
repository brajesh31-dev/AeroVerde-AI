# AeroVerde AI license scope

The root [MIT license](LICENSE) applies to the project's software and associated documentation where the project has licensing rights. The separate [provenance record](PROVENANCE.md) retains the historical notice for the imported snapshot. Preserve both notices when redistributing code to which they apply. The application branding identifies the current maintainer; it does not replace a third-party notice or grant rights beyond the applicable license.

| Material                              | Where to verify the applicable terms                                                                                                                              |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Project source and docs               | Root license and the historic notice in the provenance record                                                                                                     |
| npm dependencies                      | Licenses shipped by the exact dependency versions in the locked tree; the root license does not relicense them                                                    |
| Open-Meteo data and services          | The provider documentation and applicable terms, separate from this repository's code license                                                                     |
| Optional Gemini responses and service | The provider terms for your configuration and use; the repository license does not cover the service itself                                                       |
| Captures and branding                 | Inspect the included assets and their sources; preserve applicable notices. Do not assume ownership of external logos, images or data displayed in an app capture |

Before assembling a public archive, inspect the actual bundle rather than only the repository. Keep the applicable source notices and any redistribution notices for bundled third-party works. If a dependency or asset changes, confirm its terms before publishing. The [release verification guide](docs/VERIFICATION.md) explains how to verify the current artifact without changing an existing release.
