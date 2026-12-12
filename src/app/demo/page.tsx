import type { Metadata } from 'next';
import PriceComparisonBoard from '@/components/PriceComparisonBoard';
import { MOCK_PRODUCTS } from '@/data/mock-products';
import styles from '../page.module.css';

export const metadata: Metadata = {
  title: '示範比價頁｜比價誌 PriceIndex TW',
  description: 'Next.js + TypeScript + pnpm 電商示範比價頁。',
};

export default function DemoPage() {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <p className={styles.brandMark}>比價誌 PriceIndex TW</p>
            <h1 className={styles.title}>跨通路即時比價</h1>
            <p className={styles.subtitle}>
              彙整各大電商商品單價、運費與庫存狀態，依含運總價排序，一眼找出目前最划算的有貨通路。
            </p>
          </div>
          <p className={styles.headerNote}>
            含運總價計算 · 目前使用示範型錄（/api/products）
          </p>
        </div>
      </header>

      <main className={styles.main}>
        <PriceComparisonBoard initialProducts={MOCK_PRODUCTS} />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <span>比價誌 PriceIndex TW · Next.js + TypeScript + pnpm 專案骨架</span>
          <span>賣場連結與價格為示範資料，正式上線前請串接實際通路資料來源。</span>
        </div>
      </footer>
    </div>
  );
}
