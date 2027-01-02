# dsh-settlement-docs

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **已弃用（2026-12-06）**：本插件已标记弃用且默认不在插件列表展示（`dsh.bundle.listedByDefault: false`）。新建工程竣工资料核对流程请迁移至替代插件 **[dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)**。

核对工程竣工结算标准资料清单与实际提交清单，自动识别缺项、份数不足、缺签字与缺盖章，计算齐套率并导出复核底稿 CSV。

![dsh-settlement-docs 工具卡片](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)


### 装完后第一句试试

> 帮我把这份竣工结算资料核对一下：缺哪些、份数够不够、有没有没签字的，再把核对表导出来。

## 简介

`dsh-settlement-docs` 是面向工程造价与竣工结算归档场景的 DeepSeek Harness（DSH）本地插件。它内置房建、市政、装饰三类标准竣工结算资料清单模板，可将项目标准清单 CSV 与施工单位实际提交清单 CSV 进行确定性逐项比对，量化必交齐套率与总体齐套率，并生成可供多方会签复核的 UTF-8 BOM CSV 底稿。

## 快速上手

### 1. 安装插件

```bash
dsh plugin add dsh-settlement-docs
```

### 2. 使用自带样例试跑

在 DeepSeek Harness 对话中直接输入：

> 帮我把这份竣工结算资料核对一下：缺哪些、份数够不够、有没有没签字的，再把核对表导出来。

插件将读取仓库自带样例 `samples/quickstart/input/checklist-housing.csv` 与对应提交清单，输出缺项明细、齐套率并将核对表导出至 `$DSH_HOME/dsh-settlement-docs/exports/`。

![dsh-settlement-docs 快速上手示例](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **三类内置标准模板**：通过 `settlement_template` 直接获取房建（`房建`/`housing`，14 项/12 项必交）、市政（`市政`/`municipal`，13 项/12 项必交）与装饰（`装饰`/`decoration`，12 项/11 项必交）标准资料清单。
- **五维度缺漏核对**：通过 `settlement_check` 逐项比对标准清单与实际提交清单，精准标记 `missing`（必交缺项）、`optional_missing`（可选缺项）、`copies_short`（份数不足）、`unsigned`（缺签字）与 `unstamped`（缺盖章）。
- **齐套率量化统计**：自动计算必交项齐套率与整体齐套率，遇到未知编码、重复编码或格式异常立即快速失败并给出明确错误码。
- **可审计底稿导出**：通过 `settlement_export` 导出带 UTF-8 BOM 的 Excel 友好 CSV 复核表，并返回文件 `sha256` 校验值。

## 工作原理

插件以零外部运行时依赖的纯本地确定性逻辑运行：读取标准清单与提交清单 CSV，校验编码唯一性与行结构，逐项执行份数与签章规则判定，最后将统计结果返回对话或写入受限导出目录。

![dsh-settlement-docs 工作流程图](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## 命令、工具与界面

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `settlement_template` | R0（只读） | 输出房建、市政或装饰工程标准竣工结算资料清单模板 |
| `settlement_check` | R0（只读） | 对比 `checklist_csv` 与 `submission_csv`，输出五类缺漏与齐套率 |
| `settlement_export` | R1（本地写入） | 导出 UTF-8 BOM 复核底稿 CSV 至本地导出目录并返回 `sha256` |

详细参数定义与错误码说明请参阅 [docs/configuration.md](docs/configuration.md)。

## 配置

本插件无需复杂配置，开箱即用；如需自定义导出根目录，可设置环境变量 `DSH_SETTLEMENT_DOCS_HOME`（默认 `$DSH_HOME/dsh-settlement-docs`）。完整环境变量、文件名约束与错误码速查见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地零联网**：不发起任何网络请求，不调用外部云服务。
- **导出路径锁定**：`settlement_export` 仅允许写入 `$DSH_HOME/dsh-settlement-docs/exports/`，且文件名严格限制在 `[A-Za-z0-9._-]`（最长 120 字符），防止路径穿越。
- **严格输入校验**：遇到未定义编码（`E_SETTLEMENT_UNKNOWN_CODE`）、重复编码（`E_SETTLEMENT_DUP_CODE`）、空清单（`E_SETTLEMENT_EMPTY`）或异常 CSV 行（`E_SETTLEMENT_CSV_ROW`）时中止执行，不做静默猜测。
- **生命周期状态**：本插件已于 2026-12-06 标记弃用，不再新增功能，建议迁移至 [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 零运行时依赖
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**2,751**（2026-11-02 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-settlement-docs)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 可先调用 `settlement_template` 导出行业基线模板，结合企业内部归档目录增删编码后作为自定义 `checklist_csv` 输入。
- 导出后的 CSV 底稿附带 `sha256` 摘要，可直接纳入工程审计底稿归档流水。
- 如需更完整的施工与竣工全过程资料审查能力，请迁移至 [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)。

## FAQ

**Q：为什么安装后在默认列表中看不到该插件？**
A：因本插件已于 2026-12-06 弃用，`package.json` 中已设置 `dsh.bundle.listedByDefault: false`，但仍保留兼容以便存量脚本平滑迁移。

**Q：支持直接扫描 PDF 或照片识别是否签字盖章吗？**
A：不支持。本插件基于结构化 CSV 清单执行确定性核对与统计，不内置 OCR 识别。

**Q：导出的 CSV 用 Excel 打开会乱码吗？**
A：不会，`settlement_export` 默认写入 UTF-8 BOM 头，Windows Excel 可直接正常打开中文列。

## 生态与互操作

- **官方替代插件**：[dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)（工程建设文档综合核查）。
- **协同场景**：可与 [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) 等工程财务插件串联，覆盖进度款到竣工结算的资料闭环。
- 查看全部 99 个 PerryLink 插件请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

`pnpm run check` 将依次执行 `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate`。

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
