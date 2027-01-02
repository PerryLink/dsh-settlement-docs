# dsh-settlement-docs

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Descontinuado (2026-12-06)**: Este plugin foi descontinuado e ocultado das listagens padrão de pacotes (`dsh.bundle.listedByDefault: false`). Para novos fluxos de verificação de documentos de construção, migre para **[dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)**.

Verifique uma lista de conferência de documentos de liquidação final de obra em comparação com o que foi realmente entregue — sinalizando itens ausentes, cópias insuficientes, assinaturas/carimbos faltantes, calculando taxas de completude e exportando uma planilha CSV de revisão.

![dsh-settlement-docs tool card](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## Visão geral

`dsh-settlement-docs` é um plugin local do DeepSeek Harness (DSH) desenvolvido para liquidação de custos de construção e arquivamento de entrega. Ele inclui listas de conferência padrão integradas para projetos habitacionais, municipais e de decoração, compara deterministicamente um `checklist_csv` padrão com um `submission_csv` real, calcula taxas de completude obrigatória e geral e exporta uma planilha CSV de revisão com UTF-8 BOM.

## Início rápido

### 1. Instale o plugin

```bash
dsh plugin add dsh-settlement-docs
```

### 2. Execute com o exemplo incluído

Peça ao DeepSeek Harness no chat:

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

O plugin lê o exemplo incluído em `samples/quickstart/input/checklist-housing.csv`, relata os itens ausentes e as taxas de completude e grava a planilha CSV em `$DSH_HOME/dsh-settlement-docs/exports/`.

![dsh-settlement-docs quickstart example](docs/assets/quickstart.png)

## Capacidades principais

- **Três modelos de projeto integrados**: Obtenha listas de conferência padrão de liquidação final via `settlement_template` para `housing` (`房建`, 14 itens / 12 obrigatórios), `municipal` (`市政`, 13 itens / 12 obrigatórios) e `decoration` (`装饰`, 12 itens / 11 obrigatórios).
- **Detecção de lacunas em cinco dimensões**: `settlement_check` compara os CSVs da lista de conferência e da entrega e sinaliza itens `missing`, `optional_missing`, `copies_short`, `unsigned` e `unstamped`.
- **Métricas de completude e validação fail-fast**: Calcula taxas de completude obrigatória e geral e falha rapidamente em códigos desconhecidos, códigos duplicados, entradas vazias ou linhas CSV malformadas.
- **Exportação CSV auditável**: `settlement_export` grava uma planilha CSV com UTF-8 BOM no diretório de exportação do plugin e retorna seu resumo `sha256`.

## Como funciona

O plugin é executado totalmente de forma local com zero dependências de execução. Ele valida a estrutura CSV e a unicidade dos códigos, avalia a quantidade de cópias e os sinalizadores de assinatura/carimbo item por item, calcula estatísticas de completude e opcionalmente exporta uma planilha CSV com soma de verificação.

![dsh-settlement-docs workflow](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## Comandos, ferramentas e interface

| Ferramenta | Nível de risco | Finalidade |
|---|---|---|
| `settlement_template` | R0 (Somente leitura) | Retorna um modelo integrado de lista de conferência de liquidação habitacional, municipal ou de decoração |
| `settlement_check` | R0 (Somente leitura) | Compara `checklist_csv` contra `submission_csv` e relata lacunas e taxas de completude |
| `settlement_export` | R1 (Escrita local) | Exporta uma planilha CSV de revisão com UTF-8 BOM e retorna sua soma de verificação `sha256` |

Para detalhes completos de parâmetros e códigos de erro, consulte [docs/configuration.md](docs/configuration.md).

## Configuração

Nenhum arquivo de configuração é necessário. Para substituir o diretório base de exportação, defina `DSH_SETTLEMENT_DOCS_HOME` (padrão: `$DSH_HOME/dsh-settlement-docs`). Consulte [docs/configuration.md](docs/configuration.md) para restrições de nome de arquivo e códigos de erro.

## Limites de segurança, permissões e limitações conhecidas

- **Offline e zero rede**: Não faz requisições de rede nem chama serviços externos.
- **Caminho de exportação confinado**: `settlement_export` grava exclusivamente em `$DSH_HOME/dsh-settlement-docs/exports/` e restringe nomes de arquivo a `[A-Za-z0-9._-]` (máx. 120 caracteres).
- **Análise fail-fast**: Códigos desconhecidos (`E_SETTLEMENT_UNKNOWN_CODE`), códigos duplicados (`E_SETTLEMENT_DUP_CODE`), entradas vazias (`E_SETTLEMENT_EMPTY`) e linhas malformadas (`E_SETTLEMENT_CSV_ROW`) abortam imediatamente sem suposições silenciosas.
- **Status descontinuado**: Descontinuado em 2026-12-06; novos trabalhos devem usar [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check).

## Compatibilidade

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo padrão PTC `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Zero dependências de execução
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **2,751** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-settlement-docs); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

## Extensões e uso avançado

- Comece pela saída de `settlement_template` e personalize os códigos de itens conforme os padrões de arquivamento da empresa antes de passá-la como `checklist_csv`.
- Registre o hash `sha256` retornado junto às planilhas exportadas para trilhas de auditoria.
- Migre para [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check) para manutenção ativa e verificações mais amplas de documentos de construção.

## Perguntas frequentes

**P: Por que este plugin não é listado por padrão?**
R: Ele foi descontinuado em 2026-12-06 (`dsh.bundle.listedByDefault: false`), permanecendo instalável para fluxos legados durante a migração.

**P: Ele executa OCR em PDFs digitalizados ou fotos para detectar carimbos?**
R: Não. Ele realiza validação determinística apenas em listas de conferência CSV estruturadas.

**P: Os caracteres chineses serão exibidos corretamente no Excel?**
R: Sim. `settlement_export` grava um cabeçalho UTF-8 BOM para compatibilidade direta com o Excel.

## Ecossistema e interoperabilidade

- **Substituto recomendado**: [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check).
- **Plugins relacionados**: Combina com [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) para fluxos de medição e liquidação de obras.
- Explore todos os 99 plugins PerryLink DSH em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

`pnpm run check` executa `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate`.

Licenciado sob [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
