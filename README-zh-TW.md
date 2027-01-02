# dsh-settlement-docs

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **已棄用（2026-12-06）**：本外掛已標記棄用且預設不在外掛清單展示（`dsh.bundle.listedByDefault: false`）。新建工程竣工資料核對流程請遷移至替代外掛 **`dsh-construction-doc-check`**。

核對工程竣工結算標準資料清單與實際提交清單，自動識別缺項、份數不足、缺簽字與缺蓋章，計算齊套率並匯出覆核底稿 CSV。

![dsh-settlement-docs 工具卡片](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## 簡介

`dsh-settlement-docs` 是面向工程造價與竣工結算歸檔場景的 DeepSeek Harness（DSH）本機外掛。它內建房建、市政、裝飾三類標準竣工結算資料清單範本，可將專案標準清單 CSV 與施工單位實際提交清單 CSV 進行確定性逐項比對，量化必交齊套率與整體齊套率，並產出可供多方會簽覆核的 UTF-8 BOM CSV 底稿。

## 快速上手

### 1. 安裝外掛

```bash
dsh plugin add dsh-settlement-docs
```

### 2. 使用內建範例試跑

在 DeepSeek Harness 對話中直接輸入：

> 幫我把這份竣工結算資料核對一下：缺哪些、份數夠不夠、有沒有沒簽字的，再把核對表匯出來。

外掛將讀取倉庫內建範例 `samples/quickstart/input/checklist-housing.csv` 與對應提交清單，輸出缺項明細、齊套率並將核對表匯出至 `$DSH_HOME/dsh-settlement-docs/exports/`。

![dsh-settlement-docs 快速上手範例](docs/assets/quickstart.png)

## 核心能力

- **三類內建標準範本**：透過 `settlement_template` 直接取得房建（`房建`/`housing`，14 項/12 項必交）、市政（`市政`/`municipal`，13 項/12 項必交）與裝飾（`裝飾`/`decoration`，12 項/11 項必交）標準資料清單。
- **五維度缺漏核對**：透過 `settlement_check` 逐項比對標準清單與實際提交清單，精準標記 `missing`（必交缺項）、`optional_missing`（可選缺項）、`copies_short`（份數不足）、`unsigned`（缺簽字）與 `unstamped`（缺蓋章）。
- **齊套率量化統計**：自動計算必交項齊套率與整體齊套率，遇到未知編碼、重複編碼或格式異常立即快速失敗並給出明確錯誤碼。
- **可稽核底稿匯出**：透過 `settlement_export` 匯出帶 UTF-8 BOM 的 Excel 友善 CSV 覆核表，並傳回檔案 `sha256` 校驗值。

## 工作原理

外掛以零外部執行階段相依的純本機確定性邏輯運作：讀取標準清單與提交清單 CSV，驗證編碼唯一性與列結構，逐項執行份數與簽章規則判定，最後將統計結果傳回對話或寫入受限匯出目錄。

![dsh-settlement-docs 工作流程圖](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## 命令、工具與介面

| 工具名 | 風險等級 | 作用 |
|---|---|---|
| `settlement_template` | R0（唯讀） | 輸出房建、市政或裝飾工程標準竣工結算資料清單範本 |
| `settlement_check` | R0（唯讀） | 對比 `checklist_csv` 與 `submission_csv`，輸出五類缺漏與齊套率 |
| `settlement_export` | R1（本機寫入） | 匯出 UTF-8 BOM 覆核底稿 CSV 至本機匯出目錄並傳回 `sha256` |

詳細參數定義與錯誤碼說明請參閱 [docs/configuration.md](docs/configuration.md)。

## 設定

本外掛無需複雜設定，開箱即用；如需自訂匯出根目錄，可設定環境變數 `DSH_SETTLEMENT_DOCS_HOME`（預設 `$DSH_HOME/dsh-settlement-docs`）。完整環境變數、檔名限制與錯誤碼速查見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本機零聯網**：不發起任何網路請求，不呼叫外部雲端服務。
- **匯出路徑鎖定**：`settlement_export` 僅允許寫入 `$DSH_HOME/dsh-settlement-docs/exports/`，且檔名嚴格限制在 `[A-Za-z0-9._-]`（最長 120 字元），防止路徑穿越。
- **嚴格輸入驗證**：遇到未定義編碼（`E_SETTLEMENT_UNKNOWN_CODE`）、重複編碼（`E_SETTLEMENT_DUP_CODE`）、空清單（`E_SETTLEMENT_EMPTY`）或異常 CSV 列（`E_SETTLEMENT_CSV_ROW`）時中止執行，不做靜默猜測。
- **生命週期狀態**：本外掛已於 2026-12-06 標記棄用，不再新增功能，建議遷移至 `dsh-construction-doc-check`。

## 相容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） · Node.js `^24.22.3 || >=26.13.1` · 零執行階段相依
<!-- /automd:compat -->

## 擴充與進階

- 可先呼叫 `settlement_template` 匯出行業基準範本，結合企業內部歸檔目錄增刪編碼後作為自訂 `checklist_csv` 輸入。
- 匯出後的 CSV 底稿附帶 `sha256` 摘要，可直接納入工程稽核底稿歸檔流水。
- 如需更完整的施工與竣工全過程資料審查能力，請遷移至 `dsh-construction-doc-check`。

## FAQ

**Q：為什麼安裝後在預設清單中看不到該外掛？**
A：因本外掛已於 2026-12-06 棄用，`package.json` 中已設定 `dsh.bundle.listedByDefault: false`，但仍保留相容以便存量腳本平滑遷移。

**Q：支援直接掃描 PDF 或照片辨識是否簽字蓋章嗎？**
A：不支援。本外掛基於結構化 CSV 清單執行確定性核對與統計，不內建 OCR 辨識。

**Q：匯出的 CSV 用 Excel 開啟會亂碼嗎？**
A：不會，`settlement_export` 預設寫入 UTF-8 BOM 標頭，Windows Excel 可直接正常開啟中文欄位。

## 生態與互通

- **官方替代外掛**：`dsh-construction-doc-check`（工程建設文件綜合核查）。
- **協同場景**：可與 `dsh-progress-payment` 等工程財務外掛串聯，涵蓋進度款到竣工結算的資料閉環。
- 查看全部 PerryLink 外掛請見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

`pnpm run check` 將依序執行 `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate`。

本倉庫採用 [Apache-2.0](LICENSE) 授權條款開源。
