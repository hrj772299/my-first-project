import type {
  CardRankingItem,
  DomesticTableSection,
  GuideAccordion,
} from '@/lib/cards/types';

export const DOMESTIC_UNIVERSAL_SECTIONS: DomesticTableSection[] = [
  {
    id: 'mobile-pay',
    title: '指定通路／行動支付回饋榜',
    subtitle: '目前收錄 8 張已查核且有效的卡。',
    filterLabel: '支付方式',
    filterOptions: [
      { value: 'all', label: '所有指定通路／行動支付' },
      { value: 'line', label: 'LINE Pay' },
      { value: 'jko', label: '街口支付' },
      { value: 'apple', label: 'Apple Pay' },
      { value: 'ipass', label: 'iPASS MONEY' },
    ],
    items: [
      {
        id: 'sinopac-sport-mobile',
        name: '永豐 SPORT 卡',
        redemption: '豐點，折抵信用卡帳單',
        period: '至 2026-12-31',
        filterTags: ['apple'],
        tiers: [
          {
            rateDisplay: '5%',
            rateValue: 5,
            capText: '運動加碼 NT$5,000、指定加碼 NT$10,000／月',
            summary:
              'Apple Pay、Google Pay、Samsung Pay、Garmin Pay 或指定通路。須同時符合運動、電子帳單與自扣條件。',
            details: [
              '帳單電子化後基本 1%，未設定只有 0.3%。運動、指定支付與自扣條件均先不計。',
              '一般最高 2%、指定支付最高 5%。註冊大咖 APP、串接運動、每月達 10,000 大卡或 Apple Watch 10 次圓滿畫圈，另需永豐／京城自扣。',
              '年費：牌告 NT$3,000。電子／行動帳單可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/sportcard.html',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [
                { bonusRate: 0.01, capSpendTwd: 5000, label: '運動加碼' },
                { bonusRate: 0.03, capSpendTwd: 10000, label: '指定支付加碼' },
              ],
              note: '基本 1% + 運動 1%（上限 50）+ 指定支付 3%（上限 300）',
            },
          },
        ],
      },
      {
        id: 'esun-unicard-mobile',
        name: '玉山 Unicard',
        redemption: '玉山 e point，折抵符合資格的消費',
        period: '至 2026-12-31',
        filterTags: ['line', 'jko', 'ipass'],
        tiers: [
          {
            tierLabel: 'UP 選',
            rateDisplay: '4.5%',
            rateValue: 4.5,
            capText: '約 NT$142,858／月',
            summary: '指定錢包，UP 選每月 149 點或達免訂閱門檻。',
            details: [
              'e 化可拿 0.3%，加上玉山臺幣帳戶自扣後基本回饋共 1%。',
              '百大指定最高 3%／3.5%／4.5%。4.5% 需完成 UP 選指定任務或每月 149 點，與基本 1% 合計（加碼上限 5,000 點／月）。',
              '年費：牌告 NT$3,000。e 化、自扣或每年任消費可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
              monthlyFeeTwd: 149,
              note: '已扣除 UP 選每月 149 點訂閱成本（若達免訂閱門檻則實拿再 +149）',
            },
          },
          {
            tierLabel: '任意選',
            rateDisplay: '3.5%',
            rateValue: 3.5,
            capText: 'NT$40,000／月',
            summary: '指定錢包，任意選最多 8 家。兩方案均含 e 化與自扣的 1%。',
            details: [
              '任意選須於玉山 Wallet 選定最多 8 家指定通路，加碼 2.5% 每月上限 1,000 點。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.025, capSpendTwd: 40000 }],
              note: '基本 1% + 任意選加碼 2.5%（上限 1,000 點）',
            },
          },
        ],
      },
      {
        id: 'kgi-morebuy-mobile',
        name: '凱基魔 BUY 卡',
        redemption: '500 點可換 NT$500 刷卡金',
        period: '至 2026-12-31',
        filterTags: ['line', 'jko'],
        tiers: [
          {
            rateDisplay: '4%',
            rateValue: 4,
            capText: '約 NT$9,091／月',
            summary: 'LINE Pay、街口等。每月登錄，行動支付滿 NT$3,000。',
            details: [
              '國內基本 0.7%。',
              '限銀行認定的合格行動支付，單月行動支付累積滿 NT$3,000 且完成每月登錄享加碼 3.3%。',
              '年費及減免依卡別見官網。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.kgibank.com.tw/zh-tw/personal/credit-card/list/more-buy-credit-card',
              },
            ],
            calcRule: {
              baseRate: 0.007,
              tiers: [{ bonusRate: 0.033, capSpendTwd: 9091 }],
              note: '註：實際須達行動支付月累積滿 NT$3,000 且完成登錄',
            },
          },
        ],
      },
      {
        id: 'taishin-richart-mobile',
        name: '台新 Richart 卡',
        redemption: '台新 Point，折抵消費',
        period: '至 2027-12-31',
        filterTags: ['line'],
        tiers: [
          {
            tierLabel: '台新 Pay',
            rateDisplay: '3.8%',
            rateValue: 3.8,
            capText: '永久額度＋NT$30 萬／帳單期',
            summary: '台新 Pay。LEVEL2、切 Pay 著刷。',
            details: [
              '一般消費 0.3%。加碼須在 Richart Life 切對方案。LEVEL2 需台新自扣生效或符合新卡限期禮遇。',
              'LEVEL2 天天刷／好饗刷等 3.3%，LINE Pay 2.3% 或指定台新 Pay 3.8%。一般假日刷 2%，均有排除項目。',
              '首年免年費。次年台新電子／行動簡訊帳單生效可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
              },
            ],
            calcRule: {
              baseRate: 0.003,
              tiers: [{ bonusRate: 0.035, capSpendTwd: 300000 }],
            },
          },
          {
            tierLabel: 'LINE Pay／全盈+PAY',
            rateDisplay: '2.3%',
            rateValue: 2.3,
            capText: '與前項共用',
            summary: 'LINE Pay／全盈+PAY。同方案及等級。',
            details: ['切換 Pay 著刷且達 LEVEL2，與同方案其他支付共用上限。'],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
              },
            ],
            calcRule: {
              baseRate: 0.003,
              tiers: [{ bonusRate: 0.02, capSpendTwd: 300000 }],
            },
          },
        ],
      },
      {
        id: 'esun-ubear-mobile',
        name: '玉山 U Bear',
        redemption: '當期帳單折抵',
        period: '至 2027-02-28',
        filterTags: ['line', 'jko'],
        tiers: [
          {
            rateDisplay: '3%',
            rateValue: 3,
            capText: 'NT$7,500／帳單期',
            summary: 'LINE Pay／街口等合格網路消費。電子帳單加玉山自扣。',
            details: [
              'e 化或成功玉山臺幣自扣其一 0.5%。新卡兩者都生效後可拿 1%。',
              'e 化網路加碼 2%，加基本可到 3%（加碼上限 NT$150／帳單期）。指定 Netflix、ChatGPT、Gemini 等原平台最高 10%，不重複計基本及網路回饋。',
              '年費：牌告 NT$3,000，e 化、自扣或任消費一筆可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/u-bear',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.02, capSpendTwd: 7500 }],
            },
          },
        ],
      },
      {
        id: 'hsbc-diamond-mobile',
        name: '滙豐匯鑽卡',
        redemption: '現金積點，可折抵帳單',
        period: '至 2027-06-30',
        filterTags: ['jko'],
        tiers: [
          {
            rateDisplay: '3%',
            rateValue: 3,
            capText: '約 NT$66,666／帳單期',
            summary: '街口支付等指定通路。翻倍條件見詳情。',
            details: [
              '一般消費 1%，基本回饋不需匯豐自扣。指定行動支付、網購、外送與數位平台適用較高回饋。',
              '指定通路 3%（最高 2,000 點／帳單期）。集滿 5,000 點且前一月往來平均餘額滿 NT$30 萬可雙倍折抵，年度限 2 份，達標後等值 6%。',
              '年費：電子／行動帳單免年費。或前一年刷滿 8 萬元或 12 次。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.hsbc.com.tw/credit-cards/products/cashback-titanium/',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.02, capSpendTwd: 66666 }],
            },
          },
        ],
      },
      {
        id: 'sinopac-daway-mobile',
        name: '永豐 DAWAY 卡',
        redemption: 'LINE POINTS，後續消費折抵',
        period: '至 2026-12-31',
        filterTags: ['line'],
        tiers: [
          {
            rateDisplay: '2%',
            rateValue: 2,
            capText: 'NT$20,000／帳單期',
            summary: 'LINE Pay。須達 DAWAY GO、電子帳單、自扣與投資問卷。',
            details: [
              '一般 0.5% 先綁台灣 LINE Pay 帳號才能入點。',
              '國內 LINE Pay 新舊戶長期最高 2%。需永豐／京城自扣、電子帳單、網銀會員並完成投資屬性問卷。',
              '年費：牌告 NT$3,000。電子帳單可免，或年滿 NT$15 萬／12 筆。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/DAWAY.html',
              },
            ],
            calcRule: {
              baseRate: 0.005,
              tiers: [{ bonusRate: 0.015, capSpendTwd: 20000 }],
            },
          },
        ],
      },
      {
        id: 'ubot-laidian-mobile',
        name: '聯邦賴點卡',
        redemption: 'LINE POINTS',
        period: '至 2026-12-31',
        filterTags: ['line'],
        tiers: [
          {
            rateDisplay: '2%',
            rateValue: 2,
            capText: 'NT$20,000／月',
            summary: 'LINE Pay，單筆滿 NT$100。電子帳單加綁卡。',
            details: [
              '國內一般 1%。需電子帳單並綁定 LINE Pay。',
              '偶數日與新戶另有活動。',
              '年費及減免見官網。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://activity.ubot.com.tw/2026LaiDianCard/index.htm',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.01, capSpendTwd: 20000 }],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'pxmart-super',
    title: '大全聯實體門市回饋榜',
    subtitle:
      '比較大全聯實體門市適用的信用卡與付款方式，只列達標回饋高於玉山 Unicard 任意選（3.5%）的付款組合。此比率用作篩選門檻，Unicard 任意選的常態回饋排除大全聯。',
    items: [
      {
        id: 'esun-unicard-pxmart',
        name: '玉山 Unicard',
        redemption: '玉山 e point，折抵符合資格的消費',
        period: '至 2026-12-31',
        tiers: [
          {
            rateDisplay: '10%',
            rateValue: 10,
            capText: '單筆 NT$1,000／每週三',
            summary:
              '玉山 Wallet 先領優惠。全支付或 PX Pay 綁卡於大全聯門市，週三單筆滿 NT$1,000 給 100 點，每戶每週三上限 100 點。中和店自 10/1 適用；中崙店後續適用日期請向銀行確認。',
            details: [
              'e 化可拿 0.3%，加自扣基本 1%。',
              '百大指定最高 3%／3.5%／4.5%。4.5% 需完成 UP 選指定任務或每月 149 點，與基本 1% 合計。',
              '年費：牌告 NT$3,000。e 化、自扣或每年任消費可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
              },
            ],
            calcRule: {
              baseRate: 0,
              tiers: [{ bonusRate: 0.1, capSpendTwd: 1000 }],
              note: '週三單筆滿 NT$1,000 贈 100 點（每週三上限 100 點）',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'online-shopping',
    title: '國內網路購物回饋榜',
    subtitle: '收錄 8 張已查核的國內網購高回饋信用卡。',
    items: [
      {
        id: 'hsbc-liveplus-online',
        name: '滙豐 Live+ 現金回饋卡',
        redemption: '現金積點，可折抵帳單',
        period: '至 2027-03-31',
        tiers: [
          {
            tierLabel: '含自扣',
            rateDisplay: '4.88%',
            rateValue: 4.88,
            capText: '指定類加碼 NT$29,600、自扣加碼 NT$20,000／帳單期',
            summary: '指定購物通路且滙豐帳戶自扣。',
            details: [
              '一般 0.88%。餐飲加碼須符合 MCC 5441、5499、5812、5813、5814，且排除外送。購物／娛樂另有指定代碼與品牌。',
              '國內指定通路 3.88%（加碼 3% 上限 888 點），加上滙豐帳戶自扣（1% 上限 200 點）可到 4.88%。現金積點條款和申辦財力門檻見官網。',
              '年費：牌告 NT$2,000。電子／行動帳單免，或前一年刷滿 8 萬元／12 次。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.hsbc.com.tw/credit-cards/products/liveplus/',
              },
            ],
            calcRule: {
              baseRate: 0.0088,
              tiers: [
                { bonusRate: 0.03, capSpendTwd: 29600, label: '指定通路加碼' },
                { bonusRate: 0.01, capSpendTwd: 20000, label: '自扣加碼' },
              ],
            },
          },
          {
            tierLabel: '無自扣',
            rateDisplay: '3.88%',
            rateValue: 3.88,
            capText: 'NT$29,600／帳單期',
            summary: '指定購物加碼與餐飲、娛樂共用。',
            details: ['未設定滙豐帳戶自扣時，指定購物加碼最高 3.88%。'],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.hsbc.com.tw/credit-cards/products/liveplus/',
              },
            ],
            calcRule: {
              baseRate: 0.0088,
              tiers: [{ bonusRate: 0.03, capSpendTwd: 29600 }],
            },
          },
        ],
      },
      {
        id: 'esun-unicard-online',
        name: '玉山 Unicard',
        redemption: '玉山 e point，折抵符合資格的消費',
        period: '至 2026-12-31',
        tiers: [
          {
            tierLabel: 'UP 選',
            rateDisplay: '4.5%',
            rateValue: 4.5,
            capText: '約 NT$142,858／月',
            summary: '指定電商，UP 選。',
            details: [
              'e 化可拿 0.3%，加自扣基本 1%。',
              '百大指定最高 3%／3.5%／4.5%。4.5% 需完成 UP 選指定任務或每月 149 點，與基本 1% 合計。',
              '年費：牌告 NT$3,000。e 化、自扣或每年任消費可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
              monthlyFeeTwd: 149,
            },
          },
          {
            tierLabel: '任意選',
            rateDisplay: '3.5%',
            rateValue: 3.5,
            capText: 'NT$40,000／月',
            summary: '任意選指定電商。兩方案均含已達標的 1% 基本回饋。',
            details: ['於玉山 Wallet 自選最多 8 家指定通路。'],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.025, capSpendTwd: 40000 }],
            },
          },
        ],
      },
      {
        id: 'ubot-linebank-online',
        name: '聯邦 LINE Bank 聯名卡',
        redemption: '刷卡金，折抵帳單',
        period: '至 2027-07-31',
        tiers: [
          {
            rateDisplay: '4%',
            rateValue: 4,
            capText: 'NT$10,000／月',
            summary: 'momo、蝦皮等指定平台，與其他加碼通路共用。',
            details: [
              '須先開 LINE Bank 帳戶並經 App 申辦。核卡後一般 1%，不需開自扣加碼。全聯、便利商店、小額支付平台等排除。',
              '指定網購、影音、遊戲、購票 4%（加碼 3% 上限 NT$300／月），包括 momo、蝦皮、Netflix、Steam 等。',
              '年費：牌告 NT$1,000，電子帳單免，或年刷滿 NT$6 萬。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://activity.ubot.com.tw/LINEBankCard/index.htm',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.03, capSpendTwd: 10000 }],
            },
          },
        ],
      },
      {
        id: 'taishin-richart-online',
        name: '台新 Richart 卡',
        redemption: '台新 Point，折抵消費',
        period: '至 2027-12-31',
        tiers: [
          {
            rateDisplay: '3.3%',
            rateValue: 3.3,
            capText: '永久額度＋NT$30 萬／帳單期',
            summary: '指定平台。LEVEL2，切數趣刷。',
            details: [
              '一般消費 0.3%。加碼須在 Richart Life 切對方案。LEVEL2 需台新自扣生效或符合新卡限期禮遇。',
              'LEVEL2 天天刷／好饗刷／數趣刷等 3.3%，LINE Pay 2.3% 或指定台新 Pay 3.8%。一般假日刷 2%，均有排除項目。',
              '首年免年費。次年台新電子／行動簡訊帳單生效可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
              },
            ],
            calcRule: {
              baseRate: 0.003,
              tiers: [{ bonusRate: 0.03, capSpendTwd: 300000 }],
            },
          },
        ],
      },
      {
        id: 'esun-ubear-online',
        name: '玉山 U Bear',
        redemption: '當期帳單折抵',
        period: '至 2027-02-28',
        tiers: [
          {
            rateDisplay: '3%',
            rateValue: 3,
            capText: 'NT$7,500／帳單期',
            summary: '合格網購，電子帳單及玉山自扣。',
            details: [
              'e 化或成功玉山臺幣自扣其一 0.5%。新卡兩者都生效後可拿 1%。',
              'e 化網路加碼 2%，加基本可到 3%。指定 Netflix、ChatGPT、Gemini 等原平台最高 10%，不重複計基本及網路回饋。',
              '年費：牌告 NT$3,000，e 化、自扣或任消費一筆可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/u-bear',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.02, capSpendTwd: 7500 }],
            },
          },
        ],
      },
      {
        id: 'hsbc-diamond-online',
        name: '滙豐匯鑽卡',
        redemption: '現金積點，可折抵帳單',
        period: '至 2027-06-30',
        tiers: [
          {
            rateDisplay: '3%',
            rateValue: 3,
            capText: '約 NT$66,666／帳單期',
            summary: 'momo 等指定平台，共用指定通路上限。',
            details: [
              '一般消費 1%，基本回饋不需匯豐自扣。指定行動支付、網購、外送與數位平台適用較高回饋。',
              '指定通路 3%。集滿 5,000 點且前一月往來平均餘額滿 NT$30 萬可雙倍折抵，年度限 2 份，達標後等值 6%。',
              '電子／行動帳單免年費。或前一年刷滿 8 萬元或 12 次。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.hsbc.com.tw/credit-cards/products/cashback-titanium/',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.02, capSpendTwd: 66666 }],
            },
          },
        ],
      },
      {
        id: 'fubon-momo-online',
        name: '台北富邦 momo 卡',
        redemption: 'mo 幣，momo 消費折抵',
        period: '至 2026-12-31',
        tiers: [
          {
            rateDisplay: '3%',
            rateValue: 3,
            capText: '約 NT$66,667／帳單期（2026/10–2027/1 限時 2,000 mo 幣；常態 NT$33,334）',
            summary: '指定 momo 通路（2026/10–2027/1 調高上限至 2,000 mo 幣；達上限後 0%）。',
            details: [
              '店外合格一般消費 1% 現金，momo 通路依 2026/10–2027/1 結帳帳單規定上限暫升為 2,000 mo 幣（常態 1,000 mo 幣）。',
              '依官網舉例二，momo 通路達當期 mo 幣上限後不再回饋（0%，不給店外 1%），且 momo 分期交易不回饋。',
              '年費：牌告 NT$1,800。次年年刷滿 NT$6 萬或 12 次免；2026 年底前另可電子帳單等方式免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.fubon.com/banking/personal/credit_card/all_card/momo/momo.htm',
              },
            ],
            calcRule: {
              baseRate: 0,
              tiers: [{ bonusRate: 0.03, capSpendTwd: 66667 }],
            },
          },
        ],
      },
      {
        id: 'tcb-icash-online',
        name: '合作金庫夢想藍 icash 卡',
        redemption: '刷卡金，折抵帳單',
        period: '至 2026-12-31',
        tiers: [
          {
            rateDisplay: '3%',
            rateValue: 3,
            capText: 'NT$7,500／帳單期',
            summary: '銀行認列的合格網購。',
            details: [
              '國內一般 1%，無最低消費門檻。銀行判定的合格網購再加碼（活動期間 2026/7/1–2026/12/31）。',
              '一般網購 3%＝1%＋2%，不必另開指定帳戶。實體購物不當作網購。',
              '年費：牌告 NT$1,800。電子帳單免，或前一年刷滿 NT$8 萬或 8 筆。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.tcb-bank.com.tw/personal-banking/credit-card/intro/overview/icash-kanahei',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.02, capSpendTwd: 7500 }],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'general-spend',
    title: '一般消費回饋前五名',
    subtitle: '無需指定通路條件的國內一般消費常態回饋比較。',
    items: [
      {
        id: 'sinopac-dawho-general',
        name: '永豐 DAWHO 大戶卡',
        redemption: '匯入大戶數位帳戶',
        period: '至 2026-12-31',
        tiers: [
          {
            tierLabel: '大戶 Plus',
            rateDisplay: '5%',
            rateValue: 5,
            capText: 'NT$25,000／帳單期',
            summary: '大戶 Plus、指定帳戶自扣及電子帳單。',
            details: [
              '國內一般 1% 須有大戶數位臺幣帳戶收回饋。',
              '大戶 3.5%／大戶 Plus 5%。須符合資產或證券分級任務，且大戶帳戶自扣成功及電子帳單生效。',
              '年費：牌告 NT$3,000。電子／行動帳單可免，或年滿 NT$15 萬／12 筆。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/DAWHO.html',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.04, capSpendTwd: 25000 }],
            },
          },
          {
            tierLabel: '大戶等級',
            rateDisplay: '3.5%',
            rateValue: 3.5,
            capText: 'NT$16,000／帳單期',
            summary: '大戶等級、自扣及電子帳單。',
            details: ['須符合大戶等級條件、大戶帳戶自扣成功及電子帳單生效。'],
            links: [
              {
                text: '銀行條款',
                href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/DAWHO.html',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.025, capSpendTwd: 16000 }],
            },
          },
        ],
      },
      {
        id: 'taishin-richart-general',
        name: '台新 Richart 卡',
        redemption: '台新 Point，折抵消費',
        period: '至 2027-12-31',
        tiers: [
          {
            rateDisplay: '2%',
            rateValue: 2,
            capText: '永久額度＋NT$30 萬／帳單期',
            summary: 'LEVEL2，切換假日刷，只限指定節假日。',
            details: [
              '一般消費 0.3%。加碼須在 Richart Life 切對方案。LEVEL2 需台新自扣生效或符合新卡限期禮遇。',
              '一般假日刷 2%（限指定節假日），均有排除項目。',
              '首年免年費。次年台新電子／行動簡訊帳單生效可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
              },
            ],
            calcRule: {
              baseRate: 0.003,
              tiers: [{ bonusRate: 0.017, capSpendTwd: 300000 }],
            },
          },
        ],
      },
      {
        id: 'sinopac-sport-general',
        name: '永豐 SPORT 卡',
        redemption: '豐點，折抵信用卡帳單',
        period: '至 2026-12-31',
        tiers: [
          {
            rateDisplay: '2%',
            rateValue: 2,
            capText: 'NT$5,000／月',
            summary: '電子帳單、指定帳戶自扣及運動任務。',
            details: [
              '帳單電子化後基本 1%，未設定只有 0.3%。',
              '一般最高 2%（基本 1%＋運動加碼 1%）。註冊大咖 APP、串接運動、每月達 10,000 大卡或 Apple Watch 10 次圓滿畫圈，另需永豐／京城自扣。',
              '年費：牌告 NT$3,000。電子／行動帳單可免。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/sportcard.html',
              },
            ],
            calcRule: {
              baseRate: 0.01,
              tiers: [{ bonusRate: 0.01, capSpendTwd: 5000 }],
            },
          },
        ],
      },
      {
        id: 'hsbc-liveplus-general',
        name: '滙豐 Live+ 現金回饋卡',
        redemption: '現金積點，可折抵帳單',
        period: '至 2027-03-31',
        tiers: [
          {
            rateDisplay: '1.88%',
            rateValue: 1.88,
            capText: 'NT$20,000／帳單期',
            summary: '滙豐帳戶自扣。',
            details: [
              '一般 0.88%，加上滙豐帳戶自扣任務加碼 1%（上限 200 點／帳單期）可到 1.88%。',
              '年費：牌告 NT$2,000。電子／行動帳單免，或前一年刷滿 8 萬元／12 次。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.hsbc.com.tw/credit-cards/products/liveplus/',
              },
            ],
            calcRule: {
              baseRate: 0.0088,
              tiers: [{ bonusRate: 0.01, capSpendTwd: 20000 }],
            },
          },
        ],
      },
      {
        id: 'hsbc-cashback-general',
        name: '滙豐現金回饋御璽卡',
        redemption: '現金積點，可折抵帳單',
        period: '至 2027-03-31',
        tiers: [
          {
            rateDisplay: '1.22%',
            rateValue: 1.22,
            capText: '無上限',
            summary: '國內一般消費。',
            details: [
              '國內新臺幣一般消費 1.22%，不用登錄或另開自扣帳戶。申辦須符合滙豐財力條件，官網列年收入或往來餘額 NT$70 萬。',
              '國內長期一般消費同為 1.22%。海外權益另見官網。',
              '電子／行動帳單免年費。或前一年刷滿 8 萬元或 12 次。',
            ],
            links: [
              {
                text: '銀行條款',
                href: 'https://www.hsbc.com.tw/credit-cards/products/cashback-signature/',
              },
            ],
            calcRule: {
              baseRate: 0.0122,
            },
          },
        ],
      },
    ],
  },
];

