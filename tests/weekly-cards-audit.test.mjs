import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildAuditMarkdown,
  classifyExpiries,
  collectAuditSnapshot,
  extractLatestIsoDate,
} from '../scripts/weekly-cards-audit.mjs';

test('extractLatestIsoDate extracts latest YYYY-MM-DD from mixed strings and skips non-dates', () => {
  assert.equal(extractLatestIsoDate('至 2026-12-31'), '2026-12-31');
  assert.equal(
    extractLatestIsoDate('2026/12/31 ( 適用至27/3/31 )'),
    '2026-12-31',
  );
  assert.equal(
    extractLatestIsoDate('2026-12-31／前月達標後次月 6 日起，最長至 2027-02-05'),
    '2027-02-05',
  );
  assert.equal(extractLatestIsoDate('到央行升降息'), null);
  assert.equal(extractLatestIsoDate('2026/2/30'), null);
});

test('classifyExpiries separates expired and expiringSoon within window', () => {
  const sample = [
    { section: '國內萬用', name: 'Card A', rawDateText: '至 2026-12-10' },
    { section: '國內萬用', name: 'Card B', rawDateText: '至 2026-12-20' },
    { section: '機票推薦', name: 'Card C', rawDateText: '至 2026-12-31' },
    { section: '高利活儲', name: 'Bank D', rawDateText: '到央行升降息' },
  ];

  const result = classifyExpiries(sample, '2026-12-12', 14);
  assert.equal(result.expired.length, 1);
  assert.equal(result.expired[0].name, 'Card A');

  assert.equal(result.expiringSoon.length, 1);
  assert.equal(result.expiringSoon[0].name, 'Card B');
});

test('collectAuditSnapshot and buildAuditMarkdown run cleanly against live card data', async () => {
  const snapshot = await collectAuditSnapshot({
    todayIso: '2026-12-12',
    windowDays: 14,
  });

  assert.equal(snapshot.siteLastVerified, '2026-12-12');
  assert.ok(snapshot.urls.length > 20);
  assert.ok(snapshot.pendingItems.length >= 2);

  const md = buildAuditMarkdown({
    ...snapshot,
    linkCheck: {
      total: snapshot.urls.length,
      okCount: snapshot.urls.length - 1,
      wafBlocked: [{ url: 'https://example.com/waf', status: 403 }],
      hardFailures: [],
    },
  });

  assert.match(md, /每週信用卡與高利活儲自動檢查報告（2026-12-12）/);
  assert.match(md, /疑遭 WAF 阻擋/);
  assert.match(md, /建議下一步/);
});
