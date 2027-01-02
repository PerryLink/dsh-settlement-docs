# dsh-settlement-docs 截图分镜与视觉素材清单

> 注：本插件已于 `2026-12-06` 标记弃用（`dsh.bundle.listedByDefault: false`），保留存量截图素材与归档分镜用于历史兼容与迁移对照。

## 现有实机与视觉资产

| 资产路径 | 用途 | 备注 |
|---|---|---|
| `docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png` | 工具卡片主图 | 展示 `settlement_check` 五类缺漏统计与齐套率结果 |
| `docs/assets/quickstart.png` | 快速上手结果截图 | 基于 `samples/quickstart/input/checklist-housing.csv`（14 项清单 / 15 行底稿） |
| `docs/assets/dsh-settlement-docs-flow-v5-light.svg` | 工作流程图 | 展示标准清单 + 提交清单 -> 校验 -> 齐套率统计与 UTF-8 BOM CSV 导出 |

## 推荐分镜（如重新采集）

1. **分镜 1 — 模板获取（`settlement_template`）**：展示房建（14 项 / 12 项必交）标准竣工结算清单预览。
2. **分镜 2 — 五维度缺漏核对（`settlement_check`）**：以自带样例输入展示 `missing`、`copies_short`、`unsigned`、`unstamped` 与必交/总体齐套率。
3. **分镜 3 — 底稿导出与校验（`settlement_export`）**：展示导出至 `$DSH_HOME/dsh-settlement-docs/exports/` 的 UTF-8 BOM CSV 文件路径、15 行记录及 `sha256` 校验和。
