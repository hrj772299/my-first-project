# 比價誌 PriceIndex TW

以 **Next.js（App Router）+ TypeScript + pnpm** 建立的台灣商品比價網專案骨架，內建跨通路含運總價計算、搜尋與分類篩選、API 端點與雲端開發環境設定。

## 目錄結構

```text
.
├── .agents/
│   └── environment.json          # 雲端環境自動安裝與開發終端機設定
├── src/
│   ├── app/
│   │   ├── api/products/route.ts # GET /api/products 查詢端點
│   │   ├── globals.css           # 全域設計變數與基礎樣式
│   │   ├── layout.tsx            # 繁體中文 Root Layout 與字體設定
│   │   ├── page.module.css       # 首頁比價版面樣式
│   │   └── page.tsx              # 首頁（SSR 載入商品型錄）
│   ├── components/
│   │   └── PriceComparisonBoard.tsx # 搜尋、分類篩選、排序與比價表格互動元件
│   ├── data/
│   │   └── mock-products.ts      # 示範商品與通路報價資料
│   └── lib/
│       ├── pricing.ts            # 含運總價計算、彙總、篩選與排序邏輯
│       └── types.ts              # 商品與通路報價 TypeScript 型別定義
└── tests/
    └── pricing.test.mjs          # Node 原生測試（價格計算與篩選邏輯）
```

## 常用指令

```bash
# 安裝依賴（與 .agents/environment.json 相同）
CI=true pnpm install --frozen-lockfile

# 啟動開發伺服器
pnpm dev

# 型別檢查、ESLint 與單元測試
pnpm typecheck
pnpm lint
pnpm test

# 正式環境建置
pnpm build
```

## 雲端環境設定

本專案透過 `.agents/environment.json` 定義新對話／雲端沙盒啟動時的自動化流程：

- `install`：執行 `CI=true pnpm install --frozen-lockfile`，以鎖定檔非互動式安裝所有相依套件。
- `terminals`：自動開啟 `dev` 終端機執行 `pnpm dev`。
