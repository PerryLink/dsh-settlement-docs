#!/usr/bin/env node
// Eleven-language README sync gate: verifies all 11 standard hyphenated README
// files exist, carry the canonical 11-language switcher, share the same number
// of `## ` sections as README.md, include the install command, and retain the
// configuration environment variable key. Read-only; zero third-party deps.
import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))

const FILES = [
  'README.md',
  'README-zh-TW.md',
  'README-en.md',
  'README-ja.md',
  'README-ko.md',
  'README-hi.md',
  'README-es.md',
  'README-pt.md',
  'README-fr.md',
  'README-de.md',
  'README-ru.md',
]

const CANONICAL_SWITCHER =
  '[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)'

const INSTALL_COMMAND = 'dsh plugin add dsh-settlement-docs'
const EXPECTED_KEYS = ['DSH_SETTLEMENT_DOCS_HOME']

const sectionCount = (text) => (text.match(/^## /gmu) ?? []).length

const failures = []
const contents = new Map()

for (const file of FILES) {
  const filePath = path.join(root, file)
  if (!existsSync(filePath)) {
    failures.push(`${file} is missing`)
    continue
  }
  const text = readFileSync(filePath, 'utf8')
  if (text.trim() === '') {
    failures.push(`${file} is empty`)
    continue
  }
  contents.set(file, text)
}

const sourceText = contents.get('README.md')
if (!sourceText) {
  console.error('readme-sync failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

const expectedSections = sectionCount(sourceText)

for (const file of FILES) {
  const text = contents.get(file)
  if (!text) continue

  if (!text.includes(CANONICAL_SWITCHER)) {
    failures.push(`${file}: missing canonical 11-language switcher`)
  }

  const count = sectionCount(text)
  if (count !== expectedSections) {
    failures.push(`${file}: ${count} '## ' sections, expected ${expectedSections}`)
  }

  if (!text.includes(INSTALL_COMMAND)) {
    failures.push(`${file}: missing install command "${INSTALL_COMMAND}"`)
  }

  for (const key of EXPECTED_KEYS) {
    if (!text.includes(`\`${key}\``)) {
      failures.push(`${file}: missing config key \`${key}\``)
    }
  }
}

if (failures.length > 0) {
  console.error('readme-sync failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log(
  `readme-sync: all ${FILES.length} READMEs share ${expectedSections} sections, canonical 11-language switcher, 1 install command, and ${EXPECTED_KEYS.length} config key(s)`,
)
