'use client';

import { useMemo, useState } from 'react';
import {
  DEPOSIT_AUDIT_ROWS,
  DEPOSIT_CALC_METHOD_NOTE,
  DEPOSIT_SCHEMES,
} from '@/data/cards/deposits';
import { estimateDepositInterest, formatTwd } from '@/lib/cards/calculators';
import styles from '@/app/cards/cards.module.css';

type AudienceFilter = 'all' | 'existing' | 'new';
type TaskFilter = 'all' | 'no-task' | 'task';

const DEPOSIT_START_DATE = '2026-12-12';
const AMOUNT_PRESETS = [50000, 100000, 300000, 500000];
const DAY_PRESETS = [30, 90, 180];

export default function DepositRankSection() {
  const [principalRaw, setPrincipalRaw] = useState<string>('');
  const [daysRaw, setDaysRaw] = useState<string>('30');
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>('all');
  const [taskFilter, setTaskFilter] = useState<TaskFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const principal = Math.max(0, Number(principalRaw) || 0);
  const days = Math.max(1, Math.min(3650, Math.floor(Number(daysRaw) || 30)));

  const rankedItems = useMemo(() => {
    const filtered = DEPOSIT_SCHEMES.filter((scheme) => {
      if (audienceFilter === 'new' && scheme.audience !== 'new') {
        return false;
      }
      if (audienceFilter === 'existing' && scheme.audience !== 'existing') {
        return false;
      }
      if (taskFilter === 'no-task' && scheme.requiresTask) {
        return false;
      }
      if (taskFilter === 'task' && !scheme.requiresTask) {
        return false;
      }
      return true;
    });

    const withEstimate = filtered.map((scheme, originalIdx) => ({
      scheme,
      originalIdx,
      estimate: estimateDepositInterest(
        scheme,
        principal,
        days,
        DEPOSIT_START_DATE,
      ),
    }));

    if (principal <= 0) {
      return withEstimate;
    }

    return withEstimate.sort((a, b) => {
      if (a.estimate.eligible !== b.estimate.eligible) {
        return a.estimate.eligible ? -1 : 1;
      }
      if (b.estimate.estimatedInterestTwd !== a.estimate.estimatedInterestTwd) {
        return b.estimate.estimatedInterestTwd - a.estimate.estimatedInterestTwd;
      }
      return a.originalIdx - b.originalIdx;
    });
  }, [audienceFilter, days, principal, taskFilter]);

  function toggleExpand(id: string) {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className={styles.sheetStack}>
      <section className={styles.sheet} aria-label="台幣高利率活儲排行榜">
        <div className={styles.sheetHead}>
          <div>
            <h2 className={styles.sheetTitle}>台幣高利率活儲排行榜</h2>
            <p className={styles.sheetSubtitle}>{DEPOSIT_CALC_METHOD_NOTE}</p>
          </div>
          <span className={styles.sheetCount}>
            {rankedItems.length} 個可申請方案
          </span>
        </div>

        <div className={styles.depositControlsGrid}>
          <div className={styles.depositField}>
            <label htmlFor="deposit-principal" className={styles.controlLabel}>
              預計存款（NT$）
            </label>
            <input
              id="deposit-principal"
              type="number"
              min="0"
              step="1000"
              inputMode="numeric"
              value={principalRaw}
              onChange={(event) => setPrincipalRaw(event.target.value)}
              placeholder="例如 100000"
              className={styles.depositNumberInput}
            />
            <div className={styles.presetGroup}>
              {AMOUNT_PRESETS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setPrincipalRaw(String(amt))}
                  className={`${styles.presetChip} ${
                    principal === amt ? styles.presetChipActive : ''
                  }`}
                >
                  {amt / 10000}萬
                </button>
              ))}
            </div>
          </div>

          <div className={styles.depositField}>
            <label htmlFor="deposit-days" className={styles.controlLabel}>
              存放天數
            </label>
            <input
              id="deposit-days"
              type="number"
              min="1"
              max="3650"
              inputMode="numeric"
              value={daysRaw}
              onChange={(event) => setDaysRaw(event.target.value)}
              className={styles.depositNumberInput}
            />
            <div className={styles.presetGroup}>
              {DAY_PRESETS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDaysRaw(String(d))}
                  className={`${styles.presetChip} ${
                    days === d ? styles.presetChipActive : ''
                  }`}
                >
                  {d} 天
                </button>
              ))}
            </div>
          </div>

          <div className={styles.depositField}>
            <label htmlFor="deposit-audience" className={styles.controlLabel}>
              資格
            </label>
            <select
              id="deposit-audience"
              value={audienceFilter}
              onChange={(event) =>
                setAudienceFilter(event.target.value as AudienceFilter)
              }
              className={styles.selectInput}
            >
              <option value="all">所有方案</option>
              <option value="existing">限看既有戶也能用</option>
              <option value="new">限看新戶專屬</option>
            </select>
          </div>

          <div className={styles.depositField}>
            <label htmlFor="deposit-task" className={styles.controlLabel}>
              達標條件
            </label>
            <select
              id="deposit-task"
              value={taskFilter}
              onChange={(event) =>
                setTaskFilter(event.target.value as TaskFilter)
              }
              className={styles.selectInput}
            >
              <option value="all">全部</option>
              <option value="no-task">免額外任務</option>
              <option value="task">需完成任務</option>
            </select>
          </div>
        </div>

        <div className={styles.depositSummaryStrip} aria-live="polite">
          <span className={styles.depositSummaryText}>
            {principal > 0
              ? `${formatTwd(principal)} ・ ${DEPOSIT_START_DATE} 起存 ${days} 天 ・ 依預估利息排序 ・ ${rankedItems.length} 個可申請方案`
              : `依 ${DEPOSIT_START_DATE} 起存 ${days} 天試算（輸入預計存款即時依實拿利息排序）`}
          </span>
          {principal > 0 ? (
            <button
              type="button"
              onClick={() => setPrincipalRaw('')}
              className={styles.presetChip}
            >
              重設存款金額
            </button>
          ) : null}
        </div>

        {/* Desktop Deposit Table */}
        <div className={styles.desktopTableWrap}>
          <table className={styles.ledgerTable}>
            <thead>
              <tr>
                <th scope="col">帳戶</th>
                <th scope="col">年利率／存款級距</th>
                <th scope="col">達標條件</th>
                <th scope="col">申辦截止／優惠期間</th>
                <th scope="col">預估利息</th>
              </tr>
            </thead>
            <tbody>
              {rankedItems.map(({ scheme, estimate }, idx) => {
                const isTopRank = idx === 0 && principal > 0 && estimate.eligible;
                return (
                  <tr
                    key={scheme.id}
                    className={`${styles.ledgerRow} ${
                      isTopRank ? styles.ledgerRowTopRank : ''
                    }`}
                  >
                    <td className={styles.cardIdentity}>
                      <div className={styles.rankAndName}>
                        {isTopRank ? (
                          <span className={styles.rankTagFirst}>No.1</span>
                        ) : (
                          <span className={styles.rankOrdinal}>
                            #{String(idx + 1).padStart(2, '0')}
                          </span>
                        )}
                        <a
                          href={scheme.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.cardNameLink}
                        >
                          {scheme.fullName}
                        </a>
                      </div>
                      <div className={styles.badgeRow}>
                        <span
                          className={`${styles.tagPill} ${
                            scheme.audience === 'new' ? styles.tagPillNew : ''
                          }`}
                        >
                          {scheme.audience === 'new' ? '新戶專屬' : '既有戶適用'}
                        </span>
                        <span
                          className={`${styles.tagPill} ${
                            !scheme.requiresTask ? styles.tagPillNoTask : ''
                          }`}
                        >
                          {scheme.requiresTask ? '需完成任務' : '免額外任務'}
                        </span>
                      </div>
                    </td>

                    <td className={styles.capCell} style={{ minWidth: '210px' }}>
                      {scheme.rateSummary}
                    </td>

                    <td className={styles.summaryCell}>{scheme.taskSummary}</td>

                    <td
                      className={styles.periodCell}
                      style={{ whiteSpace: 'normal', minWidth: '155px' }}
                    >
                      {scheme.windowSummary}
                    </td>

                    <td style={{ minWidth: '185px' }}>
                      {principal <= 0 ? (
                        <span className={styles.depositInterestMuted}>
                          輸入金額試算
                        </span>
                      ) : !estimate.eligible ? (
                        <span className={styles.depositInterestMuted}>
                          {estimate.displayLabel}
                        </span>
                      ) : (
                        <div>
                          <div className={styles.depositInterestStrong}>
                            {estimate.isPartialKnown ? '已知利息約 ' : '約 '}
                            {formatTwd(estimate.estimatedInterestTwd)}
                          </div>
                          <div className={styles.depositPromoNote}>
                            {days} 天（優惠適用 {estimate.promoDays} 天 · 折合年化{' '}
                            {estimate.effectiveAnnualRatePct}%）
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile Deposit Cards */}
        <div className={styles.mobileList}>
          {rankedItems.map(({ scheme, estimate }, idx) => {
            const isTopRank = idx === 0 && principal > 0 && estimate.eligible;
            const isExpanded = Boolean(expandedIds[scheme.id]);
            return (
              <article
                key={scheme.id}
                className={`${styles.mobileCard} ${
                  isTopRank ? styles.mobileCardTopRank : ''
                }`}
              >
                <div className={styles.mobileCardHead}>
                  <div>
                    <div className={styles.rankAndName}>
                      {isTopRank ? (
                        <span className={styles.rankTagFirst}>No.1</span>
                      ) : (
                        <span className={styles.rankOrdinal}>
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                      )}
                      <a
                        href={scheme.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.cardNameLink}
                      >
                        {scheme.fullName}
                      </a>
                    </div>
                    <div className={styles.badgeRow}>
                      <span
                        className={`${styles.tagPill} ${
                          scheme.audience === 'new' ? styles.tagPillNew : ''
                        }`}
                      >
                        {scheme.audience === 'new' ? '新戶專屬' : '既有戶適用'}
                      </span>
                      <span
                        className={`${styles.tagPill} ${
                          !scheme.requiresTask ? styles.tagPillNoTask : ''
                        }`}
                      >
                        {scheme.requiresTask ? '需完成任務' : '免額外任務'}
                      </span>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    {principal <= 0 ? (
                      <span className={styles.depositInterestMuted}>
                        輸入金額試算
                      </span>
                    ) : !estimate.eligible ? (
                      <span className={styles.depositInterestMuted}>
                        {estimate.displayLabel}
                      </span>
                    ) : (
                      <>
                        <div className={styles.depositInterestStrong}>
                          {estimate.isPartialKnown ? '已知 ' : ''}
                          {formatTwd(estimate.estimatedInterestTwd)}
                        </div>
                        <div className={styles.depositPromoNote}>
                          優惠 {estimate.promoDays}/{days} 天
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className={styles.mobileMetaGrid}>
                  <div>
                    <span className={styles.mobileMetaLabel}>利率級距</span>
                    <span className={styles.mobileMetaValue}>
                      {scheme.rateSummary}
                    </span>
                  </div>
                  <div>
                    <span className={styles.mobileMetaLabel}>優惠期間</span>
                    <span className={styles.mobileMetaValue}>
                      {scheme.windowSummary}
                    </span>
                  </div>
                </div>

                <div className={styles.mobileCardActions}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(scheme.id)}
                    className={`${styles.detailToggleBtn} ${
                      isExpanded ? styles.detailToggleBtnActive : ''
                    }`}
                  >
                    {isExpanded ? '收合條件' : '查看達標條件'}
                  </button>
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.sourceAnchor}
                  >
                    官方條款
                  </a>
                </div>

                {isExpanded ? (
                  <p style={{ fontSize: '0.84rem', lineHeight: 1.6 }}>
                    {scheme.taskSummary}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>

      {/* 33-Scheme Reference Audit Table */}
      <details className={styles.accordionCard}>
        <summary className={styles.accordionSummary}>
          參考文章全表核對進度（{DEPOSIT_AUDIT_ROWS.length} 個方案）
        </summary>
        <div className={styles.accordionBody}>
          <p>
            對照第三方整理文章與各銀行官方活儲公告的逐筆查核結果；僅將官網條款與級距皆已確認者納入試算。
          </p>
          <div className={styles.auditTableWrap}>
            <table className={styles.auditTable}>
              <thead>
                <tr>
                  <th scope="col">帳戶／條件</th>
                  <th scope="col">文章年利率</th>
                  <th scope="col">優惠額度</th>
                  <th scope="col">起息</th>
                  <th scope="col">計息單位</th>
                  <th scope="col">給息</th>
                  <th scope="col">文章所列期限</th>
                  <th scope="col">核對進度</th>
                </tr>
              </thead>
              <tbody>
                {DEPOSIT_AUDIT_ROWS.map((row) => (
                  <tr key={row.accountCondition}>
                    <td>{row.accountCondition}</td>
                    <td>{row.articleRate}</td>
                    <td>{row.promoLimit}</td>
                    <td>{row.minInterest}</td>
                    <td>{row.interestUnit}</td>
                    <td>{row.payoutFreq}</td>
                    <td>{row.articleDeadline}</td>
                    <td>{row.auditStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>
    </div>
  );
}
