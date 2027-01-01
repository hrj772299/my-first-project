import assert from 'node:assert/strict';
import test from 'node:test';
import { DEPOSIT_SCHEMES } from '../src/data/cards/deposits.ts';
import {
  DOMESTIC_UNIVERSAL_SECTIONS,
  PERSONAL_ITEMS_BY_FILTER,
} from '../src/data/cards/domestic.ts';
import {
  FLIGHT_CARDS,
  JAPAN_SPEND_CARDS,
  KOREA_MOBILE_PAY_ITEMS,
  KOREA_SPEND_CARDS,
} from '../src/data/cards/travel.ts';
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

  // Unicard UP selection with 2027 199-pt fee deducted
  const unicardUpRule = {
    baseRate: 0.01,
    tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
    monthlyFeeTwd: 199,
  };
  assert.deepEqual(estimateCardCashback(unicardUpRule, 20000), {
    rewardTwd: 701,
    effectiveRatePct: 3.51,
    capped: false,
  });
});

test('compareUnicardPlans verifies breakeven at NT$ 19,900 and waiver logic', () => {
  const atBreakeven = compareUnicardPlans(19900, false);
  assert.equal(atBreakeven.netDiff, 0);
  assert.equal(atBreakeven.recommendUp, false);

  const above = compareUnicardPlans(20000, false);
  assert.equal(above.netDiff, 1);
  assert.equal(above.recommendUp, true);

  const below = compareUnicardPlans(10000, false);
  assert.equal(below.netDiff, -99);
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
  assert.equal(obankNew.estimatedInterestTwd, 767);
  assert.equal(obankNew.promoDays, 28);
  assert.equal(obankNew.isPartialKnown, true);
  assert.equal(
    obankNew.displayLabel,
    '已知利息約 NT$ 767／30 天（優惠適用 28 天）',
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
  assert.equal(yuantaNew.estimatedInterestTwd, 530);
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
  assert.equal(bankee90.estimatedInterestTwd, 491);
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

test('2027-01-01 audit rules update travel, mobile pay, and deposit calculators', () => {
  // Personal filter exclusions: Laidians requires registration, Unicard dropped jko
  assert.ok(!PERSONAL_ITEMS_BY_FILTER.common.some((c) => c.id === 'p-laidian'));
  assert.ok(!PERSONAL_ITEMS_BY_FILTER.line.some((c) => c.id === 'p-laidian'));
  assert.ok(!PERSONAL_ITEMS_BY_FILTER.jko.some((c) => c.id === 'p-unicard'));
  const mobileUnicard = DOMESTIC_UNIVERSAL_SECTIONS[0].items.find(
    (c) => c.id === 'esun-unicard-mobile',
  );
  assert.ok(!mobileUnicard.filterTags.includes('jko'));

  // Flight updates: M World cap NT$20,000, CHB Fun 2.8%
  const mworld = FLIGHT_CARDS.find((c) => c.id === 'flight-ubot-mworld');
  assert.equal(estimateCardCashback(mworld.tiers[0].calcRule, 20000).rewardTwd, 1200);
  const chbFun = FLIGHT_CARDS.find((c) => c.id === 'flight-chb-fun');
  assert.equal(chbFun.tiers[0].rateValue, 2.8);
  assert.equal(
    estimateCardCashback(chbFun.tiers[0].calcRule, 22727).capped,
    false,
  );
  assert.equal(
    estimateCardCashback(chbFun.tiers[0].calcRule, 30000).capped,
    true,
  );

  // Japan Kumamon: NT$400 cap (NT$6,667) & PayPay 6%
  const jpKumamon = JAPAN_SPEND_CARDS.find((c) => c.id === 'jp-kumamon-designated');
  assert.equal(estimateCardCashback(jpKumamon.calcRule, 10000).capped, true);
  assert.equal(estimateCardCashback(jpKumamon.calcRule, 10000).rewardTwd, 500); // 100 base + 400 cap
  const jpPaypay = JAPAN_SPEND_CARDS.find((c) => c.id === 'jp-kumamon-paypay');
  assert.equal(jpPaypay.netRateValue, 6);
  assert.equal(estimateCardCashback(jpPaypay.calcRule, 10000).rewardTwd, 400);

  // Korea CTBC uniopen: net 4.5% (6% - 1.5%), cap NT$13,333
  const krUniopen = KOREA_SPEND_CARDS.find((c) => c.id === 'kr-ctbc-uniopen');
  assert.equal(krUniopen.netRateValue, 4.5);
  assert.equal(estimateCardCashback(krUniopen.calcRule, 13333).rewardTwd, 600);
  assert.equal(estimateCardCashback(krUniopen.calcRule, 20000).capped, true);

  // Korea EasyWallet: 18.5% / NT$3,243 cap (NT$600 max)
  const krEasy = KOREA_MOBILE_PAY_ITEMS.find((c) => c.id === 'kr-qr-easywallet');
  assert.equal(krEasy.rateValue, 18.5);
  assert.equal(estimateCardCashback(krEasy.calcRule, 5000).rewardTwd, 600);

  // Deposit 2027-01-01 active updates & NNB guardrail
  assert.equal(
    estimateDepositInterest(findScheme('第一銀行 iLEO｜數位帳戶'), 150000, 30, '2027-01-01')
      .estimatedInterestTwd,
    247,
  );
  assert.equal(
    estimateDepositInterest(findScheme('將來銀行｜存款專案 B'), 2000000, 30, '2027-01-01')
      .estimatedInterestTwd,
    3402,
  );
  assert.equal(
    estimateDepositInterest(findScheme('王道銀行｜階梯活儲'), 1000000, 30, '2027-01-01')
      .estimatedInterestTwd,
    1424,
  );
  assert.equal(
    estimateDepositInterest(findScheme('凱基 Karry｜新戶達標'), 50000, 30, '2027-01-01')
      .estimatedInterestTwd,
    370,
  );
  assert.equal(
    findScheme('聯邦 New New Bank｜初級會員').promoTiers[0].upToTwd,
    400000,
    'Active-date guardrail: NNB basic cap remains 400k until 2027-01-20',
  );
  assert.equal(
    findScheme('土地銀行｜數位存款').promoTiers[0].annualRate,
    0.02115,
  );
});
