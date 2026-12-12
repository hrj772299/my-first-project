'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import CardRankingTable from '@/components/cards/CardRankingTable';
import DepositRankSection from '@/components/cards/DepositRankSection';
import LoungeTableSection from '@/components/cards/LoungeTableSection';
import SourcesSection from '@/components/cards/SourcesSection';
import SpendEstimatorBar, {
  type EstimatorCurrency,
} from '@/components/cards/SpendEstimatorBar';
import {
  DOMESTIC_GUIDE_ACCORDIONS,
  DOMESTIC_UNIVERSAL_SECTIONS,
  PERSONAL_FILTER_OPTIONS,
  PERSONAL_INTRO,
  PERSONAL_ITEMS_BY_FILTER,
} from '@/data/cards/domestic';
import {
  FLIGHT_CARDS,
  JAPAN_SPEND_CARDS,
  KOREA_JKOPAY_NOTE,
  KOREA_MOBILE_PAY_ITEMS,
  KOREA_SPEND_CARDS,
  LOUNGE_CARDS,
} from '@/data/cards/travel';
import { compareUnicardPlans, formatTwd } from '@/lib/cards/calculators';
import type {
  CardDomain,
  CardRankingItem,
  CardTabId,
  GuideAccordion,
  KoreaMobilePayItem,
  OverseasCardItem,
} from '@/lib/cards/types';
import styles from '@/app/cards/cards.module.css';

interface SubTabDef {
  id: CardTabId;
  domain: CardDomain;
  label: string;
  hash: string;
}

const DOMAIN_DEFS: Array<{ id: CardDomain; label: string; defaultTab: CardTabId }> =
  [
    { id: 'domestic', label: '國內', defaultTab: 'domestic' },
    { id: 'travel', label: '出國', defaultTab: 'flight' },
    { id: 'deposit', label: '存款', defaultTab: 'deposit' },
  ];

const SUB_TABS: SubTabDef[] = [
  { id: 'domestic', domain: 'domestic', label: '國內萬用', hash: '#domestic' },
  { id: 'personal', domain: 'domestic', label: '適合我', hash: '#dom-personal' },
  { id: 'flight', domain: 'travel', label: '機票推薦', hash: '#flight-rank' },
  { id: 'lounge', domain: 'travel', label: '免費貴賓室', hash: '#japan' },
  {
    id: 'japan',
    domain: 'travel',
    label: '日本當地消費',
    hash: '#japan-spending',
  },
  {
    id: 'korea',
    domain: 'travel',
    label: '韓國當地消費',
    hash: '#korea-spending',
  },
  { id: 'deposit', domain: 'deposit', label: '高利活儲', hash: '#deposit-rank' },
];

const HASH_TO_TAB: Record<string, CardTabId> = {
  '#domestic': 'domestic',
  '#dom-personal': 'personal',
  '#flight-rank': 'flight',
  '#japan': 'lounge',
  '#japan-spending': 'japan',
  '#korea-spending': 'korea',
  '#deposit-rank': 'deposit',
};

function mapOverseasToRankingItem(item: OverseasCardItem): CardRankingItem {
  return {
    id: item.id,
    name: item.name,
    redemption: item.redemption,
    period: item.period,
    tiers: [
      {
        tierLabel: item.subLabel,
        rateDisplay: item.netRateDisplay,
        rateSubText: item.netRateSubText,
        rateValue: item.netRateValue,
        capText: item.capText,
        summary: item.conditionSummary,
        details: item.details ?? [item.conditionSummary],
        links: item.links,
        calcRule: item.calcRule,
      },
    ],
  };
}

function mapKoreaMobileToRankingItem(
  item: KoreaMobilePayItem,
): CardRankingItem {
  return {
    id: item.id,
    name: item.name,
    redemption: item.redemption,
    period: item.period,
    tiers: [
      {
        rateDisplay: item.rateDisplay,
        rateSubText: item.rateSubText,
        rateValue: item.rateValue,
        capText: item.capText,
        summary: item.summary,
        details: item.details ?? [item.summary],
        links: item.links,
        calcRule: item.calcRule,
      },
    ],
  };
}

