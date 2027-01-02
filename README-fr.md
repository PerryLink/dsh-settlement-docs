# dsh-settlement-docs

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Obsolète (2026-12-06)** : Ce plugin est obsolète et masqué des listes par défaut (`dsh.bundle.listedByDefault: false`). Pour tout nouveau flux de vérification de documents de construction, migrez vers **`dsh-construction-doc-check`**.

Vérifie une liste de contrôle des documents de décompte final de chantier par rapport aux pièces réellement remises : signale les éléments manquants, exemplaires insuffisants, signatures ou cachets absents, calcule les taux de complétude et exporte une feuille CSV de revue.

![dsh-settlement-docs carte outil](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## Présentation

`dsh-settlement-docs` est un plugin local DeepSeek Harness (DSH) conçu pour le règlement financier final et l'archivage de fin de chantier. Il embarque des listes de contrôle standard pour les projets résidentiels, municipaux et de décoration, compare de manière déterministe `checklist_csv` et `submission_csv`, calcule les taux de complétude obligatoire et global, et exporte une feuille de revue CSV avec BOM UTF-8.

## Démarrage rapide

### 1. Installer le plugin

```bash
dsh plugin add dsh-settlement-docs
```

### 2. Exécuter avec l'échantillon fourni

Demandez à DeepSeek Harness dans le chat :

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

Le plugin lit l'échantillon `samples/quickstart/input/checklist-housing.csv`, signale les éléments manquants et les taux de complétude, puis écrit la feuille CSV dans `$DSH_HOME/dsh-settlement-docs/exports/`.

![dsh-settlement-docs exemple de démarrage rapide](docs/assets/quickstart.png)

## Capacités principales

- **Trois modèles intégrés** : Récupérez les listes standard via `settlement_template` pour `housing` (`房建`, 14 éléments / 12 obligatoires), `municipal` (`市政`, 13 éléments / 12 obligatoires) et `decoration` (`装饰`, 12 éléments / 11 obligatoires).
- **Détection d'écarts en cinq dimensions** : `settlement_check` compare la liste standard et la remise réelle, puis signale `missing`, `optional_missing`, `copies_short`, `unsigned` et `unstamped`.
- **Métriques de complétude et validation fail-fast** : Calcule la complétude obligatoire et globale et s'arrête immédiatement en cas de code inconnu, doublon, entrée vide ou ligne CSV mal formée.
- **Export CSV auditable** : `settlement_export` génère une feuille CSV avec BOM UTF-8 et renvoie son empreinte `sha256`.

## Fonctionnement

Le plugin s'exécute entièrement en local sans aucune dépendance d'exécution. Il valide la structure CSV et l'unicité des codes, évalue le nombre d'exemplaires ainsi que les signatures et cachets ligne par ligne, calcule les statistiques et exporte au besoin une feuille CSV avec somme de contrôle.

![dsh-settlement-docs flux de travail](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## Commandes, outils et interface

| Outil | Niveau de risque | Rôle |
|---|---|---|
| `settlement_template` | R0 (Lecture seule) | Retourne un modèle intégré de liste de contrôle résidentiel, municipal ou décoration |
| `settlement_check` | R0 (Lecture seule) | Compare `checklist_csv` et `submission_csv` et rapporte les écarts et taux de complétude |
| `settlement_export` | R1 (Écriture locale) | Exporte une feuille CSV de revue UTF-8 BOM et renvoie sa somme de contrôle `sha256` |

Voir [docs/configuration.md](docs/configuration.md) pour les paramètres complets et les codes d'erreur.

## Configuration

Aucun fichier de configuration n'est requis. Pour personnaliser le répertoire de base d'export, définissez `DSH_SETTLEMENT_DOCS_HOME` (par défaut : `$DSH_HOME/dsh-settlement-docs`). Consultez [docs/configuration.md](docs/configuration.md) pour les contraintes de nom de fichier et les codes d'erreur.

## Limites de sécurité, permissions et restrictions connues

- **Hors ligne et zéro réseau** : N'effectue aucune requête réseau et n'appelle aucun service externe.
- **Chemin d'export confiné** : `settlement_export` écrit exclusivement sous `$DSH_HOME/dsh-settlement-docs/exports/` et limite les noms de fichier à `[A-Za-z0-9._-]` (120 caractères max.).
- **Analyse fail-fast** : Les codes inconnus (`E_SETTLEMENT_UNKNOWN_CODE`), doublons (`E_SETTLEMENT_DUP_CODE`), entrées vides (`E_SETTLEMENT_EMPTY`) et lignes mal formées (`E_SETTLEMENT_CSV_ROW`) provoquent un arrêt immédiat sans supposition silencieuse.
- **Statut obsolète** : Obsolète depuis le 2026-12-06 ; utilisez `dsh-construction-doc-check` pour les nouveaux projets.

## Compatibilité

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut `0.4.1-alpha.1`) · Node.js `^24.22.3 || >=26.13.1` · Zéro dépendance d'exécution
<!-- /automd:compat -->

## Extensions et usage avancé

- Partez de la sortie de `settlement_template` et adaptez les codes aux règles internes d'archivage avant de la passer en `checklist_csv`.
- Conservez l'empreinte `sha256` retournée avec vos feuilles exportées pour la piste d'audit.
- Migrez vers `dsh-construction-doc-check` pour une maintenance active et des vérifications élargies.

## FAQ

**Q : Pourquoi ce plugin n'est-il pas listé par défaut ?**
R : Il a été marqué obsolète le 2026-12-06 (`dsh.bundle.listedByDefault: false`), tout en restant installable pour la migration des scripts existants.

**Q : Effectue-t-il de l'OCR sur des PDF scannés ou des photos pour détecter les cachets ?**
R : Non. Il exécute uniquement une validation déterministe sur des listes CSV structurées.

**Q : Les caractères chinois s'affichent-ils correctement dans Excel ?**
R : Oui. `settlement_export` écrit un en-tête UTF-8 BOM compatible directement avec Excel.

## Écosystème et interopérabilité

- **Remplacement recommandé** : `dsh-construction-doc-check`.
- **Plugins associés** : Se combine avec `dsh-progress-payment` pour couvrir la facturation d'avancement jusqu'au décompte final.
- Parcourez l'ensemble des plugins PerryLink DSH dans [docs/family.md](docs/family.md).

## Développement et licence

```bash
pnpm install
pnpm run check
```

`pnpm run check` exécute `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate`.

Distribué sous licence [Apache-2.0](LICENSE).
