import type {
  DepositEstimateResult,
  DepositRateTier,
  DepositScheme,
  SpendCalcRule,
  SpendEstimateResult,
} from './types';

export function formatTwd(amount: number): string {
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}NT$ ${Math.abs(rounded).toLocaleString('zh-TW')}`;
}

export function formatPercent(value: number): string {
  return `${Number(value.toFixed(2))}%`;
}

export function estimateCardCashback(
  rule: SpendCalcRule,
  spendTwd: number,
): SpendEstimateResult {
  if (!Number.isFinite(spendTwd) || spendTwd <= 0) {
    return {
      rewardTwd: 0,
      effectiveRatePct: 0,
      capped: false,
    };
  }

  let reward = spendTwd * rule.baseRate;
  let capped = false;

  if (rule.tiers) {
    for (const tier of rule.tiers) {
      if (tier.capSpendTwd !== null && spendTwd > tier.capSpendTwd) {
        capped = true;
      }
      const eligibleSpend =
        tier.capSpendTwd === null
          ? spendTwd
          : Math.min(spendTwd, tier.capSpendTwd);
      reward += eligibleSpend * tier.bonusRate;
    }
  }

  if (rule.monthlyFeeTwd) {
    reward -= rule.monthlyFeeTwd;
  }

  const rewardTwd = Math.round(reward);
  const effectiveRatePct = Number(((reward / spendTwd) * 100).toFixed(2));

  return {
    rewardTwd,
    effectiveRatePct,
    capped,
  };
}

export interface UnicardComparisonResult {
  upTotal: number;
  anyTotal: number;
  netDiff: number;
  recommendUp: boolean;
}

export function compareUnicardPlans(
  monthlySpendTwd: number,
  feeWaived = false,
): UnicardComparisonResult {
  const spend = Math.max(0, monthlySpendTwd);
  const base = spend * 0.01;
  const upBonus = Math.min(spend * 0.035, 5000);
  const anyBonus = Math.min(spend * 0.025, 1000);
  const fee = feeWaived ? 0 : 199;

  const upRaw = base + upBonus - fee;
  const anyRaw = base + anyBonus;

  const rawDiff = upBonus - anyBonus - fee;

  return {
    upTotal: Math.round(upRaw),
    anyTotal: Math.round(anyRaw),
    netDiff: Math.round(rawDiff),
    recommendUp: rawDiff > 1e-9,
  };
}

function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function addDaysUtc(date: Date, days: number): Date {
  const copy = new Date(date.getTime());
  copy.setUTCDate(copy.getUTCDate() + days);
  return copy;
}

function addMonthsMinusOneDayUtc(start: Date, months: number): Date {
  const year = start.getUTCFullYear();
  const month = start.getUTCMonth() + months;
  const day = start.getUTCDate();
  // Clamp to end of target month if day exceeds target month length, then subtract 1 day for inclusive window
  const targetMonthLastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const clampedDay = Math.min(day, targetMonthLastDay);
  const endExclusive = new Date(Date.UTC(year, month, clampedDay));
  return addDaysUtc(endExclusive, -1);
}

function isWeekdayUtc(date: Date): boolean {
  const day = date.getUTCDay();
  return day !== 0 && day !== 6;
}

function advanceBusinessDays(start: Date, count: number): Date {
  let cursor = new Date(start.getTime());
  let remaining = count;
  while (remaining > 0) {
    cursor = addDaysUtc(cursor, 1);
    if (isWeekdayUtc(cursor)) {
      remaining -= 1;
    }
  }
  return cursor;
}

function getPromoWindow(
  scheme: DepositScheme,
  startDate: Date,
): { promoStart: Date; promoEnd: Date | null } {
  let promoStart: Date;

  if (scheme.promoStartIso) {
    promoStart = parseIsoDate(scheme.promoStartIso);
  } else {
    switch (scheme.activationRule) {
      case 'next-business-day':
        promoStart = advanceBusinessDays(startDate, 1);
        break;
      case 'second-business-day':
        promoStart = advanceBusinessDays(startDate, 2);
        break;
      case 'next-month-1st':
        promoStart = new Date(
          Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth() + 1, 1),
        );
        break;
      case 'next-month-21st': {
        promoStart = new Date(
          Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth() + 1, 21),
        );
        break;
      }
      case 'cycle-21st': {
        const day = startDate.getUTCDate();
        if (day <= 20) {
          promoStart = new Date(
            Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), 21),
          );
        } else {
          promoStart = new Date(startDate.getTime());
        }
        break;
      }
      case 'immediate':
      default:
        promoStart = new Date(startDate.getTime());
        break;
    }
  }

  let promoEnd: Date | null = scheme.promoEndDateIso
    ? parseIsoDate(scheme.promoEndDateIso)
    : null;

  if (scheme.promoDurationMonths) {
    const durationEnd = addMonthsMinusOneDayUtc(
      promoStart,
      scheme.promoDurationMonths,
    );
    if (!promoEnd || durationEnd.getTime() < promoEnd.getTime()) {
      promoEnd = durationEnd;
    }
  }

  if (scheme.promoMaxDays) {
    const maxDaysEnd = addDaysUtc(promoStart, scheme.promoMaxDays - 1);
    if (!promoEnd || maxDaysEnd.getTime() < promoEnd.getTime()) {
      promoEnd = maxDaysEnd;
    }
  }

  return { promoStart, promoEnd };
}

function computeDailyInterestFromTiers(
  principalTwd: number,
  tiers: DepositRateTier[],
): { dailyInterest: number; allConfirmed: boolean } {
  let prevCap = 0;
  let dailyInterest = 0;
  let allConfirmed = true;

  for (const tier of tiers) {
    if (principalTwd <= prevCap) {
      break;
    }
    const upper = tier.upToTwd === null ? Infinity : tier.upToTwd;
    const tranchePrincipal = Math.min(principalTwd, upper) - prevCap;
    if (tranchePrincipal > 0) {
      if (!tier.confirmed) {
        allConfirmed = false;
      }
      dailyInterest += (tranchePrincipal * tier.annualRate) / 365;
    }
    prevCap = upper;
  }

  return { dailyInterest, allConfirmed };
}

export function estimateDepositInterest(
  scheme: DepositScheme,
  principalTwd: number,
  days: number,
  startDateIso = '2026-12-12',
): DepositEstimateResult {
  const safePrincipal = Number.isFinite(principalTwd) ? principalTwd : 0;
  const safeDays =
    Number.isFinite(days) && days > 0 ? Math.min(3650, Math.floor(days)) : 0;

  if (safePrincipal < scheme.minBalanceTwd || safePrincipal <= 0 || safeDays <= 0) {
    return {
      schemeId: scheme.id,
      eligible: false,
      estimatedInterestTwd: 0,
      promoDays: 0,
      isPartialKnown: false,
      displayLabel:
        safePrincipal > 0 && safePrincipal < scheme.minBalanceTwd
          ? '未達起息或啟用金額'
          : '輸入金額試算',
      effectiveAnnualRatePct: 0,
    };
  }

  const startDate = parseIsoDate(startDateIso);
  const { promoStart, promoEnd } = getPromoWindow(scheme, startDate);
  const prePromoEnd = scheme.prePromoEndIso
    ? parseIsoDate(scheme.prePromoEndIso)
    : null;

  let totalInterest = 0;
  let promoDays = 0;
  let isPartialKnown = false;

  for (let i = 0; i < safeDays; i += 1) {
    const current = addDaysUtc(startDate, i);
    const currentMs = current.getTime();
    const inPromo =
      currentMs >= promoStart.getTime() &&
      (promoEnd === null || currentMs <= promoEnd.getTime());

    if (inPromo) {
      promoDays += 1;
      const { dailyInterest, allConfirmed } = computeDailyInterestFromTiers(
        safePrincipal,
        scheme.promoTiers,
      );
      totalInterest += dailyInterest;
      if (!allConfirmed) {
        isPartialKnown = true;
      }
      continue;
    }

    if (
      scheme.prePromoTiers &&
      currentMs < promoStart.getTime() &&
      (prePromoEnd === null || currentMs <= prePromoEnd.getTime())
    ) {
      const { dailyInterest, allConfirmed } = computeDailyInterestFromTiers(
        safePrincipal,
        scheme.prePromoTiers,
      );
      totalInterest += dailyInterest;
      if (!allConfirmed) {
        isPartialKnown = true;
      }
      continue;
    }

    if (scheme.regularTiers) {
      const { dailyInterest, allConfirmed } = computeDailyInterestFromTiers(
        safePrincipal,
        scheme.regularTiers,
      );
      totalInterest += dailyInterest;
      if (!allConfirmed) {
        isPartialKnown = true;
      }
    } else {
      isPartialKnown = true;
    }
  }

  const estimatedInterestTwd = Math.round(totalInterest);
  const prefix = isPartialKnown ? '已知利息約' : '約';
  const displayLabel = `${prefix} ${formatTwd(estimatedInterestTwd)}／${safeDays} 天（優惠適用 ${promoDays} 天）`;
  const effectiveAnnualRatePct = Number(
    ((totalInterest / safePrincipal) * (365 / safeDays) * 100).toFixed(2),
  );

  return {
    schemeId: scheme.id,
    eligible: true,
    estimatedInterestTwd,
    promoDays,
    isPartialKnown,
    displayLabel,
    effectiveAnnualRatePct,
  };
}
