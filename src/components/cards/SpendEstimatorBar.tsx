'use client';

import type { FilterOption } from '@/lib/cards/types';
import { formatTwd } from '@/lib/cards/calculators';
import styles from '@/app/cards/cards.module.css';

export type EstimatorCurrency = 'TWD' | 'JPY' | 'KRW';

interface SpendEstimatorBarProps {
  idPrefix: string;
  filterLabel?: string;
  filterOptions?: FilterOption[];
  filterValue?: string;
  onFilterChange?: (next: string) => void;
  showEstimator?: boolean;
  nativeForeignCurrency?: 'JPY' | 'KRW';
  activeCurrency: EstimatorCurrency;
  onCurrencyChange?: (next: EstimatorCurrency) => void;
  rawAmount: string;
  onRawAmountChange: (next: string) => void;
  fxRate: string;
  onFxRateChange?: (next: string) => void;
  convertedSpendTwd: number;
}

const PRESETS: Record<EstimatorCurrency, number[]> = {
  TWD: [5000, 15000, 30000],
  JPY: [30000, 100000, 200000],
  KRW: [300000, 1000000, 2000000],
};

const SYMBOLS: Record<EstimatorCurrency, string> = {
  TWD: 'NT$',
  JPY: '¥',
  KRW: '₩',
};

export default function SpendEstimatorBar({
  idPrefix,
  filterLabel,
  filterOptions,
  filterValue,
  onFilterChange,
  showEstimator = true,
  nativeForeignCurrency,
  activeCurrency,
  onCurrencyChange,
  rawAmount,
  onRawAmountChange,
  fxRate,
  onFxRateChange,
  convertedSpendTwd,
}: SpendEstimatorBarProps) {
  const presets = PRESETS[activeCurrency];
  const numericRaw = Number(rawAmount) || 0;

  return (
    <div className={styles.estimatorBar}>
      {filterOptions && filterOptions.length > 0 && onFilterChange ? (
        <div className={styles.filterControl}>
          <label
            htmlFor={`${idPrefix}-filter`}
            className={styles.controlLabel}
          >
            {filterLabel ?? '篩選'}
          </label>
          <select
            id={`${idPrefix}-filter`}
            value={filterValue}
            onChange={(event) => onFilterChange(event.target.value)}
            className={styles.selectInput}
          >
            {filterOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <span className={styles.controlLabel}>即時實拿試算</span>
      )}

      {showEstimator ? (
        <div className={styles.estimatorControl}>
          <label
            htmlFor={`${idPrefix}-spend`}
            className={styles.controlLabel}
          >
            消費金額
          </label>

          {nativeForeignCurrency && onCurrencyChange ? (
            <div
              className={styles.currencyToggle}
              role="group"
              aria-label="試算幣別"
            >
              <button
                type="button"
                aria-pressed={activeCurrency === nativeForeignCurrency}
                onClick={() => onCurrencyChange(nativeForeignCurrency)}
                className={`${styles.currencyBtn} ${
                  activeCurrency === nativeForeignCurrency
                    ? styles.currencyBtnActive
                    : ''
                }`}
              >
                {nativeForeignCurrency}
              </button>
              <button
                type="button"
                aria-pressed={activeCurrency === 'TWD'}
                onClick={() => onCurrencyChange('TWD')}
                className={`${styles.currencyBtn} ${
                  activeCurrency === 'TWD' ? styles.currencyBtnActive : ''
                }`}
              >
                TWD
              </button>
            </div>
          ) : null}

          <div className={styles.amountInputWrap}>
            <span className={styles.amountPrefix}>
              {SYMBOLS[activeCurrency]}
            </span>
            <input
              id={`${idPrefix}-spend`}
              type="number"
              min="0"
              step="100"
              inputMode="numeric"
              value={rawAmount}
              onChange={(event) => onRawAmountChange(event.target.value)}
              placeholder="輸入金額"
              className={styles.amountInput}
            />
          </div>

          {nativeForeignCurrency &&
          activeCurrency === nativeForeignCurrency &&
          onFxRateChange ? (
            <label className={styles.fxInputWrap}>
              <span>匯率</span>
              <input
                id={`${idPrefix}-fx`}
                type="number"
                min="0"
                step="0.0005"
                value={fxRate}
                onChange={(event) => onFxRateChange(event.target.value)}
                className={styles.fxInput}
                aria-label="換算匯率"
              />
            </label>
          ) : null}

          <div className={styles.presetGroup} aria-label="快速金額">
            {presets.map((preset) => {
              const isSelected = numericRaw === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onRawAmountChange(String(preset))}
                  className={`${styles.presetChip} ${
                    isSelected ? styles.presetChipActive : ''
                  }`}
                >
                  {SYMBOLS[activeCurrency]}
                  {preset.toLocaleString('en-US')}
                </button>
              );
            })}
            {rawAmount !== '' ? (
              <button
                type="button"
                onClick={() => onRawAmountChange('')}
                className={styles.presetChip}
              >
                清除
              </button>
            ) : null}
          </div>

          {nativeForeignCurrency &&
          activeCurrency === nativeForeignCurrency &&
          convertedSpendTwd > 0 ? (
            <span className={styles.convertedHint}>
              ≈ {formatTwd(convertedSpendTwd)}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
