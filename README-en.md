<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-settlement-docs/main/docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png" width="100%" alt="dsh-settlement-docs real tool-result card: the settlement_check call expanded in the DeepSeek Harness Web UI, showing its input arguments and the tool's genuine check result (14 checklist items: 2 required missing, 1 short copies, 1 unstamped, 1 optional missing; completeness 66.67% (8/12 required), 4 blocking / 1 info; the same turn's `settlement_export` writes the 15-row review worksheet)">

<sub>Real screenshot (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): the Web UI rendering of the <code>settlement_check</code> tool result — the input is the repo's `samples/quickstart/input/` 房建 checklist (14 items, byte-identical to the built-in template) and the 2026-11 submission (11 files) and the output is the tool's genuine check result (14 checklist items: 2 required missing, 1 short copies, 1 unstamped, 1 optional missing; completeness 66.67% (8/12 required), 4 blocking / 1 info; the same turn's `settlement_export` writes the 15-row review worksheet). The session is a fixture built from the real tool output and loaded by the host, not a mockup.</sub>

# dsh-settlement-docs

**Check a construction final-settlement document checklist against what was actually submitted — missing documents, short copies, missing signatures/stamps, optional documents absent → a review worksheet CSV.**

A purely local completeness checker for DeepSeek Harness: read one checklist CSV and one actual-submission CSV, align them item by item, compute the completeness rate, and export a reviewable worksheet that opens cleanly in Excel — file names, copy counts and signature/stamp markers only; no file contents are read, and nothing is uploaded, networked or sent to a model.

Last verified on DeepSeek Harness `dsh-v0.3.0-rc.4` (2026-12-18).

[Install](#three-step-setup) · [Configuration](#configuration) · [FAQ](#faq) · [简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-%3E%3D0.2.1--rc.3%20%3C0.4.0%20%7C%7C%20%3E%3D0.2.3--0%20%3C0.3.0--0-4B67B4?style=flat-square&labelColor=2B3245)](#compatibility)
[![npm](https://img.shields.io/npm/v/dsh-settlement-docs?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-settlement-docs)
[![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-settlement-docs/ci.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-settlement-docs/actions/workflows/ci.yml)
[![Node](https://img.shields.io/badge/node-%3E%3D24.9.0%20%3C25-339933?style=flat-square&labelColor=2B3245)](#compatibility)

[![Stars](https://img.shields.io/github/stars/PerryLink/dsh-settlement-docs?style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-settlement-docs/stargazers)
[![npm downloads](https://img.shields.io/npm/dm/dsh-settlement-docs?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-settlement-docs)

```sh
dsh plugin --profile <profile> add dsh-settlement-docs
```

</div>

<sub>Community plugin, not affiliated with DeepSeek. Canonical repository: <https://github.com/PerryLink/dsh-settlement-docs>. Status: alpha / public-synthetic / partial / not counted / not GA — no customer data, no customer evidence, and no production-readiness claim.</sub>

## What it is

Align “which final-settlement documents should have been handed over” with “what actually arrived”: list missing documents, short copies, missing signatures/stamps and optional documents absent, compute a completeness rate, then export a reviewable worksheet CSV — it reads only file names, copy counts and signature/stamp markers from the CSV, never the file contents, and it never uploads, networks or calls a model.

- **Fits:** settlement document controllers at a main contractor, subcontractor, owner or supervisor doing a pre-submission completeness self-check; a fixed project type (housing / municipal / decoration) with a checklist of tens of items; needing one list of what is missing, how many copies short, and which stamp is absent; needing a worksheet that opens cleanly in Excel.
- **Does not fit:** replacing archive acceptance, completion filing or legal advice; OCR of scanned PDFs/images (CSV only, file contents are never read); judging whether a document is genuine or a signature is authorised; multi-project / multi-section ledgers (one project checklist per run).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-settlement-docs/main/docs/assets/dsh-settlement-docs-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-settlement-docs/main/docs/assets/dsh-settlement-docs-flow-v5-light.svg" width="100%" alt="dsh-settlement-docs structure: the checklist CSV (code/name/required copies/required) and the submission CSV (code/filename/copies/signed/stamped) join on the document code into 14 lines; each line walks four gates — not submitted → missing or optional_missing, short copies → copies_short, not signed → unsigned, not stamped → unstamped, and only 4/4 is complete; the scoreboard reports 66.67% (8/12 required), 64.29% overall (9/14) and 4 blocking / 1 info; settlement_export writes the 15-row worksheet under $DSH_HOME/dsh-settlement-docs/exports/">
</picture>

## Three-step setup

1. **Install** (pick one channel):

   ```sh
   # npm channel (recommended, published releases)
   dsh plugin --profile <profile> add dsh-settlement-docs
   # git channel (latest main; equivalent to git+https://github.com/PerryLink/dsh-settlement-docs.git)
   dsh plugin --profile <profile> add github:PerryLink/dsh-settlement-docs
   # tarball channel: pnpm pack in this repo, then
   dsh plugin --profile <profile> add ./dsh-settlement-docs-<version>.tgz
   ```

2. **Minimal config** (no Config keys at all; `cordis.patch.yml` only inserts this row):

   ```yaml
   - insert:
       - id: dsh-settlement-docs
         name: 'dsh-settlement-docs'
   ```

3. **Verify it mounts**:

   ```sh
   dsh --profile <profile> --dump-config | grep dsh-settlement-docs
   node samples/quickstart/run.mjs --check
   ```

**Uninstall**: `dsh plugin --profile <profile> remove dsh-settlement-docs` (or remove the row from the profile patch).

## Core capabilities

Tool names are stable API; tool descriptions stay in English to match runtime output.

| Tool | Purpose | Risk |
|---|---|---|
| `settlement_template` | Generate the built-in checklist template CSV for a project type (housing / municipal / decoration, 12+ items each); returns text and counts | R0 |
| `settlement_check` | Compare checklist vs submission: missing, short copies, missing signature/stamp, optional absent, completeness rate | R0 |
| `settlement_export` | Re-run the check and write the worksheet CSV (UTF-8 BOM); returns path, rows, bytes and sha256 | R1 local write |

- **Checklist-driven** — one checklist CSV and one submission CSV are aligned by document code; a code that does not match stops the run instead of silently counting a missing document as submitted.
- **Four issue types + completeness rate** — missing, short copies, unsigned and unstamped are counted separately; the required completeness rate covers required documents only, and a second overall rate includes optional documents.
- **Optional documents never block** — a missing optional document is reported as `optional_missing`, does not lower the required rate, and still appears in the issue list and the worksheet.
- **Reviewable worksheet** — one row per checklist line with issue type and message; UTF-8 BOM so Excel opens it cleanly, and the export result carries a sha256.
- **Purely local** — no network, no model call, no upload; source CSVs are read-only and never modified.

## Input

- **Checklist CSV:** UTF-8, header `code,name,required_copies,required` (the equivalent Chinese column names are also accepted). Column order is free and extra columns are ignored.
  - `required_copies` is a positive integer; `required` is yes/no (the Chinese markers are also accepted).
  - Every document code appears once; the checklist cannot be empty (header-only is also rejected).
- **Actual-submission CSV:** UTF-8, header `code,filename,copies,signed,stamped` (the Chinese header is also accepted).
  - `copies` is a non-negative integer; `signed`/`stamped` are yes/no (also accepts several Chinese markers, `true`, `0`, and blank means “no”).
  - Every code appears once. A header-only file means “nothing submitted” and is valid (0% completeness).

Accepted Chinese headers (also valid):

```text
资料编码,资料名称,应有份数,是否必需
资料编码,文件名,份数,签字,盖章
```

- **Project templates:** housing (14 items / 12 required), municipal (13 / 12), decoration (12 / 11).
- **Sample:** `samples/quickstart/input/checklist-housing.csv` (14 items, byte-identical to the housing template) and `submitted-2026-11.csv` (11 files). Synthetic only (codes, file names and copy counts are invented).

## Output

- `settlement_template`: built-in checklist template CSV text, project type, total/required/optional item counts, bytes and sha256. **No file is written.**
- `settlement_check`: `summary` (checklist items, submitted, missing, short copies, unsigned, unstamped, optional missing, completeness rate, blocking/info counts), an `issues` list in checklist order, and merged per-item `items`.
- `settlement_export`: review worksheet CSV (UTF-8 BOM, opens cleanly in Excel), one row per checklist line with issue type and message; written to `$DSH_HOME/dsh-settlement-docs/exports/`; returns path, rows, bytes and sha256. Without `filename` it writes `settlement-check.csv` (same-name files are overwritten).
- The source CSVs are never modified; no upload, no network, no model call.

### Check rules

1. **Missing required** — a required code absent from the submission → `missing`, blocking.
2. **Optional absent** — an optional code absent → `optional_missing`, info only; does not lower the required rate.
3. **Short copies** — `submitted < required` → `copies_short`; equal or more is fine.
4. **Unsigned / unstamped** — `signed` or `stamped` is “no”/blank → `unsigned` / `unstamped`; both can hit one line.
5. **Unknown code** — a submitted code not in the checklist → `E_SETTLEMENT_UNKNOWN_CODE`; the whole check stops.
6. **Duplicate code** — the same code twice in either list → `E_SETTLEMENT_DUP_CODE`.
7. **Complete** — submitted + enough copies + signed + stamped; `items[].complete=true` only then.
8. **Empty checklist** — empty or header-only → `E_SETTLEMENT_EMPTY`. A header-only submission is valid (= nothing submitted).

## Example

Paste this one line into the agent:

```text
帮我把这份竣工结算资料核对一下：缺哪些、份数够不够、有没有没签字的，再把核对表导出来。
```

Reproduce the bundled sample and compare with the golden file:

```sh
node samples/quickstart/run.mjs --check
```

![dsh-settlement-docs quickstart terminal output](https://raw.githubusercontent.com/PerryLink/dsh-settlement-docs/main/docs/assets/quickstart.png)

![dsh-settlement-docs quickstart terminal output](https://raw.githubusercontent.com/PerryLink/dsh-settlement-docs/main/docs/assets/dsh-settlement-docs-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*The animated version of the same run.*

This is a real run: a 14-item housing checklist (12 required / 2 optional) against 11 submitted files — **2 required + 1 optional missing**, **1 short copy** (settlement book 1/3), **1 missing stamp** (concealed-works record), no missing signatures. The completeness rate is **66.67% (8/12 required)** and **64.29% (9/14) overall**, with **4 blocking + 1 info** issues and a 15-row worksheet (1,638 bytes). `samples/quickstart/expected/result.json` is the real stdout of `node samples/quickstart/run.mjs --json`, not hand-written; the raw log is [`docs/assets/quickstart.log`](docs/assets/quickstart.log).

## Configuration

This plugin has **no Config keys** — it is fully usable once mounted, and every tunable lives on the three tools' call arguments:

| Tool | Parameter | Required | Meaning |
|---|---|---|---|
| `settlement_template` | `project_type` | yes | Project type: `housing`, `municipal` or `decoration` (the Chinese names are also accepted) |
| `settlement_check` | `checklist_csv` | yes | Checklist CSV text (the tool surface takes the file content directly) |
| `settlement_check` | `submission_csv` | yes | Actual-submission CSV text |
| `settlement_export` | `checklist_csv` | yes | Same as above |
| `settlement_export` | `submission_csv` | yes | Same as above |
| `settlement_export` | `filename` | no | Export file name, `[A-Za-z0-9._-]` only, at most 120 characters; defaults to `settlement-check.csv` |

Call example (tool surface):

```sh
# 1) generate a template (tool surface)
#    settlement_template({ project_type: "housing" })

# 2) check (tool surface)
#    settlement_check({ checklist_csv, submission_csv })

# 3) export the worksheet (tool surface)
#    settlement_export({ checklist_csv, submission_csv, filename: "settlement-check-2026-11.csv" })
```

For tests, the `DSH_SETTLEMENT_DOCS_HOME` environment variable overrides the local write root; by default it is exactly `$DSH_HOME/dsh-settlement-docs`.

## FAQ

<details>
<summary>How is the completeness rate computed?</summary>

**Rate = complete required documents ÷ all required documents**, rounded to 2 decimals. A document is complete only when it is submitted, has enough copies, is signed and is stamped. `summary.overall_rate_pct` is the same calculation including optional documents; the worksheet has a per-line completeness column.

</details>

<details>
<summary>Why doesn't a missing optional document block?</summary>

“Optional” means it can be absent at submission, so it produces an info-level issue and does not lower the required completeness rate; it is still listed in `issues` and in the worksheet as `optional_missing`. A submitted optional document with a copy/signature/stamp defect is also reported at info level.

</details>

<details>
<summary>Why does an unknown submission code abort the check?</summary>

Silently ignoring a mismatched code would inflate the rate — a typo of `JS-08` as `JS-09` would mark `JS-09` as received while `JS-08` still looks missing. `E_SETTLEMENT_UNKNOWN_CODE` stops the run and lists every unknown code. A duplicate code in either list is `E_SETTLEMENT_DUP_CODE`.

</details>

<details>
<summary>What happens when the signature or stamp cell is blank?</summary>

A blank cell means “no” and raises the same issue as an explicit no. The **column itself cannot be missing**: an absent `signed` or `stamped` header is `E_SETTLEMENT_CSV_ROW`, because that usually means the header was copied wrong.

</details>

<details>
<summary>Does it modify or upload my CSV? Can it read Excel directly?</summary>

It never modifies, uploads or sends the CSV over the network. Save the sheet as **CSV UTF-8** first. Excel-written UTF-8 CSVs with a BOM are accepted.

</details>

<details>
<summary>Can the built-in template be used as the official checklist?</summary>

Not as a statutory register. It is a **minimal starting point** (housing 14, municipal 13, decoration 12) covering the most common settlement-submission documents; local filing, special acceptance and contract requirements usually add more. Treat it as a skeleton and follow the contract and local archive rules.

</details>

## Permissions

Read: the checklist CSV and actual-submission CSV the user names (sample: `samples/quickstart/input/`); nothing else.
Write: `$DSH_HOME/dsh-settlement-docs/exports/` (review worksheet CSV) only; source files are not modified.
Network: no.
External systems: none.

`settlement_template` and `settlement_check` are **R0** (read-only; the template lives in memory). `settlement_export` is **R1** (local write under `$DSH_HOME/dsh-settlement-docs`). `DSH_SETTLEMENT_DOCS_HOME` can override the local write root for tests; by default it is exactly `$DSH_HOME/dsh-settlement-docs`.

## Acceptance evidence

Public/synthetic fixtures live in `samples/quickstart/`; `ACCEPTANCE.csv` records the checks, and every row except the quickstart row is `counted=false`.

| req_id | metric | threshold | actual | pass | source | counted |
|---|---|---|---|---|---|---|
| SD-A05 | missing documents | 2 required + 1 optional | required=2 optional=1 | true | public/synthetic | false |
| SD-A08 | completeness rate | 66.67% (8/12) | 66.67% (8/12) | true | public/synthetic | false |
| PS1-QS01 | quickstart golden | 1/1 | 1 | true | synthetic/quickstart | true |

*Fixture-backed acceptance rows, not a customer run; no output was invented.*

## Boundaries and known limits

- **Completeness only, not content**: it does not verify amounts, whether a variation is valid, signatory authority or document authenticity.
- **One line per document**: merge split files into one code; duplicate codes fail with `E_SETTLEMENT_DUP_CODE`.
- **No PDF/image reading**: only filename, copy count and signature/stamp markers in the CSV; no OCR.
- **Template is not a statutory register**: follow the contract and local filing requirements.
- **One project/section per run**: split multi-section projects into separate checklists.
- Public/synthetic fixtures only; alpha/partial, not counted, no GA or production-readiness claim.

## Compatibility

| Dimension | Status |
|---|---|
| Harness | `dsh >=0.2.1-rc.3 <0.4.0 \|\| >=0.2.3-0 <0.3.0-0` |
| Node | `>=24.9.0 <25` |
| Platforms | All; local files only |
| Data | No network, no model call, no upload |

## Ecosystem & quality

- [npm package page](https://www.npmjs.com/package/dsh-settlement-docs) (version and downloads)
- [CI workflow](https://github.com/PerryLink/dsh-settlement-docs/actions/workflows/ci.yml) (`ci.yml`: build, lint, typecheck, tests, acceptance gate)
- [Troubleshooting](TROUBLESHOOTING.md) (5 error codes written as symptom / cause / action)
- [Ecosystem knowledge base](https://perrylink.github.io/dsh-plugin-guide/) — plugin development guide · selection data · maintenance criteria

## Related projects

- [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) (contract-baseline progress payment)
- [dsh-contract-pack](https://github.com/PerryLink/dsh-contract-pack) (contract clauses and registers)
- [dsh-construction-pack](https://github.com/PerryLink/dsh-construction-pack) (construction scenario bundle)

## Development

```sh
pnpm install --frozen-lockfile
pnpm build && pnpm lint && pnpm typecheck
node --test test/*.test.mjs
node scripts/gate.mjs
```

The README hero is now a **real tool-result-card screenshot**, `docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png`: `settlement_check` was run for real on the repo's `samples/quickstart/input/` 房建 checklist (14 items, byte-identical to the built-in template) and the 2026-11 submission (11 files) (locally executing `tool.execute()` + `tool.output.render()`; inputs come from the repo's own `samples/quickstart` samples and the input construction is recorded in the neighbouring `capture.json`); its output was turned by `make-session.mjs` into a host-validated v4 session fixture, rendered by the DSH dsh-v0.3.0-rc.1 Web UI in an isolated `DSH_HOME`, and captured with Playwright (2026-12-13; capture pipeline: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). The generated older hero, flow and demo images stay in `docs/assets/` for external links and remain illustrative mockups.

Current version `0.2.12` with 73 tests passing (`node --test test/*.test.mjs`). The release gate `node scripts/gate.mjs` = metadata lint + every public acceptance row passing + the quickstart golden row present. The opening banner and structure diagram are generated by [`scripts/gen-readme-assets.py`](scripts/gen-readme-assets.py) (Pillow renders the 1440×576 light/dark webp, a hand-written SVG renders the 1100×660 structure diagram; every number is copied from `samples/quickstart/expected/result.json`; no benchmark data exists, so no evidence chart is emitted) and can be re-run safely; `docs/assets/quickstart.png` is a real run capture kept together with `docs/assets/quickstart.log`.

Topics: `dsh`, `dsh-plugin`, `deepseek-harness`, `settlement`, `completion-documents`, `construction`, `document-checklist`, `csv`, `perrylink`

## Family & thanks

This project is part of the DeepSeek Harness plugin family from [PerryLink](https://github.com/PerryLink) (all Apache-2.0). If it is useful, **a star helps the next person find it** — nothing is gated behind it.

- [@PerryLink](https://github.com/PerryLink) — creator and maintainer: the settlement-document checking engine, CSV parsing and completeness rate, the three tool surfaces, the quickstart golden sample, the troubleshooting guide and the five-language docs.

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>

## License

[LICENSE](LICENSE) (Apache License 2.0) © 2026 dsh-settlement-docs contributors. See also `NOTICE` and `THIRD-PARTY-NOTICES`.

<p align="center"><sub>Apache-2.0 · Community plugin, not affiliated with DeepSeek.</sub></p>
