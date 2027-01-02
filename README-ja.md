# dsh-settlement-docs

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **非推奨（2026-12-06）**：本プラグインは非推奨となっており、デフォルトのバンドル一覧には表示されません（`dsh.bundle.listedByDefault: false`）。新規の建設竣工書類確認ワークフローでは、後継プラグイン **`dsh-construction-doc-check`** への移行を推奨します。

建設竣工精算の標準書類チェックリストと実際の提出リストを照合し、欠落項目・部数不足・署名漏れ・押印漏れを検出して充足率を算出し、確認用ワークシート CSV を出力します。

![dsh-settlement-docs ツールカード](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## 概要

`dsh-settlement-docs` は、建設費精算および竣工アーカイブ業務向けのローカル DeepSeek Harness（DSH）プラグインです。建築（housing）・土木/市政（municipal）・内装（decoration）の 3 種類の標準チェックリストテンプレートを内蔵し、標準 `checklist_csv` と実際の `submission_csv` を決定論的に照合して必須充足率・全体充足率を算出し、UTF-8 BOM 付き CSV 確認票を出力します。

## クイックスタート

### 1. プラグインをインストール

```bash
dsh plugin add dsh-settlement-docs
```

### 2. 同梱サンプルで試す

DeepSeek Harness のチャットで次のように入力します：

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

同梱サンプル `samples/quickstart/input/checklist-housing.csv` を読み込み、欠落一覧と充足率を出力した上で `$DSH_HOME/dsh-settlement-docs/exports/` に CSV 確認票を書き出します。

![dsh-settlement-docs クイックスタート例](docs/assets/quickstart.png)

## 主な機能

- **3 種類の標準プロジェクトテンプレート**：`settlement_template` で建築（`housing` / `房建`、14 項目 / 必須 12）、市政（`municipal` / `市政`、13 項目 / 必須 12）、内装（`decoration` / `装饰`、12 項目 / 必須 11）の標準チェックリストを取得できます。
- **5 次元の不備検出**：`settlement_check` がチェックリスト CSV と提出 CSV を比較し、`missing`・`optional_missing`・`copies_short`・`unsigned`・`unstamped` を明示します。
- **充足率算出とフェイルファスト検証**：必須・全体の充足率を算出し、未知コード・重複コード・空入力・不正 CSV 行を検出した場合は即座に明確なエラーコードで停止します。
- **監査可能な CSV 出力**：`settlement_export` が UTF-8 BOM 付き CSV を出力ディレクトリへ保存し、`sha256` ダイジェストを返却します。

## 動作の仕組み

外部ランタイム依存ゼロの完全ローカル決定論ロジックで動作します。CSV 構造とコード一意性を検証し、各行の部数および署名・押印フラグを評価して統計値を算出し、必要に応じてチェックサム付き CSV ワークシートを書き出します。

![dsh-settlement-docs ワークフロー](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## コマンド・ツール・UI

| ツール | リスクレベル | 用途 |
|---|---|---|
| `settlement_template` | R0（読み取り専用） | 建築・市政・内装の標準竣工精算チェックリストテンプレートを返却 |
| `settlement_check` | R0（読み取り専用） | `checklist_csv` と `submission_csv` を照合し、不備と充足率を報告 |
| `settlement_export` | R1（ローカル書き込み） | UTF-8 BOM 確認票 CSV を出力し、`sha256` チェックサムを返却 |

パラメータ詳細とエラーコード一覧は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

設定ファイルは不要です。出力ベースディレクトリを変更したい場合のみ環境変数 `DSH_SETTLEMENT_DOCS_HOME`（デフォルト：`$DSH_HOME/dsh-settlement-docs`）を指定します。ファイル名制約とエラーコードは [docs/configuration.md](docs/configuration.md) をご覧ください。

## セキュリティ境界・権限・既知の制限

- **完全オフライン・通信なし**：ネットワーク通信や外部クラウド呼び出しを一切行いません。
- **出力パスの制限**：`settlement_export` は `$DSH_HOME/dsh-settlement-docs/exports/` 配下のみへ書き込み、ファイル名を `[A-Za-z0-9._-]`（最大 120 文字）に制限します。
- **厳格なフェイルファスト解析**：未知コード（`E_SETTLEMENT_UNKNOWN_CODE`）、重複コード（`E_SETTLEMENT_DUP_CODE`）、空入力（`E_SETTLEMENT_EMPTY`）、不正行（`E_SETTLEMENT_CSV_ROW`）では推測せず即座に中断します。
- **非推奨ステータス**：2026-12-06 に非推奨となりました。新規利用は `dsh-construction-doc-check` へ移行してください。

## 互換性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） · Node.js `^24.22.3 || >=26.13.1` · ランタイム依存ゼロ
<!-- /automd:compat -->

## 拡張と高度な使い方

- `settlement_template` の出力をベースに自社アーカイブ基準の項目コードへカスタマイズし、`checklist_csv` として渡せます。
- 出力時に返却される `sha256` ハッシュを監査証跡として記録できます。
- 継続的なメンテナンスと包括的な建設書類チェックには `dsh-construction-doc-check` をご利用ください。

## FAQ

**Q：インストール後にデフォルト一覧へ表示されないのはなぜですか？**
A：2026-12-06 に非推奨化され `dsh.bundle.listedByDefault: false` が設定されているためです。既存スクリプトの移行期間中は引き続きインストール可能です。

**Q：スキャンした PDF や写真から OCR で押印や署名を判定できますか？**
A：いいえ。構造化された CSV チェックリストに対する決定論的検証のみを行います。

**Q：出力した CSV を Excel で開くと文字化けしますか？**
A：しません。`settlement_export` は UTF-8 BOM ヘッダーを付与して出力します。

## エコシステムと相互運用

- **推奨後継プラグイン**：`dsh-construction-doc-check`
- **関連プラグイン**：出来高精算向けの `dsh-progress-payment` と組み合わせて利用できます。
- すべての PerryLink DSH プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

`pnpm run check` は `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate` を実行します。

ライセンスは [Apache-2.0](LICENSE) です。