export const PERSONAL_INTRO =
  '篩選方式：常用行動支付只看 LINE Pay、街口支付和 Apple Pay，也可切換到高鐵或大全聯。每個通路依達標回饋率排序，列出刷多少封頂。只收錄免活動登錄、免領券的方案。綁卡、自扣和方案設定等條件列在備註。大全聯只列實體門市回饋高於玉山 Unicard 任意選（3.5%）的付款組合。';

export const PERSONAL_FILTER_OPTIONS = [
  { value: 'common', label: '常用行動支付' },
  { value: 'line', label: 'LINE Pay' },
  { value: 'jko', label: '街口支付' },
  { value: 'apple', label: 'Apple Pay' },
  { value: 'hsr', label: '高鐵' },
  { value: 'pxmart', label: '大全聯' },
];

export const PERSONAL_ITEMS_BY_FILTER: Record<string, CardRankingItem[]> = {
  common: [
    {
      id: 'p-sport',
      name: '永豐 SPORT 卡',
      redemption: '豐點，折抵信用卡帳單',
      period: '至 2026-12-31',
      tiers: [
        {
          rateDisplay: '5%',
          rateValue: 5,
          capText: '運動加碼 NT$5,000、指定支付加碼 NT$10,000／月',
          summary:
            'Apple Pay。Apple Pay 綁卡的一般消費。電子帳單＋永豐或京城自扣，並完成運動任務。基本 1%＋運動 1%＋指定支付 3%，兩段加碼各有上限。',
          details: [
            '帳單電子化後基本 1%，未設定只有 0.3%。運動、指定支付與自扣條件均先不計。',
            '一般最高 2%、指定支付最高 5%。註冊大咖 APP、串接運動、每月達 10,000 大卡或 Apple Watch 10 次圓滿畫圈，另需永豐／京城自扣。',
            '牌告 NT$3,000。電子／行動帳單可免。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/sportcard.html',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [
              { bonusRate: 0.01, capSpendTwd: 5000 },
              { bonusRate: 0.03, capSpendTwd: 10000 },
            ],
          },
        },
      ],
    },
    {
      id: 'p-unicard',
      name: '玉山 Unicard',
      redemption: '玉山 e point，折抵符合資格的消費',
      period: '至 2026-12-31',
      tiers: [
        {
          tierLabel: 'UP 選',
          rateDisplay: '4.5%',
          rateValue: 4.5,
          capText: '約 NT$142,858／月',
          summary:
            'LINE Pay／街口支付。指定錢包，UP 選每月 149 點或達免訂閱門檻。',
          details: [
            'e 化可拿 0.3%。你已確認 e 化及玉山臺幣帳戶自扣，適合我以 1% 為基準。',
            '百大指定最高 3%／3.5%／4.5%。4.5% 需完成 UP 選指定任務或每月 149 點，與基本 1% 合計。',
            '牌告 NT$3,000。e 化、自扣或每年任消費可免。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
            monthlyFeeTwd: 149,
          },
        },
        {
          tierLabel: '任意選',
          rateDisplay: '3.5%',
          rateValue: 3.5,
          capText: 'NT$40,000／月',
          summary:
            'LINE Pay／街口支付。指定錢包，任意選最多 8 家。兩方案均含 e 化與自扣的 1%。',
          details: ['任意選最多選定 8 家指定通路。'],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.025, capSpendTwd: 40000 }],
          },
        },
      ],
    },
    {
      id: 'p-ubear',
      name: '玉山 U Bear',
      redemption: '當期帳單折抵',
      period: '至 2027-02-28',
      tiers: [
        {
          rateDisplay: '3%',
          rateValue: 3,
          capText: 'NT$7,500／帳單期',
          summary:
            'LINE Pay／街口支付。LINE Pay／街口等合格網路消費。電子帳單加玉山自扣。',
          details: [
            'e 化或成功玉山臺幣自扣其一 0.5%。新卡兩者都生效後可拿 1%。',
            'e 化網路加碼 2%，加基本可到 3%。指定 Netflix、ChatGPT、Gemini 等原平台最高 10%，不重複計基本及網路回饋。',
            '牌告 NT$3,000，e 化、自扣或任消費一筆可免。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/u-bear',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.02, capSpendTwd: 7500 }],
          },
        },
      ],
    },
    {
      id: 'p-diamond',
      name: '滙豐匯鑽卡',
      redemption: '現金積點，可折抵帳單',
      period: '至 2027-06-30',
      tiers: [
        {
          rateDisplay: '3%',
          rateValue: 3,
          capText: '約 NT$66,666／帳單期',
          summary: '街口支付。街口支付等指定通路。翻倍條件見詳情。',
          details: [
            '一般消費 1%，基本回饋不需匯豐自扣。指定行動支付、網購、外送與數位平台適用較高回饋。',
            '指定通路 3%。集滿 5,000 點且前一月往來平均餘額滿 NT$30 萬可雙倍折抵，年度限 2 份，達標後等值 6%。',
            '電子／行動帳單免年費。或前一年刷滿 8 萬元或 12 次。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.hsbc.com.tw/credit-cards/products/cashback-titanium/',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.02, capSpendTwd: 66666 }],
          },
        },
      ],
    },
    {
      id: 'p-richart',
      name: '台新 Richart 卡',
      redemption: '台新 Point，折抵消費',
      period: '至 2027-12-31',
      tiers: [
        {
          rateDisplay: '2.3%',
          rateValue: 2.3,
          capText: '永久額度＋NT$30 萬／帳單期',
          summary: 'LINE Pay。LEVEL2，切換 Pay 著刷，與同方案其他支付共用上限。',
          details: [
            '一般消費 0.3%。加碼須在 Richart Life 切對方案。LEVEL2 需台新自扣生效或符合新卡限期禮遇。',
            'LEVEL2 天天刷／好饗刷等 3.3%，LINE Pay 2.3% 或指定台新 Pay 3.8%。一般假日刷 2%，均有排除項目。',
            '首年免年費。次年台新電子／行動簡訊帳單生效可免。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
            },
          ],
          calcRule: {
            baseRate: 0.003,
            tiers: [{ bonusRate: 0.02, capSpendTwd: 300000 }],
          },
        },
      ],
    },
    {
      id: 'p-daway',
      name: '永豐 DAWAY 卡',
      redemption: 'LINE POINTS，後續消費折抵',
      period: '至 2026-12-31',
      tiers: [
        {
          rateDisplay: '2%',
          rateValue: 2,
          capText: 'NT$20,000／帳單期',
          summary: 'LINE Pay。須達 DAWAY GO、電子帳單、自扣與投資問卷。',
          details: [
            '一般 0.5% 先綁台灣 LINE Pay 帳號才能入點。適合我尚未確認新卡綁定，估 0%。',
            '國內 LINE Pay 新舊戶長期最高 2%。需永豐／京城自扣、電子帳單、網銀會員並完成投資屬性問卷。',
            '牌告 NT$3,000。電子帳單可免，或年滿 NT$15 萬／12 筆。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/DAWAY.html',
            },
          ],
          calcRule: {
            baseRate: 0.005,
            tiers: [{ bonusRate: 0.015, capSpendTwd: 20000 }],
          },
        },
      ],
    },
    {
      id: 'p-laidian',
      name: '聯邦賴點卡',
      redemption: 'LINE POINTS',
      period: '至 2026-12-31',
      tiers: [
        {
          rateDisplay: '2%',
          rateValue: 2,
          capText: 'NT$20,000／月',
          summary: 'LINE Pay。LINE Pay，單筆滿 NT$100。電子帳單加綁卡。',
          details: [
            '國內一般 1%。需電子帳單並綁定 LINE Pay。',
            '偶數日與新戶另有活動。',
            '年費及減免見官網。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://activity.ubot.com.tw/2026LaiDianCard/index.htm',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.01, capSpendTwd: 20000 }],
          },
        },
      ],
    },
  ],
  line: [],
  jko: [],
  apple: [],
  hsr: [
    {
      id: 'p-hsr-unicard',
      name: '玉山 Unicard',
      redemption: '玉山 e point，折抵符合資格的消費',
      period: '至 2026-12-31',
      personalReason:
        '高鐵和合格行動支付可以集中刷同一張卡，兩類消費共用指定通路加碼上限。',
      tiers: [
        {
          tierLabel: 'UP 選',
          rateDisplay: '4.5%',
          rateValue: 4.5,
          capText: 'NT$142,858／月',
          summary:
            'UP 選。高鐵須符合指定通路，使用電子帳單與玉山自扣。在玉山 Wallet 訂閱。試算按每月訂閱扣點，或採你確認的免訂閱費資格。',
          details: [
            'e 化可拿 0.3%。你已確認 e 化及玉山臺幣帳戶自扣，適合我以 1% 為基準。',
            '百大指定最高 3%／3.5%／4.5%。4.5% 需完成 UP 選指定任務或每月 149 點，與基本 1% 合計。',
            '牌告 NT$3,000。e 化、自扣或每年任消費可免。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
            monthlyFeeTwd: 149,
          },
        },
        {
          tierLabel: '任意選',
          rateDisplay: '3.5%',
          rateValue: 3.5,
          capText: 'NT$40,000／月',
          summary:
            '任意選。高鐵須符合指定通路，使用電子帳單與玉山自扣。在玉山 Wallet 設定最多 8 家指定消費。只填入符合你所選通路的比例。',
          details: ['任意選須將高鐵列入自選指定通路清單（最多 8 家）。'],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.025, capSpendTwd: 40000 }],
          },
        },
      ],
    },
    {
      id: 'p-hsr-ubear',
      name: '玉山 U Bear',
      redemption: '當期帳單折抵',
      period: '至 2027-02-28',
      personalReason:
        '網購也會占用這個上限，若同帳單期還有其他網購，先看剩餘額度。',
      tiers: [
        {
          rateDisplay: '3%',
          rateValue: 3,
          capText: 'NT$7,500／帳單期',
          summary:
            '高鐵合格線上購票，須電子帳單及玉山自扣。與其他合格網路消費共用加碼上限。',
          details: [
            'e 化或成功玉山臺幣自扣其一 0.5%。新卡兩者都生效後可拿 1%。',
            'e 化網路加碼 2%，加基本可到 3%。指定 Netflix、ChatGPT、Gemini 等原平台最高 10%，不重複計基本及網路回饋。',
            '牌告 NT$3,000，e 化、自扣或任消費一筆可免。',
          ],
          links: [
            {
              text: '銀行條款',
              href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/u-bear',
            },
          ],
          calcRule: {
            baseRate: 0.01,
            tiers: [{ bonusRate: 0.02, capSpendTwd: 7500 }],
          },
        },
      ],
    },
  ],
  pxmart: [],
};

