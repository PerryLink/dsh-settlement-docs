export interface SettlementChecklistSnapshot {
  readonly snapshotId: string;
  readonly effectiveFrom: string;
  readonly effectiveTo: string;
  readonly requiredDocTypes: readonly string[];
  readonly maxVarianceCents: bigint;
}

export interface SettlementPackageInput {
  readonly packageId: string;
  readonly submittedDocTypes: readonly string[];
  readonly claimedAmountText: string;
  readonly auditedAmountText: string;
}

export interface SettlementAuditResult {
  readonly packageId: string;
  readonly missingDocTypes: readonly string[];
  readonly varianceFormatted: string;
  readonly readyForSignoff: boolean;
}

export interface DomainResultV1<T> {
  readonly schemaVersion: 'DomainResult/v1';
  readonly domain: 'settlement-docs';
  readonly pinnedSnapshotId: string;
  readonly data: T;
  readonly warnings: readonly string[];
}

function parseCents(raw: string): bigint {
  const s = raw.trim();
  const paren = s.startsWith('(') && s.endsWith(')');
  const clean = (paren ? s.slice(1, -1) : s).replace(/[,_\s¥$]/g, '');
  const neg = paren || clean.startsWith('-');
  const [w, f = ''] = clean.replace(/^[+-]/, '').split('.');
  const v = BigInt(w ?? '0') * 100n + BigInt(f.padEnd(2, '0').slice(0, 2));
  return neg ? -v : v;
}

function formatCents(v: bigint): string {
  const neg = v < 0n;
  const abs = neg ? -v : v;
  return `${neg ? '-' : ''}${(abs / 100n).toString()}.${(abs % 100n).toString().padStart(2, '0')}`;
}

export function auditSettlementPackageV2(
  pkg: SettlementPackageInput,
  snapshot: SettlementChecklistSnapshot,
  asOfDate: string,
): DomainResultV1<SettlementAuditResult> {
  const warnings: string[] = [];
  if (asOfDate < snapshot.effectiveFrom || asOfDate > snapshot.effectiveTo) {
    warnings.push(`Settlement checklist snapshot ${snapshot.snapshotId} is outside effective period.`);
  }
  const present = new Set(pkg.submittedDocTypes.map((d) => d.trim().toLowerCase()));
  const missingDocTypes = snapshot.requiredDocTypes.filter((req) => !present.has(req.trim().toLowerCase()));
  const variance = parseCents(pkg.claimedAmountText) - parseCents(pkg.auditedAmountText);
  const absVar = variance < 0n ? -variance : variance;
  const readyForSignoff = missingDocTypes.length === 0 && absVar <= snapshot.maxVarianceCents;

  return {
    schemaVersion: 'DomainResult/v1',
    domain: 'settlement-docs',
    pinnedSnapshotId: snapshot.snapshotId,
    data: {
      packageId: pkg.packageId,
      missingDocTypes,
      varianceFormatted: formatCents(variance),
      readyForSignoff,
    },
    warnings,
  };
}
