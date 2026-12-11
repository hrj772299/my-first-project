'use client';

import { useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  filterAndSortProducts,
  formatTwd,
  getEffectivePrice,
} from '@/lib/pricing';
import type { Product, ProductCategory, SortOption } from '@/lib/types';
import styles from '@/app/page.module.css';

const CATEGORY_ORDER: Array<ProductCategory | 'all'> = [
  'all',
  '3c',
  'audio',
  'appliance',
  'lifestyle',
];

interface PriceComparisonBoardProps {
  initialProducts: Product[];
}

export default function PriceComparisonBoard({
  initialProducts,
}: PriceComparisonBoardProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProductCategory | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('lowest-price');

  const results = useMemo(
    () =>
      filterAndSortProducts(initialProducts, {
        query,
        category,
        sort,
      }),
    [initialProducts, query, category, sort],
  );

  const hasActiveFilters =
    query.trim() !== '' || category !== 'all' || sort !== 'lowest-price';

  function handleResetFilters() {
    setQuery('');
    setCategory('all');
    setSort('lowest-price');
  }

  return (
    <section aria-label="商品比價清單" className={styles.board}>
      <div className={styles.toolbar}>
        <div className={styles.toolbarTop}>
          <div className={styles.searchGroup}>
            <label htmlFor="product-search" className={styles.srOnly}>
              搜尋商品名稱、品牌、型號或通路
            </label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜尋商品、品牌、型號或通路（例如 AirPods、Dyson、momo）"
              className={styles.searchInput}
            />
          </div>

          <div className={styles.sortGroup}>
            <label htmlFor="product-sort" className={styles.sortLabel}>
              排序
            </label>
            <select
              id="product-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className={styles.sortSelect}
            >
              <option value="lowest-price">最低含運總價</option>
              <option value="max-savings">最高省下金額</option>
              <option value="store-count">最多有貨通路</option>
            </select>
          </div>
        </div>

        <div className={styles.toolbarBottom}>
          <div
            id="category-filters"
            role="group"
            aria-label="商品分類篩選"
            className={styles.categoryGroup}
          >
            {CATEGORY_ORDER.map((item) => {
              const isSelected = category === item;
              return (
                <button
                  key={item}
                  id={`category-btn-${item}`}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCategory(item)}
                  className={`${styles.categoryButton} ${
                    isSelected ? styles.categoryButtonActive : ''
                  }`}
                >
                  {CATEGORY_LABELS[item]}
                </button>
              );
            })}
          </div>

          <p className={styles.resultCount} aria-live="polite">
            共 <strong>{results.length}</strong> 項商品
          </p>
        </div>
      </div>

      {results.length === 0 ? (
        <div className={styles.emptyState} role="status">
          <h2 className={styles.emptyTitle}>找不到符合條件的商品</h2>
          <p className={styles.emptyDescription}>
            請嘗試更換搜尋關鍵字，或重設分類與排序條件後再試一次。
          </p>
          {hasActiveFilters ? (
            <button
              id="clear-filters-btn"
              type="button"
              onClick={handleResetFilters}
              className={styles.resetButton}
            >
              清除篩選條件
            </button>
          ) : null}
        </div>
      ) : (
        <div className={styles.productList}>
          {results.map((product) => (
            <article key={product.id} className={styles.productCard}>
              <div className={styles.productHeader}>
                <div className={styles.productMeta}>
                  <div className={styles.productTags}>
                    <span className={styles.brandText}>{product.brand}</span>
                    <span className={styles.categoryTag}>
                      {CATEGORY_LABELS[product.category]}
                    </span>
                    <span className={styles.skuText}>{product.sku}</span>
                  </div>

                  <h2 className={styles.productTitle}>{product.name}</h2>

                  <ul className={styles.specList} aria-label="商品規格重點">
                    {product.specs.map((spec) => (
                      <li key={spec} className={styles.specItem}>
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.priceSummary}>
                  <span className={styles.summaryLabel}>
                    {product.inStockStoreCount > 0
                      ? '目前有貨最低含運價'
                      : '目前最低報價（暫無庫存）'}
                  </span>
                  <div className={styles.bestPriceValue}>
                    {formatTwd(product.lowestTotal)}
                  </div>
                  <div className={styles.summaryFoot}>
                    {product.bestOffer ? (
                      <span className={styles.bestStoreName}>
                        最低價通路：{product.bestOffer.storeName}
                      </span>
                    ) : null}
                    {product.savings > 0 ? (
                      <span className={styles.savingsBadge}>
                        最高現省 {formatTwd(product.savings)}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className={styles.tableWrapper}>
                <table className={styles.offerTable}>
                  <caption className={styles.srOnly}>
                    {product.name} 各電商通路比價明細
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">通路平台</th>
                      <th scope="col" className={styles.numCol}>
                        商品單價
                      </th>
                      <th scope="col" className={styles.numCol}>
                        運費
                      </th>
                      <th scope="col" className={styles.numCol}>
                        含運總價
                      </th>
                      <th scope="col">庫存狀態</th>
                      <th scope="col" className={styles.actionCol}>
                        賣場連結
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.sortedOffers.map((offer) => {
                      const effectiveTotal = getEffectivePrice(offer);
                      const isBestInStock =
                        offer.inStock &&
                        product.bestOffer?.storeId === offer.storeId;

                      return (
                        <tr
                          key={offer.storeId}
                          className={`${styles.offerRow} ${
                            isBestInStock ? styles.offerRowBest : ''
                          } ${!offer.inStock ? styles.offerRowOut : ''}`}
                        >
                          <td className={styles.storeCell}>
                            <div className={styles.storeCellInner}>
                              <span className={styles.storeName}>
                                {offer.storeName}
                              </span>
                              {isBestInStock ? (
                                <span className={styles.bestBadge}>最低價</span>
                              ) : null}
                            </div>
                            <span className={styles.updatedAt}>
                              更新：{offer.updatedAt}
                            </span>
                          </td>
                          <td className={styles.numCell}>
                            {formatTwd(offer.price)}
                          </td>
                          <td className={styles.numCell}>
                            {offer.shippingFee === 0 ? (
                              <span className={styles.freeShipping}>免運</span>
                            ) : (
                              `+${formatTwd(offer.shippingFee)}`
                            )}
                          </td>
                          <td
                            className={`${styles.numCell} ${styles.totalPriceCell}`}
                          >
                            {formatTwd(effectiveTotal)}
                          </td>
                          <td>
                            <span
                              className={
                                offer.inStock
                                  ? styles.stockIn
                                  : styles.stockOut
                              }
                            >
                              {offer.inStock ? '有貨' : '補貨中'}
                            </span>
                          </td>
                          <td className={styles.actionCell}>
                            <a
                              href={offer.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`前往 ${offer.storeName} 查看 ${product.name}`}
                              className={styles.storeLink}
                            >
                              前往賣場
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
