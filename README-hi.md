# dsh-settlement-docs

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **पदावनत (2026-12-06)**: यह प्लगइन पदावनत है और डिफ़ॉल्ट बंडल सूचियों से छिपा हुआ है (`dsh.bundle.listedByDefault: false`)। नए निर्माण दस्तावेज़ सत्यापन वर्कफ़्लो के लिए कृपया **[dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)** पर माइग्रेट करें।

निर्माण अंतिम-निपटान दस्तावेज़ चेकलिस्ट की तुलना वास्तव में जमा की गई सामग्री से करें — अनुपस्थित आइटम, कम प्रतियाँ, अनुपस्थित हस्ताक्षर/मुहरों को फ़्लैग करें, पूर्णता दरों की गणना करें और एक समीक्षा वर्कशीट CSV एक्सपोर्ट करें।

![dsh-settlement-docs tool card](docs/assets/dsh-settlement-docs-tool-card-2026-12-13.png)

## अवलोकन

`dsh-settlement-docs` निर्माण लागत निपटान और हैंडओवर आर्काइविंग के लिए बनाया गया एक स्थानीय DeepSeek Harness (DSH) प्लगइन है। इसमें आवास, नगरपालिका और सजावट परियोजनाओं के लिए अंतर्निहित मानक चेकलिस्ट शामिल हैं, यह मानक `checklist_csv` की तुलना वास्तविक `submission_csv` से निश्चित रूप से करता है, आवश्यक और समग्र पूर्णता दरों की गणना करता है, और एक UTF-8 BOM CSV समीक्षा वर्कशीट एक्सपोर्ट करता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin add dsh-settlement-docs
```

### 2. बंडल किए गए नमूने के साथ चलाएँ

चैट में DeepSeek Harness से पूछें:

> Check this final-settlement checklist against the submission CSV, list missing documents, short copies, and missing signatures, and export the review worksheet.

प्लगइन `samples/quickstart/input/checklist-housing.csv` में बंडल किए गए नमूने को पढ़ता है, अनुपस्थित आइटम और पूर्णता दरें रिपोर्ट करता है, और CSV वर्कशीट को `$DSH_HOME/dsh-settlement-docs/exports/` में लिखता है।

![dsh-settlement-docs quickstart example](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **तीन अंतर्निहित प्रोजेक्ट टेम्पलेट**: `settlement_template` के माध्यम से `housing` (`房建`, 14 आइटम / 12 आवश्यक), `municipal` (`市政`, 13 आइटम / 12 आवश्यक), और `decoration` (`装饰`, 12 आइटम / 11 आवश्यक) के लिए मानक अंतिम-निपटान चेकलिस्ट प्राप्त करें।
- **पाँच-आयामी अंतर पहचान**: `settlement_check` चेकलिस्ट बनाम सबमिशन CSV की तुलना करता है और `missing`, `optional_missing`, `copies_short`, `unsigned`, और `unstamped` आइटम फ़्लैग करता है।
- **पूर्णता मीट्रिक और फ़ेल-फ़ास्ट सत्यापन**: आवश्यक और समग्र पूर्णता दरों की गणना करता है और अज्ञात कोड, डुप्लिकेट कोड, खाली इनपुट या ख़राब CSV पंक्तियों पर तुरंत विफल हो जाता है।
- **ऑडिटेबल CSV एक्सपोर्ट**: `settlement_export` प्लगइन एक्सपोर्ट डायरेक्टरी में UTF-8 BOM CSV वर्कशीट लिखता है और उसका `sha256` डाइजेस्ट लौटाता है।

## यह कैसे काम करता है

यह प्लगइन शून्य रनटाइम निर्भरताओं के साथ पूरी तरह स्थानीय रूप से चलता है। यह CSV संरचना और कोड की विशिष्टता को सत्यापित करता है, आइटम दर आइटम प्रतियों की संख्या और हस्ताक्षर/मुहर फ़्लैग का मूल्यांकन करता है, पूर्णता आँकड़ों की गणना करता है, और वैकल्पिक रूप से चेकसम युक्त CSV वर्कशीट एक्सपोर्ट करता है।

![dsh-settlement-docs workflow](docs/assets/dsh-settlement-docs-flow-v5-light.svg)

## कमांड, टूल और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `settlement_template` | R0 (केवल-पठन) | आवास, नगरपालिका या सजावट निपटान चेकलिस्ट का अंतर्निहित टेम्पलेट लौटाता है |
| `settlement_check` | R0 (केवल-पठन) | `checklist_csv` की तुलना `submission_csv` से करता है और अंतर व पूर्णता दरें रिपोर्ट करता है |
| `settlement_export` | R1 (स्थानीय लेखन) | UTF-8 BOM समीक्षा वर्कशीट CSV एक्सपोर्ट करता है और उसका `sha256` चेकसम लौटाता है |

पूर्ण पैरामीटर विवरण और त्रुटि कोड के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

किसी कॉन्फ़िगरेशन फ़ाइल की आवश्यकता नहीं है। एक्सपोर्ट बेस डायरेक्टरी ओवरराइड करने के लिए `DSH_SETTLEMENT_DOCS_HOME` सेट करें (डिफ़ॉल्ट: `$DSH_HOME/dsh-settlement-docs`)। फ़ाइल नाम सीमाओं और त्रुटि कोड के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **ऑफ़लाइन और शून्य नेटवर्क**: कोई नेटवर्क अनुरोध नहीं करता और किसी बाहरी सेवा को कॉल नहीं करता।
- **सीमित एक्सपोर्ट पथ**: `settlement_export` विशेष रूप से `$DSH_HOME/dsh-settlement-docs/exports/` के अंतर्गत लिखता है और फ़ाइल नामों को `[A-Za-z0-9._-]` (अधिकतम 120 अक्षर) तक सीमित रखता है।
- **फ़ेल-फ़ास्ट पार्सिंग**: अज्ञात कोड (`E_SETTLEMENT_UNKNOWN_CODE`), डुप्लिकेट कोड (`E_SETTLEMENT_DUP_CODE`), खाली इनपुट (`E_SETTLEMENT_EMPTY`), और ख़राब पंक्तियाँ (`E_SETTLEMENT_CSV_ROW`) बिना चुपचाप अनुमान लगाए तुरंत रुक जाती हैं।
- **पदावनत स्थिति**: 2026-12-06 को पदावनत; नए कार्यों के लिए [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check) का उपयोग करें।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC डिफ़ॉल्ट मोड के अनुकूल) · Node.js `^24.22.3 || >=26.13.1` · शून्य रनटाइम निर्भरताएँ
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **2,751** (2026-11-02 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-02:2026-12-21/dsh-settlement-docs); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## एक्सटेंशन और उन्नत उपयोग

- `checklist_csv` के रूप में पास करने से पहले उद्यम आर्काइविंग मानकों के अनुरूप आइटम कोड अनुकूलित करने के लिए `settlement_template` आउटपुट से शुरुआत करें।
- ऑडिट ट्रेल के लिए एक्सपोर्ट की गई वर्कशीट के साथ लौटाया गया `sha256` हैश रिकॉर्ड करें।
- सक्रिय रखरखाव और व्यापक निर्माण दस्तावेज़ जाँच के लिए [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check) पर माइग्रेट करें।

## अक्सर पूछे जाने वाले प्रश्न

**प्रश्न: यह प्लगइन डिफ़ॉल्ट रूप से सूचीबद्ध क्यों नहीं है?**
उत्तर: इसे 2026-12-06 को पदावनत किया गया था (`dsh.bundle.listedByDefault: false`), जबकि माइग्रेशन के दौरान पुराने वर्कफ़्लो के लिए यह इंस्टॉल करने योग्य बना हुआ है।

**प्रश्न: क्या यह मुहरों का पता लगाने के लिए स्कैन किए गए PDF या फ़ोटो पर OCR चलाता है?**
उत्तर: नहीं। यह केवल संरचित CSV चेकलिस्ट पर निश्चित सत्यापन करता है।

**प्रश्न: क्या Excel में चीनी अक्षर सही ढंग से प्रदर्शित होंगे?**
उत्तर: हाँ। `settlement_export` सीधी Excel संगतता के लिए UTF-8 BOM हेडर लिखता है।

## इकोसिस्टम और इंटरऑपरेबिलिटी

- **अनुशंसित प्रतिस्थापन**: [dsh-construction-doc-check](https://github.com/PerryLink/dsh-construction-doc-check)।
- **संबंधित प्लगइन**: निर्माण बिलिंग और निपटान वर्कफ़्लो के लिए [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) के साथ काम करता है।
- [docs/family.md](docs/family.md) में सभी 99 PerryLink DSH प्लगइन ब्राउज़ करें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run lint && pnpm run typecheck && pnpm test && pnpm run check:readmes && pnpm gate` निष्पादित करता है।

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
<!-- /automd:footer -->
