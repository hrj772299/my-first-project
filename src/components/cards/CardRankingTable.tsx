'use client';

import { Fragment, useState } from 'react';
import {
  estimateCardCashback,
  formatPercent,
  formatTwd,
} from '@/lib/cards/calculators';
import type { CardRankingItem } from '@/lib/cards/types';
import styles from '@/app/cards/cards.module.css';

interface CardRankingTableProps {
  items: CardRankingItem[];
  spendTwd: number;
  emptyMessage?: string;
}

export default function CardRankingTable({
  items,
  spendTwd,
  emptyMessage = '目前沒有符合條件的信用卡方案。',
}: CardRankingTableProps) {
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>({});

  function toggleRow(key: string) {
    setExpandedKeys((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  if (items.length === 0) {
    return <p className={styles.emptyNotice}>{emptyMessage}</p>;
  }

  return (
    <>
      {/* Desktop Structured Ledger Table */}
      <div className={styles.desktopTableWrap}>
        <table className={styles.ledgerTable}>
          <thead>
            <tr>
              <th scope="col">信用卡與方案</th>
              <th scope="col">回饋率</th>
              <th scope="col">刷多少封頂</th>
              <th scope="col">主要條件與兌換方式</th>
              <th scope="col">活動期間</th>
              <th scope="col">條款明細</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, cardIdx) => {
              const isTopRank = cardIdx === 0;
              const rankText = String(cardIdx + 1).padStart(2, '0');

              return item.tiers.map((tier, tierIdx) => {
                const rowKey = `${item.id}-${tierIdx}`;
                const isFirstTier = tierIdx === 0;
                const isLastTier = tierIdx === item.tiers.length - 1;
                const isExpanded = Boolean(expandedKeys[rowKey]);
                const estimate =
                  spendTwd > 0 && tier.calcRule
                    ? estimateCardCashback(tier.calcRule, spendTwd)
                    : null;

                return (
                  <Fragment key={rowKey}>
                    <tr
                      className={`${styles.ledgerRow} ${
                        isTopRank ? styles.ledgerRowTopRank : ''
                      } ${!isFirstTier ? styles.ledgerRowSubTier : ''} ${
                        isLastTier ? styles.ledgerRowLastTier : ''
                      }`}
                    >
                      <td className={styles.cardIdentity}>
                        {isFirstTier ? (
                          <>
                            <div className={styles.rankAndName}>
                              {isTopRank ? (
                                <span className={styles.rankTagFirst}>No.1</span>
                              ) : (
                                <span className={styles.rankOrdinal}>
                                  #{rankText}
                                </span>
                              )}
                              <span className={styles.cardName}>
                                {item.name}
                              </span>
                            </div>
                            {tier.tierLabel ? (
                              <div className={styles.tierSubName}>
                                <span className={styles.tierSubBadge}>
                                  {tier.tierLabel}
                                </span>
                              </div>
                            ) : null}
                            <p className={styles.redemptionLine}>
                              兌換：{item.redemption}
                            </p>
                          </>
                        ) : (
                          <div className={styles.tierSubName}>
                            <span>↳</span>
                            <span className={styles.tierSubBadge}>
                              {tier.tierLabel ?? `方案 ${tierIdx + 1}`}
                            </span>
                          </div>
                        )}
                      </td>

                      <td className={styles.rateCell}>
                        <div
                          className={`${styles.rateFigure} ${
                            isTopRank && isFirstTier ? styles.rateFigureTop : ''
                          }`}
                        >
                          {tier.rateDisplay}
                        </div>
                        {tier.rateSubText ? (
                          <div className={styles.rateSubNote}>
                            {tier.rateSubText}
                          </div>
                        ) : null}
                        {estimate ? (
                          <div
                            className={`${styles.liveEstimateBox} ${
                              estimate.rewardTwd < 0
                                ? styles.liveEstimateNegative
                                : ''
                            }`}
                          >
                            <span className={styles.liveEstimateAmount}>
                              實拿 {formatTwd(estimate.rewardTwd)}
                            </span>
                            <span className={styles.liveEstimateMeta}>
                              實際 {formatPercent(estimate.effectiveRatePct)}
                              {estimate.capped ? ' · 已達封頂' : ''}
                            </span>
                          </div>
                        ) : null}
                      </td>

                      <td className={styles.capCell}>{tier.capText}</td>

                      <td className={styles.summaryCell}>
                        <p>{tier.summary}</p>
                        {isFirstTier && item.personalReason ? (
                          <p className={styles.personalReasonBox}>
                            適合你的原因：{item.personalReason}
                          </p>
                        ) : null}
                      </td>

                      <td className={styles.periodCell}>{item.period}</td>

                      <td className={styles.actionCell}>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => toggleRow(rowKey)}
                          className={`${styles.detailToggleBtn} ${
                            isExpanded ? styles.detailToggleBtnActive : ''
                          }`}
                        >
                          {isExpanded ? '收合條件' : '完整條件'}
                        </button>
                      </td>
                    </tr>

                    {isExpanded ? (
                      <tr className={styles.expandedRow}>
                        <td colSpan={6}>
                          <div className={styles.expandedPanel}>
                            <div>
                              <ul className={styles.expandedList}>
                                {tier.details.map((line) => (
                                  <li key={line}>{line}</li>
                                ))}
                              </ul>
                              {tier.calcRule?.note ? (
                                <p className={styles.expandedMetaNote}>
                                  試算說明：{tier.calcRule.note}
                                </p>
                              ) : null}
                            </div>

                            <div className={styles.expandedActions}>
                              {tier.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={styles.bankLink}
                                >
                                  查看{link.text}
                                </a>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                );
              });
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Compact Cards (Zero Horizontal Scroll) */}
      <div className={styles.mobileList}>
        {items.map((item, cardIdx) => {
          const isTopRank = cardIdx === 0;
          const rankText = String(cardIdx + 1).padStart(2, '0');

          return (
            <article
              key={item.id}
              className={`${styles.mobileCard} ${
                isTopRank ? styles.mobileCardTopRank : ''
              }`}
            >
              <div className={styles.rankAndName}>
                {isTopRank ? (
                  <span className={styles.rankTagFirst}>No.1</span>
                ) : (
                  <span className={styles.rankOrdinal}>#{rankText}</span>
                )}
                <h3 className={styles.cardName}>{item.name}</h3>
              </div>

              {item.tiers.map((tier, tierIdx) => {
                const rowKey = `${item.id}-m-${tierIdx}`;
                const isExpanded = Boolean(expandedKeys[rowKey]);
                const estimate =
                  spendTwd > 0 && tier.calcRule
                    ? estimateCardCashback(tier.calcRule, spendTwd)
                    : null;

                return (
                  <div key={rowKey} className={styles.mobileTierBlock}>
                    <div className={styles.mobileCardHead}>
                      <div>
                        {tier.tierLabel ? (
                          <span className={styles.tierSubBadge}>
                            {tier.tierLabel}
                          </span>
                        ) : null}
                        {tierIdx === 0 ? (
                          <p className={styles.redemptionLine}>
                            {item.redemption}
                          </p>
                        ) : null}
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div
                          className={`${styles.rateFigure} ${
                            isTopRank && tierIdx === 0
                              ? styles.rateFigureTop
                              : ''
                          }`}
                        >
                          {tier.rateDisplay}
                        </div>
                        {tier.rateSubText ? (
                          <div className={styles.rateSubNote}>
                            {tier.rateSubText}
                          </div>
                        ) : null}
                        {estimate ? (
                          <div
                            className={`${styles.liveEstimateBox} ${
                              estimate.rewardTwd < 0
                                ? styles.liveEstimateNegative
                                : ''
                            }`}
                          >
                            <span className={styles.liveEstimateAmount}>
                              實拿 {formatTwd(estimate.rewardTwd)}
                            </span>
                            <span className={styles.liveEstimateMeta}>
                              實際 {formatPercent(estimate.effectiveRatePct)}
                              {estimate.capped ? ' · 已封頂' : ''}
                            </span>
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className={styles.mobileMetaGrid}>
                      <div>
                        <span className={styles.mobileMetaLabel}>
                          刷多少封頂
                        </span>
                        <span className={styles.mobileMetaValue}>
                          {tier.capText}
                        </span>
                      </div>
                      <div>
                        <span className={styles.mobileMetaLabel}>
                          活動期間
                        </span>
                        <span className={styles.mobileMetaValue}>
                          {item.period}
                        </span>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.84rem', lineHeight: 1.55 }}>
                      {tier.summary}
                    </p>

                    {tierIdx === 0 && item.personalReason ? (
                      <p className={styles.personalReasonBox}>
                        適合你的原因：{item.personalReason}
                      </p>
                    ) : null}

                    <div className={styles.mobileCardActions}>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleRow(rowKey)}
                        className={`${styles.detailToggleBtn} ${
                          isExpanded ? styles.detailToggleBtnActive : ''
                        }`}
                      >
                        {isExpanded ? '收合條件' : '完整條件'}
                      </button>

                      {tier.links[0] ? (
                        <a
                          href={tier.links[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.sourceAnchor}
                        >
                          查看{tier.links[0].text}
                        </a>
                      ) : null}
                    </div>

                    {isExpanded ? (
                      <div
                        style={{
                          backgroundColor: 'var(--ledger-subtle)',
                          padding: '0.75rem 0.9rem',
                          borderRadius: '8px',
                        }}
                      >
                        <ul className={styles.expandedList}>
                          {tier.details.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                        {tier.calcRule?.note ? (
                          <p className={styles.expandedMetaNote}>
                            試算說明：{tier.calcRule.note}
                          </p>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </article>
          );
        })}
      </div>
    </>
  );
}
