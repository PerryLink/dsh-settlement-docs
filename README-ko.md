# dsh-settlement-docs

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **지원 중단(2026-12-06)**: 이 플러그인은 지원이 중단되었으며 기본 번들 목록에 표시되지 않습니다(`dsh.bundle.listedByDefault: false`). 신규 건설 준공 서류 검증 워크플로는 대체 플러그인 **`dsh-construction-doc-check`** 로 마이그레이션하세요.

건설 준공 정산 표준 서류 체크리스트와 실제 제출 목록을 대조해 누락 항목, 부수 부족, 서명/날인 누락을 탐지하고 구비율을 계산해 검토용 CSV 워크시트로 내보냅니다.

![dsh-settlement-docs 도구 카드](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## 개요

`dsh-settlement-docs`는 건설 공사비 정산 및 준공 아카이빙을 위한 로컬 DeepSeek Harness(DSH) 플러그인입니다. 건축(housing), 토목/시정(municipal), 인테리어(decoration) 3종의 표준 체크리스트 템플릿을 내장하고 있으며, 표준 `checklist_csv`와 실제 `submission_csv`를 결정론적으로 비교해 필수/전체 구비율을 계산하고 UTF-8 BOM CSV 검토표를 생성합니다.

## 빠른 시작

### 1. 플러그인 설치

```bash
dsh plugin add dsh-settlement-docs
```

### 2. 기본 샘플로 실행

DeepSeek Harness 채팅에서 다음과 같이 요청하세요:

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

내장 샘플 `samples/quickstart/input/checklist-housing.csv`를 읽어 누락 항목과 구비율을 보고하고 `$DSH_HOME/dsh-settlement-docs/exports/`에 CSV 검토표를 저장합니다.

![dsh-settlement-docs 빠른 시작 예시](docs/assets/quickstart.png)

## 핵심 기능

- **3종 내장 프로젝트 템플릿**: `settlement_template`으로 건축(`housing`/`房建`, 14항목/필수 12), 시정(`municipal`/`市政`, 13항목/필수 12), 인테리어(`decoration`/`装饰`, 12항목/필수 11) 표준 체크리스트를 조회합니다.
- **5차원 누락 탐지**: `settlement_check`가 체크리스트와 제출 CSV를 대조해 `missing`, `optional_missing`, `copies_short`, `unsigned`, `unstamped`를 표시합니다.
- **구비율 집계 및 빠른 실패 검증**: 필수/전체 구비율을 계산하며 알 수 없는 코드, 중복 코드, 빈 입력, 잘못된 CSV 행이 있으면 즉시 오류 코드와 함께 중단합니다.
- **감사 가능한 CSV 내보내기**: `settlement_export`가 UTF-8 BOM CSV 워크시트를 내보내고 `sha256` 해시를 반환합니다.

## 동작 방식

외부 런타임 의존성이 없는 완전 로컬 결정론적 로직으로 동작합니다. CSV 구조와 코드 유일성을 검증하고 항목별 부수 및 서명/날인 여부를 판정한 뒤, 구비율 통계와 체크섬이 포함된 CSV 워크시트를 생성합니다.

![dsh-settlement-docs 워크플로](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## 명령어, 도구 및 UI

| 도구 | 위험 등급 | 용도 |
|---|---|---|
| `settlement_template` | R0(읽기 전용) | 건축·시정·인테리어 표준 준공 정산 체크리스트 템플릿 반환 |
| `settlement_check` | R0(읽기 전용) | `checklist_csv`와 `submission_csv`를 비교해 누락 항목과 구비율 보고 |
| `settlement_export` | R1(로컬 쓰기) | UTF-8 BOM 검토표 CSV를 내보내고 `sha256` 체크섬 반환 |

전체 파라미터와 오류 코드는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 구성

별도 설정 파일이 필요하지 않습니다. 내보내기 기본 디렉터리를 변경하려면 환경 변수 `DSH_SETTLEMENT_DOCS_HOME`(기본값: `$DSH_HOME/dsh-settlement-docs`)을 설정하세요. 파일명 규칙과 오류 코드는 [docs/configuration.md](docs/configuration.md)에 정리되어 있습니다.

## 보안 경계, 권한 및 알려진 제한 사항

- **오프라인 및 무네트워크**: 네트워크 요청이나 외부 클라우드 호출을 전혀 수행하지 않습니다.
- **제한된 내보내기 경로**: `settlement_export`는 `$DSH_HOME/dsh-settlement-docs/exports/` 하위에만 쓰며 파일명을 `[A-Za-z0-9._-]`(최대 120자)로 제한합니다.
- **빠른 실패 파싱**: 미정의 코드(`E_SETTLEMENT_UNKNOWN_CODE`), 중복 코드(`E_SETTLEMENT_DUP_CODE`), 빈 입력(`E_SETTLEMENT_EMPTY`), 잘못된 행(`E_SETTLEMENT_CSV_ROW`)은 추정 없이 즉시 중단합니다.
- **지원 중단 상태**: 2026-12-06부로 지원이 중단되었으므로 신규 작업에는 `dsh-construction-doc-check`를 사용하세요.

## 호환성

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`(`0.4.1-alpha.1` PTC 기본 모드 지원) · Node.js `^24.22.3 || >=26.13.1` · 런타임 의존성 없음
<!-- /automd:compat -->

## 확장 및 고급 사용법

- `settlement_template` 출력을 사내 아카이빙 기준에 맞게 수정한 뒤 `checklist_csv`로 전달할 수 있습니다.
- 반환된 `sha256` 해시를 내보낸 워크시트와 함께 감사 추적 기록으로 보관할 수 있습니다.
- 지속적인 유지보수와 폭넓은 건설 서류 검증은 `dsh-construction-doc-check`로 마이그레이션하세요.

## FAQ

**Q: 설치 후 기본 목록에 표시되지 않는 이유는 무엇인가요?**
A: 2026-12-06에 지원이 중단되어 `dsh.bundle.listedByDefault: false`로 설정되어 있으며, 기존 스크립트 마이그레이션 호환성을 위해 설치는 유지됩니다.

**Q: 스캔된 PDF나 사진에서 OCR로 도장이나 서명을 인식하나요?**
A: 아니요. 구조화된 CSV 체크리스트에 대한 결정론적 검증만 수행합니다.

**Q: 내보낸 CSV를 Excel에서 열면 한글/중문이 깨지나요?**
A: 깨지지 않습니다. `settlement_export`는 Excel 호환을 위해 UTF-8 BOM 헤더를 기록합니다.

## 생태계 및 상호운용성

- **권장 대체 플러그인**: `dsh-construction-doc-check`
- **관련 플러그인**: 기성금 관리용 `dsh-progress-payment`와 함께 건설 정산 흐름을 구성할 수 있습니다.
- 전체 PerryLink DSH 플러그인 목록은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

`pnpm run check`는 `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate`를 실행합니다.

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
