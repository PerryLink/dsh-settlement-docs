import test from 'node:test';
import assert from 'node:assert/strict';
import { auditSettlementPackageV2 } from '../lib/v2-domain-ops.js';

test('auditSettlementPackageV2 checks missing docs and BigInt settlement variance', () => {
  const res = auditSettlementPackageV2(
    {
      packageId: 'SET-01',
      submittedDocTypes: ['completion-cert', 'invoice'],
      claimedAmountText: '500,000.00',
      auditedAmountText: '495,000.00',
    },
    {
      snapshotId: 'set-2026',
      effectiveFrom: '2026-01-01',
      effectiveTo: '2026-12-31',
      requiredDocTypes: ['completion-cert', 'invoice', 'warranty-letter'],
      maxVarianceCents: 10000n,
    },
    '2026-06-01',
  );
  assert.equal(res.schemaVersion, 'DomainResult/v1');
  assert.deepEqual(res.data.missingDocTypes, ['warranty-letter']);
  assert.equal(res.data.varianceFormatted, '5000.00');
  assert.equal(res.data.readyForSignoff, false);
});
