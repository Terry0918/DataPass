# Third-party notices

DataPass original code is MIT. The following works retain their own terms. The standalone HTML embeds the notices under 开源与依据 → 第三方许可原文.

- [Fideslang](https://github.com/ethyca/fideslang/tree/7c27b5a5cfc8a46a299506fdf116383432813518), Ethyca and contributors. [Data categories](https://github.com/ethyca/fideslang/blob/7c27b5a5cfc8a46a299506fdf116383432813518/data_files/data_categories.json) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The source JSON is included unchanged. DataPass extracts the key and English name of each entry for the offline build. Chinese labels, regular expressions and screening heuristics are added by DataPass. No endorsement implied. [Full license](vendor/Fideslang.LICENSE).
- [Papa Parse 5.5.3](https://github.com/mholt/PapaParse/tree/5.5.3), copyright (c) 2015 Matthew Holt. [MIT license](vendor/PapaParse.LICENSE). The minified JavaScript is included unchanged.
- [fflate 0.8.2](https://github.com/101arrowz/fflate/tree/v0.8.2), copyright (c) 2023 Arjun Barrett. [MIT license](vendor/fflate.LICENSE). The UMD file from the npm distribution is included unchanged.
- Raw source URLs and SHA-256 values are in [vendor/sources.json](vendor/sources.json). The build checks vendored files against this local manifest. Updating the manifest requires a new upstream verification.
- Other projects listed in docs/reuse.md are references only. No other project code, third-party legal templates or sample customer records are bundled.
