# dsh-settlement-docs (Marketplace Details)

> **Lifecycle Notice (2026-12-06)**: This plugin is deprecated and hidden from default bundle listings (`dsh.bundle.listedByDefault: false`). It remains available for legacy migration only. For new construction document verification workflows, migrate to `dsh-construction-doc-check`.

## Summary

Deterministically checks a construction final-settlement document checklist against submitted CSV records across housing, municipal, and decoration templates—flagging missing items, short copies, and missing signatures or stamps, calculating completeness rates, and exporting a UTF-8 BOM CSV review worksheet with a `sha256` digest.

## Try This First

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

## Tools

| Tool | Risk Level | Purpose |
|---|---|---|
| `settlement_template` | R0 (Read-only) | Returns built-in housing (14 / 12 required), municipal (13 / 12 required), or decoration (12 / 11 required) checklist templates |
| `settlement_check` | R0 (Read-only) | Compares checklist vs. submission CSV and reports `missing`, `optional_missing`, `copies_short`, `unsigned`, `unstamped`, and completeness rates |
| `settlement_export` | R1 (Local write) | Exports a UTF-8 BOM CSV worksheet to `$DSH_HOME/dsh-settlement-docs/exports/` and returns its `sha256` hash |

## Permissions & Boundaries

- **Offline & zero network**: `network: false`, `external: []`, zero external runtime dependencies.
- **Confined local write**: Writes only under `$DSH_HOME/dsh-settlement-docs/exports/` (base dir configurable via `DSH_SETTLEMENT_DOCS_HOME`), with filenames strictly limited to `[A-Za-z0-9._-]` (max 120 chars).
- **Fail-fast validation**: Immediately aborts with `E_SETTLEMENT_*` error codes on unknown/duplicate codes, empty inputs, or malformed CSV rows.

## Compatibility

- DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- Node.js `^24.22.3 || >=26.13.1`
- License: Apache-2.0
