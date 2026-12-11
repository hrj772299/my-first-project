export type CardDomain = 'domestic' | 'travel' | 'deposit';

export type CardTabId =
  | 'domestic'
  | 'personal'
  | 'flight'
  | 'lounge'
  | 'japan'
  | 'korea'
  | 'deposit';

export interface ExternalLink {
  text: string;
  href: string;
}

export interface SpendCalcTranche {
  bonusRate: number;
  capSpendTwd: number | null;
  label?: string;
}

export interface SpendCalcRule {
  baseRate: number;
  tiers?: SpendCalcTranche[];
  monthlyFeeTwd?: number;
  note?: string;
}

export interface SpendEstimateResult {
  rewardTwd: number;
  effectiveRatePct: number;
  capped: boolean;
}

export interface CardRateTier {
  tierLabel?: string;
  rateDisplay: string;
  rateSubText?: string;
  rateValue: number;
  capText: string;
  summary: string;
  details: string[];
  links: ExternalLink[];
  calcRule?: SpendCalcRule;
}

export interface CardRankingItem {
  id: string;
  name: string;
  redemption: string;
  period: string;
  filterTags?: string[];
  personalReason?: string;
  tiers: CardRateTier[];
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface DomesticTableSection {
  id: string;
  title: string;
  subtitle?: string;
  note?: string;
  filterLabel?: string;
  filterOptions?: FilterOption[];
  items: CardRankingItem[];
}

export interface LoungeCardItem {
  id: string;
  name: string;
  url?: string;
  annualFee: string;
  taiwanOutbound: string;
  taiwanOutboundEligible: boolean;
  japanReturn: string;
  freeCondition: string;
  validity: string;
}

export interface OverseasCardItem {
  id: string;
  name: string;
  subLabel?: string;
  paymentTags: string[];
  netRateDisplay: string;
  netRateSubText: string;
  netRateValue: number;
  capText: string;
  redemption: string;
  conditionSummary: string;
  details?: string[];
  links: ExternalLink[];
  period: string;
  calcRule?: SpendCalcRule;
}

export interface KoreaMobilePayItem {
  id: string;
  name: string;
  providerTag: string;
  rateDisplay: string;
  rateSubText: string;
  rateValue: number;
  capText: string;
  redemption: string;
  summary: string;
  details?: string[];
  links: ExternalLink[];
  period: string;
  calcRule?: SpendCalcRule;
}

export interface DepositRateTier {
  upToTwd: number | null;
  annualRate: number;
  confirmed: boolean;
}

export type DepositActivationRule =
  | 'immediate'
  | 'next-business-day'
  | 'second-business-day'
  | 'next-month-1st'
  | 'next-month-21st'
  | 'cycle-21st';

export interface DepositScheme {
  id: string;
  bank: string;
  planName: string;
  fullName: string;
  officialUrl: string;
  audience: 'new' | 'existing' | 'all';
  requiresTask: boolean;
  minBalanceTwd: number;
  rateSummary: string;
  taskSummary: string;
  windowSummary: string;
  notes: string[];
  activationRule: DepositActivationRule;
  promoStartIso?: string;
  promoEndDateIso?: string;
  promoDurationMonths?: number;
  promoMaxDays?: number;
  promoTiers: DepositRateTier[];
  regularTiers?: DepositRateTier[];
  prePromoTiers?: DepositRateTier[];
  prePromoEndIso?: string;
}

export interface DepositEstimateResult {
  schemeId: string;
  eligible: boolean;
  estimatedInterestTwd: number;
  promoDays: number;
  isPartialKnown: boolean;
  displayLabel: string;
  effectiveAnnualRatePct: number;
}

export interface DepositAuditRow {
  accountCondition: string;
  articleRate: string;
  promoLimit: string;
  minInterest: string;
  interestUnit: string;
  payoutFreq: string;
  articleDeadline: string;
  auditStatus: string;
}

export interface GuidePromoItem {
  cardName: string;
  description: string;
  deadline: string;
}

export interface GuideAccordion {
  id: string;
  title: string;
  paragraphs: string[];
  promoItems?: GuidePromoItem[];
}

export interface SourceLinkItem {
  text: string;
  links: ExternalLink[];
}

export interface SourceGroup {
  id: string;
  title: string;
  defaultOpen?: boolean;
  paragraphs?: string[];
  extraLinks?: ExternalLink[];
  items: SourceLinkItem[];
}