function GuidesBlock({ guides }: { guides: GuideAccordion[] }) {
  const [unicardSpendRaw, setUnicardSpendRaw] = useState<string>('20000');
  const [unicardWaived, setUnicardWaived] = useState<boolean>(false);
  const unicardComparison = compareUnicardPlans(
    Number(unicardSpendRaw) || 0,
    unicardWaived,
  );

  return (
    <div className={styles.accordionStack} aria-label="排名計算與加碼補充">
      {guides.map((guide) => (
        <details key={guide.id} className={styles.accordionCard}>
          <summary className={styles.accordionSummary}>{guide.title}</summary>
          <div className={styles.accordionBody}>
            {guide.paragraphs.map((text) =>
              text.includes('UP 選多拿的點數') || text.includes('S × (') ? (
                <div key={text} className={styles.formulaBox}>
                  {text}
                </div>
              ) : (
                <p key={text}>{text}</p>
              ),
            )}

            {guide.id === 'unicard-breakeven' ? (
              <div
                style={{
                  marginTop: '0.4rem',
                  padding: '0.85rem 1rem',
                  border: '1px solid var(--ledger-hairline)',
                  borderRadius: '8px',
                  backgroundColor: '#f8faf9',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '0.75rem 1.25rem',
                }}
              >
                <label className={styles.filterControl}>
                  <span className={styles.controlLabel}>指定通路月刷（NT$）</span>
                  <input
                    type="number"
                    min="0"
                    step="500"
                    value={unicardSpendRaw}
                    onChange={(event) => setUnicardSpendRaw(event.target.value)}
                    className={styles.depositNumberInput}
                    style={{ width: '124px', height: '34px' }}
                  />
                </label>

                <label className={styles.filterControl} style={{ cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={unicardWaived}
                    onChange={(event) => setUnicardWaived(event.target.checked)}
                  />
                  <span style={{ fontSize: '0.84rem' }}>已達免 149 點訂閱門檻</span>
                </label>

                <div
                  style={{
                    fontFamily: 'var(--font-mono), monospace',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    color: unicardComparison.recommendUp
                      ? 'var(--ledger-emerald)'
                      : 'var(--ledger-muted)',
                  }}
                >
                  UP 選實拿 {formatTwd(unicardComparison.upTotal)} vs 任意選{' '}
                  {formatTwd(unicardComparison.anyTotal)}（
                  {unicardComparison.netDiff > 0
                    ? `UP 選多 ${formatTwd(unicardComparison.netDiff)}`
                    : unicardComparison.netDiff < 0
                      ? `任意選多 ${formatTwd(Math.abs(unicardComparison.netDiff))}`
                      : '兩者打平'}
                  ）
                </div>
              </div>
            ) : null}

            {guide.promoItems && guide.promoItems.length > 0 ? (
              <div className={styles.promoGrid}>
                {guide.promoItems.map((promo) => (
                  <div
                    key={`${promo.cardName}-${promo.description.slice(0, 12)}`}
                    className={styles.promoCard}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        gap: '0.5rem',
                      }}
                    >
                      <span className={styles.promoCardTitle}>
                        {promo.cardName}
                      </span>
                      <span className={styles.promoCardDeadline}>
                        {promo.deadline}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.83rem', color: 'var(--ledger-ink)' }}>
                      {promo.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function CardsCompareApp() {
  const [activeTab, setActiveTab] = useState<CardTabId>('domestic');
  const [mobileFilter, setMobileFilter] = useState<string>('all');
  const [personalFilter, setPersonalFilter] = useState<string>('common');
  const [japanFilter, setJapanFilter] = useState<string>('all');
  const [koreaMobileFilter, setKoreaMobileFilter] = useState<string>('all');

  // Lightweight Spend Estimators
  const [domesticSpendRaw, setDomesticSpendRaw] = useState<string>('');
  const [personalSpendRaw, setPersonalSpendRaw] = useState<string>('');
  const [flightSpendRaw, setFlightSpendRaw] = useState<string>('');

  const [japanCurrency, setJapanCurrency] = useState<EstimatorCurrency>('JPY');
  const [japanRawAmount, setJapanRawAmount] = useState<string>('');
  const [japanFxRate, setJapanFxRate] = useState<string>('0.215');

  const [koreaCurrency, setKoreaCurrency] = useState<EstimatorCurrency>('KRW');
  const [koreaRawAmount, setKoreaRawAmount] = useState<string>('');
  const [koreaFxRate, setKoreaFxRate] = useState<string>('0.0235');

  useEffect(() => {
    function syncFromHash() {
      const tab = HASH_TO_TAB[window.location.hash];
      if (tab) {
        setActiveTab(tab);
      }
    }
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  function selectTab(nextTab: CardTabId) {
    setActiveTab(nextTab);
    const def = SUB_TABS.find((t) => t.id === nextTab);
    if (def && typeof window !== 'undefined') {
      window.history.replaceState(null, '', def.hash);
    }
  }

  function scrollToElement(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const activeTabDef = SUB_TABS.find((t) => t.id === activeTab) ?? SUB_TABS[0];
  const activeDomain = activeTabDef.domain;
  const visibleSubTabs = SUB_TABS.filter((t) => t.domain === activeDomain);

  const domesticSpendTwd = Math.max(0, Number(domesticSpendRaw) || 0);
  const personalSpendTwd = Math.max(0, Number(personalSpendRaw) || 0);
  const flightSpendTwd = Math.max(0, Number(flightSpendRaw) || 0);

  const japanSpendTwd = useMemo(() => {
    const amt = Math.max(0, Number(japanRawAmount) || 0);
    if (japanCurrency === 'TWD') {
      return amt;
    }
    const rate = Math.max(0, Number(japanFxRate) || 0);
    return Math.round(amt * rate);
  }, [japanCurrency, japanFxRate, japanRawAmount]);

  const koreaSpendTwd = useMemo(() => {
    const amt = Math.max(0, Number(koreaRawAmount) || 0);
    if (koreaCurrency === 'TWD') {
      return amt;
    }
    const rate = Math.max(0, Number(koreaFxRate) || 0);
    return Math.round(amt * rate);
  }, [koreaCurrency, koreaFxRate, koreaRawAmount]);

  const filteredMobileItems = useMemo(() => {
    const section = DOMESTIC_UNIVERSAL_SECTIONS[0];
    if (mobileFilter === 'all') {
      return section.items;
    }
    return section.items.filter((item) =>
      item.filterTags?.includes(mobileFilter),
    );
  }, [mobileFilter]);

  const personalItems = PERSONAL_ITEMS_BY_FILTER[personalFilter] ?? [];

  const filteredJapanItems = useMemo(() => {
    const base =
      japanFilter === 'all'
        ? JAPAN_SPEND_CARDS
        : JAPAN_SPEND_CARDS.filter((item) =>
            item.paymentTags.includes(japanFilter),
          );
    return base.map(mapOverseasToRankingItem);
  }, [japanFilter]);

  const mappedKoreaCardItems = useMemo(
    () => KOREA_SPEND_CARDS.map(mapOverseasToRankingItem),
    [],
  );

  const filteredKoreaMobileItems = useMemo(() => {
    const base =
      koreaMobileFilter === 'all'
        ? KOREA_MOBILE_PAY_ITEMS
        : KOREA_MOBILE_PAY_ITEMS.filter(
            (item) => item.providerTag === koreaMobileFilter,
          );
    return base.map(mapKoreaMobileToRankingItem);
  }, [koreaMobileFilter]);

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <div className={styles.brandCluster}>
            <span className={styles.brandTitle}>信用卡高活儲比較網</span>
            <nav className={styles.topQuickNav} aria-label="主領域快速切換">
              <button
                type="button"
                onClick={() => selectTab('domestic')}
                className={styles.topQuickBtn}
              >
                國內信用卡
              </button>
              <button
                type="button"
                onClick={() => selectTab('japan')}
                className={styles.topQuickBtn}
              >
                日韓出國
              </button>
              <button
                type="button"
                onClick={() => selectTab('deposit')}
                className={styles.topQuickBtn}
              >
                高利活儲
              </button>
            </nav>
          </div>

          <div className={styles.topMetaCluster}>
            <span className={styles.topVerifyBadge}>最後查核 2026-12-12</span>
            <button
              type="button"
              onClick={() => scrollToElement('sources')}
              className={styles.topSourceLink}
            >
              查核來源
            </button>
            <Link href="/demo" className={styles.backDemoLink}>
              回到示範比價頁
            </Link>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section
          className={styles.workbenchHeader}
          aria-label="比價情境與分頁導覽"
        >
          <div className={styles.heroRow}>
            <div>
              <h1 className={styles.heroTitle}>信用卡與高利活儲快查帳冊</h1>
              <p className={styles.heroSubtitle}>
                依官方條款對齊回饋率、封頂額度、免年費／自扣條件與活儲起息天數，3
                秒挑出當下最划算的方案。
              </p>
            </div>

            <div
              className={styles.domainSwitch}
              role="group"
              aria-label="三大比較情境"
            >
              {DOMAIN_DEFS.map((dom) => {
                const isActive = activeDomain === dom.id;
                return (
                  <button
                    key={dom.id}
                    id={`domain-btn-${dom.id}`}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectTab(dom.defaultTab)}
                    className={`${styles.domainBtn} ${
                      isActive ? styles.domainBtnActive : ''
                    }`}
                  >
                    {dom.label}
                  </button>
                );
              })}
            </div>
          </div>

          <nav className={styles.subTabRail} aria-label="細項榜單切換">
            {visibleSubTabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-btn-${tab.id}`}
                  type="button"
                  aria-current={isSelected ? 'page' : undefined}
                  onClick={() => selectTab(tab.id)}
                  className={`${styles.subTabBtn} ${
                    isSelected ? styles.subTabBtnActive : ''
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </section>

        {/* Tab 1: 國內萬用 */}
        {activeTab === 'domestic' ? (
          <div id="domestic" className={styles.sheetStack}>
            <nav className={styles.jumpRail} aria-label="國內萬用榜單跳轉">
              <span className={styles.jumpLabel}>本頁榜單</span>
              <a href="#sec-mobile-pay" className={styles.jumpLink}>
                指定通路／行動支付
              </a>
              <a href="#sec-pxmart-super" className={styles.jumpLink}>
                大全聯
              </a>
              <a href="#sec-online-shopping" className={styles.jumpLink}>
                國內網購
              </a>
              <a href="#sec-general-spend" className={styles.jumpLink}>
                一般消費
              </a>
            </nav>

            {DOMESTIC_UNIVERSAL_SECTIONS.map((section, idx) => {
              const items = idx === 0 ? filteredMobileItems : section.items;
              return (
                <section
                  key={section.id}
                  id={`sec-${section.id}`}
                  className={styles.sheet}
                  aria-label={section.title}
                >
                  <div className={styles.sheetHead}>
                    <div>
                      <h2 className={styles.sheetTitle}>{section.title}</h2>
                      <p className={styles.sheetSubtitle}>
                        {idx === 0
                          ? `目前收錄 ${items.length} 張已查核且有效的卡 · 最後查核 2026-12-12`
                          : section.subtitle}
                      </p>
                    </div>
                    <span className={styles.sheetCount}>
                      共 {items.length} 張卡
                    </span>
                  </div>

                  {idx === 0 ? (
                    <SpendEstimatorBar
                      idPrefix="domestic-mobile"
                      filterLabel={section.filterLabel}
                      filterOptions={section.filterOptions}
                      filterValue={mobileFilter}
                      onFilterChange={setMobileFilter}
                      activeCurrency="TWD"
                      rawAmount={domesticSpendRaw}
                      onRawAmountChange={setDomesticSpendRaw}
                      fxRate="1"
                      convertedSpendTwd={domesticSpendTwd}
                    />
                  ) : null}

                  <CardRankingTable
                    items={items}
                    spendTwd={domesticSpendTwd}
                  />
                </section>
              );
            })}

            <GuidesBlock guides={DOMESTIC_GUIDE_ACCORDIONS} />
          </div>
        ) : null}

        {/* Tab 2: 適合我 */}
        {activeTab === 'personal' ? (
          <div id="dom-personal" className={styles.sheetStack}>
            <section className={styles.sheet} aria-label="適合我的高回饋信用卡">
              <div className={styles.sheetHead}>
                <div>
                  <h2 className={styles.sheetTitle}>
                    高回饋信用卡排行榜（適合我）
                  </h2>
                  <p className={styles.sheetSubtitle}>{PERSONAL_INTRO}</p>
                </div>
                <span className={styles.sheetCount}>
                  {personalItems.length} 張卡
                </span>
              </div>

              <SpendEstimatorBar
                idPrefix="personal"
                filterLabel="支付方式"
                filterOptions={PERSONAL_FILTER_OPTIONS}
                filterValue={personalFilter}
                onFilterChange={setPersonalFilter}
                activeCurrency="TWD"
                rawAmount={personalSpendRaw}
                onRawAmountChange={setPersonalSpendRaw}
                fxRate="1"
                convertedSpendTwd={personalSpendTwd}
              />

              <CardRankingTable
                items={personalItems}
                spendTwd={personalSpendTwd}
                emptyMessage="目前沒有已查核且仍有效、回饋高於 3.5% 的免登錄方案。"
              />
            </section>

            <GuidesBlock guides={DOMESTIC_GUIDE_ACCORDIONS} />
          </div>
        ) : null}

        {/* Tab 3: 機票推薦 */}
        {activeTab === 'flight' ? (
          <section
            id="flight-rank"
            className={styles.sheet}
            aria-label="買機票信用卡推薦排行榜"
          >
            <div className={styles.sheetHead}>
              <div>
                <h2 className={styles.sheetTitle}>買機票信用卡推薦排行榜</h2>
                <p className={styles.sheetSubtitle}>
                  最後查核 2026-12-12 ・ 依達標回饋率排序 ·
                  比較航空公司官網／臨櫃與指定旅行社機票交易（海外交易手續費依實際結算幣別與發卡行條款另計）。
                </p>
              </div>
              <span className={styles.sheetCount}>
                共 {FLIGHT_CARDS.length} 張卡
              </span>
            </div>

            <SpendEstimatorBar
              idPrefix="flight"
              activeCurrency="TWD"
              rawAmount={flightSpendRaw}
              onRawAmountChange={setFlightSpendRaw}
              fxRate="1"
              convertedSpendTwd={flightSpendTwd}
            />

            <CardRankingTable items={FLIGHT_CARDS} spendTwd={flightSpendTwd} />
          </section>
        ) : null}

        {/* Tab 4: 免費貴賓室 */}
        {activeTab === 'lounge' ? (
          <div id="japan">
            <LoungeTableSection items={LOUNGE_CARDS} />
          </div>
        ) : null}

        {/* Tab 5: 日本當地消費 */}
        {activeTab === 'japan' ? (
          <section
            id="japan-spending"
            className={styles.sheet}
            aria-label="日本當地消費信用卡排行榜"
          >
            <div className={styles.sheetHead}>
              <div>
                <h2 className={styles.sheetTitle}>日本當地消費信用卡排行榜</h2>
                <p className={styles.sheetSubtitle}>
                  最後查核 2026-12-12 ・ 依淨回饋率排序 ·
                  淨回饋已扣除海外交易手續費，年費、方案費及匯率差額另計。
                </p>
              </div>
              <span className={styles.sheetCount}>
                共 {filteredJapanItems.length} 個方案
              </span>
            </div>

            <SpendEstimatorBar
              idPrefix="japan"
              filterLabel="付款方式"
              filterOptions={[
                { value: 'all', label: '混合比較' },
                { value: 'jpy-card', label: '日圓刷卡／感應' },
                { value: 'paypay', label: 'PayPay' },
              ]}
              filterValue={japanFilter}
              onFilterChange={setJapanFilter}
              nativeForeignCurrency="JPY"
              activeCurrency={japanCurrency}
              onCurrencyChange={setJapanCurrency}
              rawAmount={japanRawAmount}
              onRawAmountChange={setJapanRawAmount}
              fxRate={japanFxRate}
              onFxRateChange={setJapanFxRate}
              convertedSpendTwd={japanSpendTwd}
            />

            <CardRankingTable
              items={filteredJapanItems}
              spendTwd={japanSpendTwd}
            />
          </section>
        ) : null}

        {/* Tab 6: 韓國當地消費 */}
        {activeTab === 'korea' ? (
          <div id="korea-spending" className={styles.sheetStack}>
            <section
              className={styles.sheet}
              aria-label="韓國當地消費信用卡排行榜"
            >
              <div className={styles.sheetHead}>
                <div>
                  <h2 className={styles.sheetTitle}>
                    韓國當地消費信用卡排行榜（韓元刷卡）
                  </h2>
                  <p className={styles.sheetSubtitle}>
                    最後查核 2026-12-12 ・ 韓元刷卡依淨回饋率排序 ·
                    刷卡淨回饋扣除海外交易手續費，年費、方案費及匯差另計。Apple
                    Pay 依各卡條款及店家設備。
                  </p>
                </div>
                <span className={styles.sheetCount}>
                  共 {mappedKoreaCardItems.length} 個方案
                </span>
              </div>

              <SpendEstimatorBar
                idPrefix="korea"
                nativeForeignCurrency="KRW"
                activeCurrency={koreaCurrency}
                onCurrencyChange={setKoreaCurrency}
                rawAmount={koreaRawAmount}
                onRawAmountChange={setKoreaRawAmount}
                fxRate={koreaFxRate}
                onFxRateChange={setKoreaFxRate}
                convertedSpendTwd={koreaSpendTwd}
              />

              <CardRankingTable
                items={mappedKoreaCardItems}
                spendTwd={koreaSpendTwd}
              />
            </section>

            <section
              className={styles.sheet}
              aria-label="韓國行動支付跨境掃碼"
            >
              <div className={styles.sheetHead}>
                <div>
                  <h2 className={styles.sheetTitle}>韓國行動支付跨境掃碼</h2>
                  <p className={styles.sheetSubtitle}>
                    依達標回饋率排序。發卡行手續費、活動名額及適用門市依各方案條款。
                  </p>
                </div>
                <span className={styles.sheetCount}>
                  共 {filteredKoreaMobileItems.length} 個方案
                </span>
              </div>

              <SpendEstimatorBar
                idPrefix="korea-qr"
                filterLabel="付款方式"
                filterOptions={[
                  { value: 'all', label: '所有行動支付' },
                  { value: 'line', label: 'LINE Pay' },
                  { value: 'pxpay', label: '全支付' },
                  { value: 'easywallet', label: '悠遊付' },
                ]}
                filterValue={koreaMobileFilter}
                onFilterChange={setKoreaMobileFilter}
                showEstimator={false}
                activeCurrency="TWD"
                rawAmount=""
                onRawAmountChange={() => {}}
                fxRate="1"
                convertedSpendTwd={0}
              />

              <CardRankingTable
                items={filteredKoreaMobileItems}
                spendTwd={koreaSpendTwd}
              />

              <p className={styles.noteBanner}>{KOREA_JKOPAY_NOTE}</p>
            </section>
          </div>
        ) : null}

        {/* Tab 7: 高利活儲 */}
        {activeTab === 'deposit' ? (
          <div id="deposit-rank">
            <DepositRankSection />
          </div>
        ) : null}

        <SourcesSection onJumpToDeposit={() => selectTab('deposit')} />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>信用卡高活儲比較網 · 最後查核 2026-12-12</span>
          <span>
            試算結果依各銀行及卡組織公告條款估算，實際核卡資格、活動登錄名額與入帳點數請以銀行最新公告為準。
          </span>
        </div>
      </footer>
    </div>
  );
}