// Derive LINE Pay / 街口支付 / Apple Pay views directly from `common` (avoid duplication)
PERSONAL_ITEMS_BY_FILTER.line = PERSONAL_ITEMS_BY_FILTER.common.filter((item) =>
  ['p-unicard', 'p-ubear', 'p-richart', 'p-daway', 'p-laidian'].includes(item.id),
);
PERSONAL_ITEMS_BY_FILTER.jko = PERSONAL_ITEMS_BY_FILTER.common.filter((item) =>
  ['p-unicard', 'p-ubear', 'p-diamond'].includes(item.id),
);
PERSONAL_ITEMS_BY_FILTER.apple = PERSONAL_ITEMS_BY_FILTER.common.filter(
  (item) => item.id === 'p-sport',
);

export const DOMESTIC_GUIDE_ACCORDIONS: GuideAccordion[] = [
  {
    id: 'ranking-method',
    title: '排名怎麼算',
    paragraphs: [
      '依各通路的達標回饋率排序。支付專榜只納入有該支付加碼的方案。大全聯只列實體門市回饋高於玉山 Unicard 任意選（3.5%）的付款組合。',
      '封頂刷卡額按該項回饋上限除以該項回饋率估算。加碼封頂後，合格的一般消費仍按基本回饋條款計算。實際封頂可能因逐筆取整而有差異。',
    ],
  },
  {
    id: 'welcome-promos',
    title: '首刷禮與限時加碼',
    paragraphs: ['以下活動不計入名次，資格及剩餘名額依銀行為準。'],
    promoItems: [
      {
        cardName: '滙豐現金回饋御璽卡',
        description:
          '前 12 個月未持有滙豐正／附卡，線上申辦並勾選電子／行動帳單。核卡 30 天內登入 HSBC Card+ 且一般消費滿 NT$5,000，享 NT$1,000 刷卡金。',
        deadline: '2026-12-31',
      },
      {
        cardName: '玉山 Unicard',
        description:
          '國內指定餐飲當月滿 NT$5,000 且在玉山 Wallet 領取，加碼 3%，每月最多 300 點。',
        deadline: '2026-12-31',
      },
      {
        cardName: '玉山 U Bear',
        description:
          '7-ELEVEN 實體店面綁 icash Pay 並完成登錄，符合資格可享 6% OPENPOINT，每月最多 200 點。',
        deadline: '2026-12-31',
      },
      {
        cardName: '台新 Richart 卡',
        description:
          'Chill 刷指定餐飲／生活品牌最高 10%，須適用品牌、切方案及 LEVEL2。',
        deadline: '2026-12-31',
      },
      {
        cardName: '永豐 DAWHO 大戶卡',
        description:
          '新戶核卡後 30 天內以指定行動支付刷一般消費，可享 20%，上限 NT$500，限量。',
        deadline: '2026-12-31',
      },
      {
        cardName: '永豐 SPORT 卡',
        description:
          '永豐一般新戶核卡後 30 天內指定行動支付 20%，上限 NT$500，有限量。',
        deadline: '2026-12-31',
      },
      {
        cardName: '永豐 DAWAY 卡',
        description:
          '新戶國內 LINE Pay 最高 8%，含另加 6%、每期最多 500 點；新戶限定不入榜。',
        deadline: '2026-12-31',
      },
      {
        cardName: '滙豐 Live+ 現金回饋卡',
        description:
          '前 12 個月未持有滙豐正／附卡，線上申辦並勾選電子／行動帳單。核卡 30 天內登入 HSBC Card+ 且一般消費滿 NT$5,000，享 NT$1,000 刷卡金。',
        deadline: '2026-12-31',
      },
      {
        cardName: '台北富邦 momo 卡',
        description:
          '2026 年 10 月至 2027 年 1 月結帳帳單，momo 通路上限暫升 2,000 mo 幣。',
        deadline: '2027-01-31',
      },
      {
        cardName: '合作金庫夢想藍 icash 卡',
        description:
          '全新戶 12/31 前核卡，45 天內兩筆各滿 NT$888 並成功自動加值一次，可獲限量首刷禮。',
        deadline: '2026-12-31',
      },
      {
        cardName: '聯邦 LINE Bank 聯名卡',
        description:
          '首次申辦且自扣可另享前 3 次成功扣繳 5%，每次 NT$200，上限 NT$600。',
        deadline: '2027-07-31',
      },
    ],
  },
  {
    id: 'unicard-breakeven',
    title: '玉山 Unicard｜UP 選何時比任意選划算？',
    paragraphs: [
      '每月訂閱 UP 選比任意選多花 149 點時，兩個方案都適用的指定通路消費，單月刷超過 NT$14,900，UP 選才比較划算。',
      '兩個方案的基本回饋都是 1%，所以只算加碼回饋的差額。S 是每月同時符合兩個方案資格的指定通路消費。',
      'UP 選多拿的點數 = min(S × 3.5%, 5,000) − min(S × 2.5%, 1,000) − 149',
      '公式中的點數上限來自玉山當期的指定通路條款。UP 選每月加碼上限 5,000 點（約刷 NT$142,857 封頂），任意選每月加碼上限 1,000 點（約刷 NT$40,000 封頂）。結果大於 0 時，UP 選的淨回饋較高。',
      '在打平點附近，兩個方案都還沒碰到加碼上限：S × (4.5% − 3.5%) = 149 點 → S = NT$14,900。',
      'UP 選免訂閱條件為「上月 Unicard 刷卡滿 NT$30,000，且上月玉山平均資產達 NT$300,000」。符合時將 UP 選的訂閱點數改為 0 再比較。參數採當期方案，效期至 2026-12-31。',
    ],
  },
];
