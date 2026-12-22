# dsh-settlement-docs 配置与工具参考

> **已弃用提示**：`dsh-settlement-docs` 已于 2026-12-06 标记弃用（`dsh.bundle.listedByDefault: false`），新项目请优先使用替代插件 [`dsh-construction-doc-check`](https://github.com/PerryLink/dsh-construction-doc-check)。

## 环境变量

| 变量 | 默认值 | 说明 |
|---|---|---|
| `DSH_SETTLEMENT_DOCS_HOME` | `$DSH_HOME/dsh-settlement-docs` | 指定导出目录根路径；`settlement_export` 输出文件位于 `<home>/exports/` |

## 工具与参数清单

| 工具 | 风险等级 | 核心参数 | 说明 |
|---|---|---|---|
| `settlement_template` | R0（只读） | `project_type` | 返回内置竣工结算资料清单模板，支持 `房建`/`housing`（14 项，12 项必交）、`市政`/`municipal`（13 项，12 项必交）、`装饰`/`decoration`（12 项，11 项必交） |
| `settlement_check` | R0（只读） | `checklist_csv`, `submission_csv` | 逐项核对标准资料清单与实际提交清单，标记缺项（`missing`）、可选缺项（`optional_missing`）、份数不足（`copies_short`）、缺签字（`unsigned`）、缺盖章（`unstamped`），并计算必交齐套率与总齐套率 |
| `settlement_export` | R1（本地写入） | `checklist_csv`, `submission_csv`, `filename` | 导出 UTF-8 BOM 格式核对底稿 CSV 至 `$DSH_HOME/dsh-settlement-docs/exports/`（默认 `settlement-check.csv`），并返回文件 `sha256` 校验值 |

## 文件名与路径约束

- `filename` 仅允许匹配 `[A-Za-z0-9._-]`，最大长度 120 字符，禁止路径穿越。
- 输出目录固定约束在 `$DSH_HOME/dsh-settlement-docs/exports/`（或 `DSH_SETTLEMENT_DOCS_HOME` 下的 `exports/`）。

## 错误码速查

| 错误码 | 触发原因 | 处理建议 |
|---|---|---|
| `E_SETTLEMENT_UNKNOWN_CODE` | 提交清单中出现标准清单未定义的资料编码 | 核对两份 CSV 的资料编码列，修正拼写或补齐标准清单 |
| `E_SETTLEMENT_DUP_CODE` | 清单中存在重复的资料编码 | 合并或去重重复行后重新运行 |
| `E_SETTLEMENT_EMPTY` | 输入清单为空或无有效数据行 | 检查输入 CSV 路径与内容是否非空 |
| `E_SETTLEMENT_CSV_ROW` | CSV 行列数或字段格式异常 | 检查引号转义、分隔符及数值字段格式 |
