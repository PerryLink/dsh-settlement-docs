# dsh-settlement-docs

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Deprecated (2026-12-06)**: This plugin is deprecated and hidden from default bundle listings (`dsh.bundle.listedByDefault: false`). For new construction document verification workflows, please migrate to **[dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)**.

Check a construction final-settlement document checklist against what was actually submitted—flagging missing items, short copies, missing signatures/stamps, computing completeness rates, and exporting a review worksheet CSV.

![dsh-settlement-docs tool card](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## Overview

`dsh-settlement-docs` is a local DeepSeek Harness (DSH) plugin built for construction cost settlement and handover archiving. It ships built-in standard checklists for housing, municipal, and decoration projects, deterministically compares a standard `checklist_csv` against an actual `submission_csv`, calculates required and overall completeness rates, and exports a UTF-8 BOM CSV review worksheet.

## Quick Start

### 1. Install the plugin

```bash
dsh plugin add dsh-settlement-docs
```

### 2. Run with the bundled sample

Ask DeepSeek Harness in chat:

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

The plugin reads the bundled sample in `samples/quickstart/input/checklist-housing.csv`, reports missing items and completeness rates, and writes the CSV worksheet to `$DSH_HOME/dsh-settlement-docs/exports/`.

![dsh-settlement-docs quickstart example](docs/assets/quickstart.png)

## Core Capabilities

- **Three built-in project templates**: Retrieve standard final-settlement checklists via `settlement_template` for `housing` (`房建`, 14 items / 12 required), `municipal` (`市政`, 13 items / 12 required), and `decoration` (`装饰`, 12 items / 11 required).
- **Five-dimension gap detection**: `settlement_check` compares checklist vs. submission CSVs and flags `missing`, `optional_missing`, `copies_short`, `unsigned`, and `unstamped` items.
- **Completeness metrics & fail-fast validation**: Computes required and overall completeness rates and fails fast on unknown codes, duplicate codes, empty inputs, or malformed CSV rows.
- **Auditable CSV export**: `settlement_export` writes a UTF-8 BOM CSV worksheet to the plugin export directory and returns its `sha256` digest.

## How It Works

The plugin runs entirely locally with zero runtime dependencies. It validates CSV structure and code uniqueness, evaluates copy counts and sign-off/stamp flags item by item, computes completeness statistics, and optionally exports a checksummed CSV worksheet.

![dsh-settlement-docs workflow](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## Commands, Tools & UI

| Tool | Risk Level | Purpose |
|---|---|---|
| `settlement_template` | R0 (Read-only) | Returns a built-in housing, municipal, or decoration settlement checklist template |
| `settlement_check` | R0 (Read-only) | Compares `checklist_csv` against `submission_csv` and reports gaps and completeness rates |
| `settlement_export` | R1 (Local write) | Exports a UTF-8 BOM review worksheet CSV and returns its `sha256` checksum |

For full parameter details and error codes, see [docs/configuration.md](docs/configuration.md).

## Configuration

No configuration file is required. To override the export base directory, set `DSH_SETTLEMENT_DOCS_HOME` (default: `$DSH_HOME/dsh-settlement-docs`). See [docs/configuration.md](docs/configuration.md) for filename constraints and error codes.

## Security Boundaries, Permissions & Known Limitations

- **Offline & zero network**: Performs no network requests and calls no external services.
- **Confined export path**: `settlement_export` writes exclusively under `$DSH_HOME/dsh-settlement-docs/exports/` and restricts filenames to `[A-Za-z0-9._-]` (max 120 chars).
- **Fail-fast parsing**: Unknown codes (`E_SETTLEMENT_UNKNOWN_CODE`), duplicate codes (`E_SETTLEMENT_DUP_CODE`), empty inputs (`E_SETTLEMENT_EMPTY`), and malformed rows (`E_SETTLEMENT_CSV_ROW`) abort immediately without silent guessing.
- **Deprecated status**: Deprecated on 2026-12-06; new work should use [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check).

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · Zero runtime dependencies
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **2,751** (2026-11-02 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-settlement-docs); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Start from `settlement_template` output and customize item codes to match enterprise archiving standards before passing it as `checklist_csv`.
- Record the returned `sha256` hash alongside exported worksheets for audit trails.
- Migrate to [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check) for active maintenance and broader construction document checks.

## FAQ

**Q: Why is this plugin not listed by default?**
A: It was deprecated on 2026-12-06 (`dsh.bundle.listedByDefault: false`), while remaining installable for legacy workflows during migration.

**Q: Does it run OCR on scanned PDFs or photos to detect stamps?**
A: No. It performs deterministic validation on structured CSV checklists only.

**Q: Will Chinese characters display properly in Excel?**
A: Yes. `settlement_export` writes a UTF-8 BOM header for direct Excel compatibility.

## Ecosystem & Interoperability

- **Recommended replacement**: [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check).
- **Related plugins**: Pairs with [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) for construction billing and settlement workflows.
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

`pnpm run check` executes `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate`.

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
