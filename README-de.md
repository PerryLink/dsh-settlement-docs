# dsh-settlement-docs

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Veraltet (2026-12-06)**: Dieses Plugin ist als veraltet markiert und standardmäßig ausgeblendet (`dsh.bundle.listedByDefault: false`). Für neue Prüfprozesse von Bauabschlussdokumenten migrieren Sie bitte zu **`dsh-construction-doc-check`**.

Prüft eine Standard-Checkliste für Bauabschluss- und Schlussrechnungsunterlagen gegen die tatsächlich eingereichten Dokumente, markiert fehlende Einträge, fehlende Exemplare sowie fehlende Unterschriften/Stempel, berechnet Vollständigkeitsquoten und exportiert eine Prüf-CSV.

![dsh-settlement-docs Tool-Karte](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## Überblick

`dsh-settlement-docs` ist ein lokales DeepSeek Harness (DSH)-Plugin für die Bauabrechnung und Übergabearchivierung. Es enthält Standard-Checklisten für Hochbau-, Kommunal- und Ausbauprojekte, vergleicht `checklist_csv` deterministisch mit `submission_csv`, berechnet Pflicht- und Gesamtvollständigkeit und exportiert eine UTF-8-BOM-CSV-Prüfliste.

## Schnellstart

### 1. Plugin installieren

```bash
dsh plugin add dsh-settlement-docs
```

### 2. Mit dem mitgelieferten Beispiel ausführen

Fragen Sie DeepSeek Harness im Chat:

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

Das Plugin liest `samples/quickstart/input/checklist-housing.csv`, meldet fehlende Unterlagen sowie Vollständigkeitsquoten und schreibt die CSV nach `$DSH_HOME/dsh-settlement-docs/exports/`.

![dsh-settlement-docs Schnellstartbeispiel](docs/assets/quickstart.png)

## Kernfunktionen

- **Drei integrierte Projektvorlagen**: Standard-Checklisten via `settlement_template` für `housing` (`房建`, 14 Einträge / 12 Pflicht), `municipal` (`市政`, 13 Einträge / 12 Pflicht) und `decoration` (`装饰`, 12 Einträge / 11 Pflicht).
- **Fünf-Dimensionen-Lückenprüfung**: `settlement_check` vergleicht Soll- und Ist-CSV und kennzeichnet `missing`, `optional_missing`, `copies_short`, `unsigned` und `unstamped`.
- **Vollständigkeitsmetriken & Fail-Fast-Prüfung**: Berechnet Pflicht- und Gesamtvollständigkeit und bricht bei unbekannten Codes, Duplikaten, leeren Eingaben oder fehlerhaften CSV-Zeilen sofort mit eindeutigem Fehlercode ab.
- **Prüffähiger CSV-Export**: `settlement_export` schreibt eine UTF-8-BOM-CSV in das Exportverzeichnis und liefert den `sha256`-Hash zurück.

## Funktionsweise

Das Plugin läuft vollständig lokal ohne externe Laufzeitabhängigkeiten. Es prüft CSV-Struktur und Code-Eindeutigkeit, wertet Exemplarzahlen sowie Unterschrifts-/Stempel-Flags zeilenweise aus, berechnet Kennzahlen und exportiert optional eine geprüfte CSV-Datei.

![dsh-settlement-docs Ablauf](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## Befehle, Werkzeuge & Oberfläche

| Werkzeug | Risikostufe | Zweck |
|---|---|---|
| `settlement_template` | R0 (Nur Lesen) | Liefert eine integrierte Checklisten-Vorlage für Hochbau, Kommunalbau oder Ausbau |
| `settlement_check` | R0 (Nur Lesen) | Vergleicht `checklist_csv` mit `submission_csv` und meldet Lücken sowie Quoten |
| `settlement_export` | R1 (Lokales Schreiben) | Exportiert eine UTF-8-BOM-Prüf-CSV und gibt die `sha256`-Prüfsumme zurück |

Vollständige Parameter und Fehlercodes finden Sie in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Keine Konfigurationsdatei erforderlich. Um das Export-Basisverzeichnis anzupassen, setzen Sie `DSH_SETTLEMENT_DOCS_HOME` (Standard: `$DSH_HOME/dsh-settlement-docs`). Details zu Dateinamen und Fehlercodes stehen in [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen & bekannte Einschränkungen

- **Offline & kein Netzwerk**: Keine Netzwerkaufrufe und keine externen Dienste.
- **Eingegrenzter Exportpfad**: `settlement_export` schreibt ausschließlich unter `$DSH_HOME/dsh-settlement-docs/exports/` und beschränkt Dateinamen auf `[A-Za-z0-9._-]` (max. 120 Zeichen).
- **Fail-Fast-Parsing**: Unbekannte Codes (`E_SETTLEMENT_UNKNOWN_CODE`), Duplikate (`E_SETTLEMENT_DUP_CODE`), leere Eingaben (`E_SETTLEMENT_EMPTY`) und defekte Zeilen (`E_SETTLEMENT_CSV_ROW`) brechen ohne stilles Raten ab.
- **Veralteter Status**: Seit 2026-12-06 veraltet; neue Projekte sollten `dsh-construction-doc-check` nutzen.

## Kompatibilität

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den PTC-Standardmodus `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Keine Laufzeitabhängigkeiten
<!-- /automd:compat -->

## Erweiterungen & fortgeschrittene Nutzung

- Nutzen Sie `settlement_template` als Ausgangsbasis und passen Sie Codes an interne Archivierungsstandards an, bevor Sie `checklist_csv` übergeben.
- Protokollieren Sie den zurückgegebenen `sha256`-Hash für Revisionsnachweise.
- Migrieren Sie zu `dsh-construction-doc-check` für aktive Pflege und umfassendere Baudokument-Prüfungen.

## FAQ

**F: Warum erscheint das Plugin nicht in der Standardliste?**
A: Es wurde am 2026-12-06 als veraltet markiert (`dsh.bundle.listedByDefault: false`), bleibt aber für bestehende Skripte während der Migration installierbar.

**F: Führt das Plugin OCR auf gescannten PDFs oder Fotos aus?**
A: Nein. Es führt ausschließlich deterministische Prüfungen auf strukturierten CSV-Checklisten durch.

**F: Werden chinesische Zeichen in Excel korrekt angezeigt?**
A: Ja. `settlement_export` schreibt einen UTF-8-BOM-Header für direkte Excel-Kompatibilität.

## Ökosystem & Interoperabilität

- **Empfohlener Nachfolger**: `dsh-construction-doc-check`.
- **Verwandte Plugins**: Kombiniert sich mit `dsh-progress-payment` für Abschlags- und Schlussrechnungsprozesse.
- Alle PerryLink-DSH-Plugins finden Sie in [docs/family.md](docs/family.md).

## Entwicklung & Lizenz

```bash
pnpm install
pnpm run check
```

`pnpm run check` führt `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate` aus.

Lizenziert unter [Apache-2.0](LICENSE).
