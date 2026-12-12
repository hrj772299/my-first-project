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
  title: '信用卡高活儲比較網｜國內、日韓刷卡與高利活儲快查',
  description:
    '比較台灣國內高回饋信用卡、機票與日本免費機場貴賓室、日韓當地消費淨回饋與台幣高利活儲試算，完整標註銀行官方條款查核來源。',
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
