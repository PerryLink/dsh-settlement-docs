# dsh-settlement-docs

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Obsoleto (2026-12-06)**: Este complemento está obsoleto y oculto en los listados de paquetes predeterminados (`dsh.bundle.listedByDefault: false`). Para nuevos flujos de verificación de documentos de construcción, migra a **[dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)**.

Verifica una lista de control de documentos de liquidación final de obra frente a lo realmente entregado: detecta elementos faltantes, copias insuficientes, firmas/sellos faltantes, calcula tasas de integridad y exporta una hoja de revisión en CSV.

![dsh-settlement-docs tool card](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## Descripción general

`dsh-settlement-docs` es un complemento local de DeepSeek Harness (DSH) diseñado para la liquidación de costos de construcción y el archivo de entrega. Incluye listas de control estándar integradas para proyectos residenciales, municipales y de decoración, compara de forma determinista un `checklist_csv` estándar con un `submission_csv` real, calcula tasas de integridad obligatoria y general, y exporta una hoja de revisión CSV con UTF-8 BOM.

## Inicio rápido

### 1. Instala el complemento

```bash
dsh plugin add dsh-settlement-docs
```

### 2. Ejecuta con el ejemplo incluido

Pide a DeepSeek Harness en el chat:

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

El complemento lee el ejemplo incluido en `samples/quickstart/input/checklist-housing.csv`, informa los elementos faltantes y las tasas de integridad, y escribe la hoja CSV en `$DSH_HOME/dsh-settlement-docs/exports/`.

![dsh-settlement-docs quickstart example](docs/assets/quickstart.png)

## Capacidades principales

- **Tres plantillas de proyecto integradas**: Obtén listas de control estándar de liquidación final mediante `settlement_template` para `housing` (`房建`, 14 elementos / 12 obligatorios), `municipal` (`市政`, 13 elementos / 12 obligatorios) y `decoration` (`装饰`, 12 elementos / 11 obligatorios).
- **Detección de brechas en cinco dimensiones**: `settlement_check` compara los CSV de lista de control y entrega, y marca los elementos `missing`, `optional_missing`, `copies_short`, `unsigned` y `unstamped`.
- **Métricas de integridad y validación fail-fast**: Calcula las tasas de integridad obligatoria y general, y falla de inmediato ante códigos desconocidos, códigos duplicados, entradas vacías o filas CSV mal formadas.
- **Exportación CSV auditable**: `settlement_export` escribe una hoja de revisión CSV con UTF-8 BOM en el directorio de exportación del complemento y devuelve su resumen `sha256`.

## Cómo funciona

El complemento se ejecuta completamente en local con cero dependencias de ejecución. Valida la estructura CSV y la unicidad de códigos, evalúa las cantidades de copias y las marcas de firma/sello elemento por elemento, calcula estadísticas de integridad y opcionalmente exporta una hoja CSV con suma de comprobación.

![dsh-settlement-docs workflow](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## Comandos, herramientas e interfaz

| Herramienta | Nivel de riesgo | Propósito |
|---|---|---|
| `settlement_template` | R0 (Solo lectura) | Devuelve una plantilla integrada de lista de control de liquidación para vivienda, obra municipal o decoración |
| `settlement_check` | R0 (Solo lectura) | Compara `checklist_csv` frente a `submission_csv` e informa brechas y tasas de integridad |
| `settlement_export` | R1 (Escritura local) | Exporta una hoja de revisión CSV con UTF-8 BOM y devuelve su suma de comprobación `sha256` |

Para ver detalles completos de parámetros y códigos de error, consulta [docs/configuration.md](docs/configuration.md).

## Configuración

No se requiere archivo de configuración. Para anular el directorio base de exportación, establece `DSH_SETTLEMENT_DOCS_HOME` (predeterminado: `$DSH_HOME/dsh-settlement-docs`). Consulta [docs/configuration.md](docs/configuration.md) para ver restricciones de nombre de archivo y códigos de error.

## Límites de seguridad, permisos y limitaciones conocidas

- **Sin conexión y cero red**: No realiza solicitudes de red ni llama a servicios externos.
- **Ruta de exportación confinada**: `settlement_export` escribe exclusivamente bajo `$DSH_HOME/dsh-settlement-docs/exports/` y restringe los nombres de archivo a `[A-Za-z0-9._-]` (máx. 120 caracteres).
- **Análisis fail-fast**: Los códigos desconocidos (`E_SETTLEMENT_UNKNOWN_CODE`), códigos duplicados (`E_SETTLEMENT_DUP_CODE`), entradas vacías (`E_SETTLEMENT_EMPTY`) y filas mal formadas (`E_SETTLEMENT_CSV_ROW`) abortan inmediatamente sin suposiciones silenciosas.
- **Estado obsoleto**: Obsoleto el 2026-12-06; los nuevos trabajos deben usar [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check).

## Compatibilidad

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado al modo predeterminado PTC `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Cero dependencias de ejecución
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **2,751** (2026-11-02 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-settlement-docs); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

## Extensiones y uso avanzado

- Parte de la salida de `settlement_template` y personaliza los códigos de elementos para ajustarlos a los estándares de archivo de tu empresa antes de pasarla como `checklist_csv`.
- Registra el hash `sha256` devuelto junto con las hojas exportadas para pistas de auditoría.
- Migra a [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check) para mantenimiento activo y comprobaciones más amplias de documentos de construcción.

## Preguntas frecuentes

**P: ¿Por qué este complemento no aparece listado por defecto?**
R: Quedó obsoleto el 2026-12-06 (`dsh.bundle.listedByDefault: false`), aunque sigue siendo instalable para flujos heredados durante la migración.

**P: ¿Ejecuta OCR en PDFs escaneados o fotos para detectar sellos?**
R: No. Realiza validación determinista únicamente sobre listas de control CSV estructuradas.

**P: ¿Se mostrarán correctamente los caracteres chinos en Excel?**
R: Sí. `settlement_export` escribe un encabezado UTF-8 BOM para compatibilidad directa con Excel.

## Ecosistema e interoperabilidad

- **Reemplazo recomendado**: [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check).
- **Complementos relacionados**: Se combina con [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) para flujos de facturación y liquidación de obra.
- Explora los 99 complementos PerryLink DSH en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

`pnpm run check` ejecuta `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate`.

Licenciado bajo [Apache-2.0](LICENSE).

<!-- automd:footer -->
<!-- /automd:footer -->
