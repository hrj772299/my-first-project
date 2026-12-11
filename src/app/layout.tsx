import type { Metadata } from 'next';
import { JetBrains_Mono, Noto_Sans_TC } from 'next/font/google';
import './globals.css';

const notoSansTc = Noto_Sans_TC({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['500', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '比價誌 PriceIndex TW｜台灣即時商品比價網',
  description:
    '跨通路即時比較 PChome 24h、momo 購物網、蝦皮商城與 Yahoo 購物中心含運總價，快速找出最低入手價。',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="zh-Hant-TW"
      className={`${notoSansTc.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
