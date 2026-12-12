import assert from 'node:assert/strict';
import test from 'node:test';
import { DEPOSIT_SCHEMES } from '../src/data/cards/deposits.ts';
import { DOMESTIC_UNIVERSAL_SECTIONS } from '../src/data/cards/domestic.ts';
import {
  compareUnicardPlans,
  estimateCardCashback,
  estimateDepositInterest,
} from '../src/lib/cards/calculators.ts';

function findScheme(fullName) {
  const scheme = DEPOSIT_SCHEMES.find((item) => item.fullName === fullName);
  assert.ok(scheme, `Missing deposit scheme: ${fullName}`);
  return scheme;
}

test('estimateCardCashback handles zero spend, multi-tranche caps, and subscription fees', () => {
  const sportRule = {
    baseRate: 0.01,
    tiers: [
      { bonusRate: 0.01, capSpendTwd: 5000 },
      { bonusRate: 0.03, capSpendTwd: 10000 },
    ],
  };

  assert.deepEqual(estimateCardCashback(sportRule, 0), {
    rewardTwd: 0,
    effectiveRatePct: 0,
    capped: false,
  });

  // NT$ 5,000 uncapped: 50 + 50 + 150 = 250 (5%)
  assert.deepEqual(estimateCardCashback(sportRule, 5000), {
    rewardTwd: 250,
    effectiveRatePct: 5,
    capped: false,
  });

  // NT$ 20,000: base 200 + 50 + 300 = 550 (2.75%, capped)
  assert.deepEqual(estimateCardCashback(sportRule, 20000), {
    rewardTwd: 550,
    effectiveRatePct: 2.75,
    capped: true,
  });

  // Unicard UP selection with 149-pt fee deducted
  const unicardUpRule = {
    baseRate: 0.01,
    tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
    monthlyFeeTwd: 149,
  };
  assert.deepEqual(estimateCardCashback(unicardUpRule, 20000), {
    rewardTwd: 751,
    effectiveRatePct: 3.76,
    capped: false,
  });
});

test('compareUnicardPlans verifies breakeven at NT$ 14,900 and waiver logic', () => {
  const atBreakeven = compareUnicardPlans(14900, false);
  assert.equal(atBreakeven.netDiff, 0);
  assert.equal(atBreakeven.recommendUp, false);

  const above = compareUnicardPlans(15000, false);
  assert.equal(above.netDiff, 1);
  assert.equal(above.recommendUp, true);

  const below = compareUnicardPlans(10000, false);
  assert.equal(below.netDiff, -49);
  assert.equal(below.recommendUp, false);

  const waived = compareUnicardPlans(10000, true);
  assert.equal(waived.netDiff, 100);
  assert.equal(waived.recommendUp, true);
});

test('estimateDepositInterest matches verified 100,000 / 30-day probes', () => {
  const obankNew = estimateDepositInterest(
    findScheme('王道銀行｜新戶活儲'),
    100000,
    30,
    '2026-12-12',
  );
  assert.equal(obankNew.estimatedInterestTwd, 921);
  assert.equal(obankNew.promoDays, 28);
  assert.equal(obankNew.isPartialKnown, true);
  assert.equal(
    obankNew.displayLabel,
    '已知利息約 NT$ 921／30 天（優惠適用 28 天）',
  );

  const nnbNew = estimateDepositInterest(
    findScheme('聯邦 New New Bank｜新戶'),
    100000,
    30,
    '2026-12-12',
  );
  assert.equal(nnbNew.estimatedInterestTwd, 612);
  assert.equal(nnbNew.promoDays, 21);
  assert.equal(nnbNew.isPartialKnown, false);

  const yuantaNew = estimateDepositInterest(
    findScheme('元大銀行｜數位帳戶新戶'),
    100000,
    30,
    '2026-12-12',
  );
  assert.equal(yuantaNew.estimatedInterestTwd, 527);
  assert.equal(yuantaNew.promoDays, 30);
  assert.equal(yuantaNew.isPartialKnown, false);

  const bankee = estimateDepositInterest(
    findScheme('遠東商銀 Bankee｜好友推薦'),
    100000,
    30,
    '2026-12-12',
  );
  assert.equal(bankee.estimatedInterestTwd, 118);
  assert.equal(bankee.promoDays, 0);
  assert.equal(bankee.isPartialKnown, false);

  const chb = estimateDepositInterest(
    findScheme('彰銀 e財寶｜新戶'),
    100000,
    30,
    '2026-12-12',
  );
  assert.equal(chb.estimatedInterestTwd, 68);
  assert.equal(chb.promoDays, 10);
  assert.equal(chb.isPartialKnown, true);
});

test('estimateDepositInterest handles minimum balance thresholds and 90-day promo windows', () => {
  const below5k = [
    '元大銀行｜數位帳戶新戶',
    '凱基 Karry｜新戶達標',
    '台北富邦｜數位帳戶新戶',
    '彰銀 e財寶｜新戶',
    '王道銀行｜階梯活儲',
    '土地銀行｜數位存款',
    '合作金庫｜數位存款帳戶',
  ];

  for (const name of below5k) {
    const res = estimateDepositInterest(
      findScheme(name),
      4000,
      30,
      '2026-12-12',
    );
    assert.equal(res.eligible, false, `${name} should be ineligible at NT$ 4,000`);
    assert.equal(res.displayLabel, '未達起息或啟用金額');
  }

  const bankee90 = estimateDepositInterest(
    findScheme('遠東商銀 Bankee｜好友推薦'),
    100000,
    90,
    '2026-12-12',
  );
  assert.equal(bankee90.estimatedInterestTwd, 434);
  assert.equal(bankee90.promoDays, 50);

  const richartNew90 = estimateDepositInterest(
    findScheme('台新 Richart｜新朋友優利子帳戶'),
    100000,
    90,
    '2026-12-12',
  );
  assert.equal(richartNew90.estimatedInterestTwd, 834);
  assert.equal(richartNew90.promoDays, 87);
});

test('fubon-momo-online reflects 2026/10-2027/1 2,000 mo-coin cap and 0% above cap', () => {
  const onlineSection = DOMESTIC_UNIVERSAL_SECTIONS.find(
    (sec) => sec.id === 'online-shopping',
  );
  assert.ok(onlineSection, 'Missing online-shopping section');
  const momo = onlineSection.items.find((item) => item.id === 'fubon-momo-online');
  assert.ok(momo?.tiers?.[0]?.calcRule, 'Missing fubon-momo-online calcRule');
  const rule = momo.tiers[0].calcRule;

  assert.deepEqual(estimateCardCashback(rule, 10000), {
    rewardTwd: 300,
    effectiveRatePct: 3,
    capped: false,
  });

  assert.deepEqual(estimateCardCashback(rule, 66667), {
    rewardTwd: 2000,
    effectiveRatePct: 3,
    capped: false,
  });

  assert.deepEqual(estimateCardCashback(rule, 80000), {
    rewardTwd: 2000,
    effectiveRatePct: 2.5,
    capped: true,
  });
});

