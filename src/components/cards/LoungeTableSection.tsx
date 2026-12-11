'use client';

import type { LoungeCardItem } from '@/lib/cards/types';
import styles from '@/app/cards/cards.module.css';

interface LoungeTableSectionProps {
  items: LoungeCardItem[];
}

export default function LoungeTableSection({ items }: LoungeTableSectionProps) {
  return (
    <section className={styles.sheet} aria-label="日本旅遊免費貴賓室比較">
      <div className={styles.sheetHead}>
        <div>
          <h2 className={styles.sheetTitle}>日本旅遊｜免費貴賓室信用卡比較</h2>
          <p className={styles.sheetSubtitle}>
            最後查核 2026-12-09 ・ 依方案清單順序 · 比較一人入場的年費、免費次數與去回程適用條件。
          </p>
        </div>
        <span className={styles.sheetCount}>共 {items.length} 張卡</span>
      </div>

      {/* Desktop Table */}
      <div className={styles.desktopTableWrap}>
        <table className={styles.ledgerTable}>
          <thead>
            <tr>
              <th scope="col">信用卡</th>
              <th scope="col">年費與減免</th>
              <th scope="col">台灣去程</th>
              <th scope="col">日本回程</th>
              <th scope="col">免費條件</th>
              <th scope="col">權益效期</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className={styles.ledgerRow}>
                <td className={styles.cardIdentity}>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardNameLink}
                    >
                      {item.name}
                    </a>
                  ) : (
                    <span className={styles.cardName}>{item.name}</span>
                  )}
                </td>
                <td style={{ minWidth: '170px', fontSize: '0.84rem' }}>
                  {item.annualFee}
                </td>
                <td style={{ minWidth: '150px' }}>
                  <span
                    className={
                      item.taiwanOutboundEligible
                        ? styles.statusBadgeYes
                        : styles.statusBadgeNo
                    }
                  >
                    {item.taiwanOutbound}
                  </span>
                </td>
                <td style={{ minWidth: '180px', fontSize: '0.84rem' }}>
                  {item.japanReturn}
                </td>
                <td className={styles.summaryCell}>{item.freeCondition}</td>
                <td className={styles.periodCell}>{item.validity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className={styles.mobileList}>
        {items.map((item) => (
          <article key={item.id} className={styles.mobileCard}>
            <div>
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.cardNameLink}
                >
                  {item.name}
                </a>
              ) : (
                <h3 className={styles.cardName}>{item.name}</h3>
              )}
            </div>

            <div className={styles.mobileMetaGrid}>
              <div>
                <span className={styles.mobileMetaLabel}>台灣去程</span>
                <span className={styles.mobileMetaValue}>
                  {item.taiwanOutbound}
                </span>
              </div>
              <div>
                <span className={styles.mobileMetaLabel}>權益效期</span>
                <span className={styles.mobileMetaValue}>{item.validity}</span>
              </div>
            </div>

            <p style={{ fontSize: '0.84rem' }}>
              <strong>日本回程：</strong>
              {item.japanReturn}
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--ledger-muted)' }}>
              <strong>年費：</strong>
              {item.annualFee}
            </p>
            <p style={{ fontSize: '0.84rem' }}>
              <strong>免費條件：</strong>
              {item.freeCondition}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
