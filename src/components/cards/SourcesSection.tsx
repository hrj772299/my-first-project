'use client';

import { SOURCE_GROUPS } from '@/data/cards/sources';
import styles from '@/app/cards/cards.module.css';

interface SourcesSectionProps {
  onJumpToDeposit: () => void;
}

export default function SourcesSection({
  onJumpToDeposit,
}: SourcesSectionProps) {
  return (
    <section
      id="sources"
      className={styles.sourcesCard}
      aria-label="查核來源與官方條款"
    >
      <div className={styles.sourcesHeader}>
        <div>
          <h2 className={styles.sheetTitle}>查核來源</h2>
          <p className={styles.sheetSubtitle}>
            收錄各銀行信用卡權益頁、卡組織貴賓室公告與高利活儲官方條款（最後查核
            2026-12-09）。
          </p>
        </div>
      </div>

      <div className={styles.accordionStack}>
        {SOURCE_GROUPS.map((group) => (
          <details
            key={group.id}
            open={group.defaultOpen}
            className={styles.accordionCard}
          >
            <summary className={styles.accordionSummary}>{group.title}</summary>
            <div className={styles.accordionBody}>
              {group.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              {group.extraLinks?.map((extra) =>
                extra.href === '#deposit-rank' ? (
                  <button
                    key={extra.href}
                    type="button"
                    onClick={onJumpToDeposit}
                    className={styles.inlineJumpBtn}
                  >
                    {extra.text}
                  </button>
                ) : (
                  <a
                    key={extra.href}
                    href={extra.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.sourceAnchor}
                  >
                    {extra.text}
                  </a>
                ),
              )}

              {group.items.length > 0 ? (
                <ul className={styles.sourcesList}>
                  {group.items.map((item) => (
                    <li key={item.text} className={styles.sourcesListItem}>
                      {item.links.length === 1 &&
                      item.links[0].text === item.text ? (
                        <a
                          href={item.links[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.sourceAnchor}
                        >
                          {item.text}
                        </a>
                      ) : (
                        <>
                          <span>{item.text} </span>
                          {item.links.map((link, idx) => (
                            <span key={link.href}>
                              {idx > 0 ? ' · ' : ''}
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.sourceAnchor}
                              >
                                {link.text}
                              </a>
                            </span>
                          ))}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
