# dsh-settlement-docs（市场详情页）

> **生命周期提示（2026-12-06）**：本插件已标记弃用且默认不在插件列表展示（`dsh.bundle.listedByDefault: false`），保留仅用于存量脚本平滑迁移。新建工程竣工资料核对流程请使用替代插件 `dsh-construction-doc-check`。

## 一句话说明

按房建、市政、装饰标准清单核对工程竣工结算实际提交资料，精准标记缺项、份数不足、缺签字与缺盖章，量化齐套率并导出带 `sha256` 摘要的 UTF-8 BOM Excel 友好复核底稿 CSV。

## 装完后第一句试试

> 帮我把这份竣工结算资料核对一下：缺哪些、份数够不够、有没有没签字的，再把核对表导出来。

## 核心工具

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `settlement_template` | R0（只读） | 获取房建（14/12 必交）、市政（13/12 必交）或装饰（12/11 必交）标准清单模板 |
| `settlement_check` | R0（只读） | 对比标准清单与实际提交清单 CSV，输出 `missing` / `optional_missing` / `copies_short` / `unsigned` / `unstamped` 及齐套率 |
| `settlement_export` | R1（本地写入） | 导出 UTF-8 BOM 复核底稿 CSV 至 `$DSH_HOME/dsh-settlement-docs/exports/` 并返回 `sha256` |

## 权限与安全边界

- **零联网**：`network: false`、`external: []`，纯本地零第三方运行时依赖。
- **受限写入**：仅写入 `$DSH_HOME/dsh-settlement-docs/exports/`（可通过 `DSH_SETTLEMENT_DOCS_HOME` 覆写根目录），文件名限制在 `[A-Za-z0-9._-]`（最长 120 字符）。
- **快速失败**：遇到未知编码、重复编码、空清单或异常 CSV 行立即中止并输出明确错误码（`E_SETTLEMENT_*`），不做静默猜测。

## 兼容性

- DeepSeek Harness `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- Node.js `^24.22.3 || >=26.13.1`
- 许可证：Apache-2.0
