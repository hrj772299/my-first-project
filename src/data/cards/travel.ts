import type {
  CardRankingItem,
  KoreaMobilePayItem,
  LoungeCardItem,
  OverseasCardItem,
} from '@/lib/cards/types';

export const FLIGHT_CARDS: CardRankingItem[] = [
  {
    id: 'flight-cathay-shopee',
    name: '國泰蝦皮購物聯名卡',
    redemption: '蝦幣，蝦皮消費折抵',
    period: '至 2027-03-31',
    tiers: [
      {
        rateDisplay: '7%',
        rateValue: 7,
        capText: '約 NT$46,154／每波',
        summary:
          '2027 第一波消費期間 1/1–3/31，須於 3/23–3/25 登錄，限 10,000 名（第二波 4/1–6/30，6/23–6/25 登錄）。指定航空含長榮、華航、星宇、台灣虎航、亞洲航空、國泰，另有指定旅行社。6.5% 加碼上限 3,000 蝦幣，共用於全活動通路。',
        details: [
          '基本 0.5% 無上限，當波活動加碼 6.5%（上限 3,000 蝦幣／波），合計最高 7%。',
        ],
        links: [
          {
            text: '銀行條款',
            href: 'https://www.cathay-cube.com.tw/cathaybk/personal/event/overview/credit-card/online-shopping/202506/sp-travel',
          },
        ],
        calcRule: {
          baseRate: 0.005,
          tiers: [{ bonusRate: 0.065, capSpendTwd: 46154 }],
        },
      },
    ],
  },
  {
    id: 'flight-sinopac-dawho',
    name: '永豐 DAWHO 大戶卡',
    redemption: '匯入大戶數位帳戶',
    period: '至 2027-06-30',
    tiers: [
      {
        tierLabel: '大戶 Plus（國外）',
        rateDisplay: '6%',
        rateValue: 6,
        capText: 'NT$25,000／帳單期',
        summary:
          '大戶 Plus：國外一般消費 6%、國內 5%。須電子帳單、自扣、月均資產滿 NT$100 萬及完成指定換匯或台股交易。4% 加碼上限 NT$1,000。',
        details: ['兩級距均限銀行認列的一般消費。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://dawho.tw/hot/2027h1offer/',
          },
        ],
        calcRule: {
          baseRate: 0.02,
          tiers: [{ bonusRate: 0.04, capSpendTwd: 25000 }],
        },
      },
      {
        tierLabel: '大戶等級（國外）',
        rateDisplay: '4.5%',
        rateValue: 4.5,
        capText: 'NT$16,000／帳單期',
        summary:
          '大戶等級：國外一般消費 4.5%、國內 3.5%。須電子帳單及自扣。2.5% 加碼上限 NT$400。兩級距均限銀行認列的一般消費。',
        details: ['國內一般消費大戶 Plus 5%、大戶 3.5%。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://dawho.tw/hot/2027h1offer/',
          },
        ],
        calcRule: {
          baseRate: 0.02,
          tiers: [{ bonusRate: 0.025, capSpendTwd: 16000 }],
        },
      },
    ],
  },
  {
    id: 'flight-ubot-mworld',
    name: '聯邦 M 世界卡',
    redemption: '刷卡金',
    period: '至 2027-12-31',
    tiers: [
      {
        rateDisplay: '6%',
        rateValue: 6,
        capText: 'NT$20,000／月',
        summary:
          '7 大指定通路（含航空、旅行社、AI 與串流、售票系統、高鐵等）最高 6%，月回饋上限 NT$1,200，達上限後按國內外原始回饋計算。AI／串流單筆滿 NT$159 登錄再加 5%（月上限 100／限量 6,000 名）。',
        details: [
          '6% 回饋（含基本 1%＋加碼 5%，月回饋上限 NT$1,200，約刷 NT$20,000 封頂）。',
          '年費：正卡 NT$3,600／附卡 NT$1,800 無減免機制（含機場接送 2 次／年、貴賓室 2 次／年）。',
        ],
        links: [
          {
            text: '銀行條款',
            href: 'https://activity.ubot.com.tw/2027Mcard/index.htm',
          },
        ],
        calcRule: {
          baseRate: 0.01,
          tiers: [{ bonusRate: 0.05, capSpendTwd: 20000 }],
        },
      },
    ],
  },
  {
    id: 'flight-sinopac-dual',
    name: '永豐幣倍卡',
    redemption: '現金回饋',
    period: '至 2027-06-30',
    tiers: [
      {
        tierLabel: '國外消費',
        rateDisplay: '6%',
        rateValue: 6,
        capText: 'NT$20,000／帳單期',
        summary:
          '國外合格航空公司或旅行社。電子帳單、永豐臺外幣帳戶自扣，且月均資產滿 NT$10 萬或達大戶等級。加碼 4% 上限 NT$800。',
        details: ['國外基本 2%＋精選加碼 4%＝6%。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html',
          },
        ],
        calcRule: {
          baseRate: 0.02,
          tiers: [{ bonusRate: 0.04, capSpendTwd: 20000 }],
        },
      },
      {
        tierLabel: '國內消費',
        rateDisplay: '5%',
        rateValue: 5,
        capText: '同上、共用上限',
        summary: '國內合格航空公司或旅行社。同上資格。',
        details: ['國內基本 1%＋精選加碼 4%＝5%，共用 NT$800 加碼上限。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html',
          },
        ],
        calcRule: {
          baseRate: 0.01,
          tiers: [{ bonusRate: 0.04, capSpendTwd: 20000 }],
        },
      },
    ],
  },
  {
    id: 'flight-esun-unicard',
    name: '玉山 Unicard',
    redemption: '玉山 e point，折抵符合資格的消費',
    period: '至 2027-06-30',
    tiers: [
      {
        tierLabel: 'UP 選',
        rateDisplay: '4.5%',
        rateValue: 4.5,
        capText: '約 NT$142,858／月',
        summary:
          '華航、長榮、日本航空、台灣虎航、樂桃、酷航直購。電子帳單＋玉山自扣，UP 選每月 199 點或符合免訂閱資格。指定旅行社以銀行另列通路為準。',
        details: ['基本 1%＋UP 選加碼 3.5%（每月上限 5,000 點）。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
          },
        ],
        calcRule: {
          baseRate: 0.01,
          tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
          monthlyFeeTwd: 199,
        },
      },
      {
        tierLabel: '任意選',
        rateDisplay: '3.5%',
        rateValue: 3.5,
        capText: 'NT$40,000／月',
        summary:
          '同上航空公司，任意選須選入對應指定通路，並符合電子帳單和玉山自扣。',
        details: ['基本 1%＋任意選加碼 2.5%（每月上限 1,000 點）。'],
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
    id: 'flight-taishin-richart',
    name: '台新 Richart 卡',
    redemption: '台新 Point，折抵消費',
    period: '至 2027-12-31',
    tiers: [
      {
        rateDisplay: '3.3%',
        rateValue: 3.3,
        capText: '永久信用額度＋NT$30 萬／帳單期',
        summary:
          'LEVEL2 切玩旅刷。華航、長榮、星宇、台灣虎航、日本航空、樂桃、酷航等 15 家指定航空與外幣；限實體卡／AP／GP／SP／台新 Pay，不含 LINE Pay 等。',
        details: [
          '須於 Richart Life 切換「玩旅刷」並達 LEVEL2，主權益及電子帳單免年費已延至 2027-12-31。',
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
    id: 'flight-first-business',
    name: '一銀商旅卡',
    redemption: '刷卡金',
    period: '至 2027-06-30',
    tiers: [
      {
        rateDisplay: '3%',
        rateValue: 3,
        capText: 'NT$10,000／帳單期',
        summary:
          '個人御璽商旅卡、鈦金商旅卡及雙幣卡適用。航空公司購票須符合指定交易代碼。須登錄，自登錄成功當月起計算、恕不回溯（2027 活動頁未載明名額上限），精選通路共用 NT$300。',
        details: ['需先登錄，精選通路共用每期 NT$300 回饋上限，恕不回溯。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://card.firstbank.com.tw/sites/card/zh_TW/1565698852972',
          },
        ],
        calcRule: {
          baseRate: 0.01,
          tiers: [{ bonusRate: 0.02, capSpendTwd: 10000 }],
        },
      },
    ],
  },
  {
    id: 'flight-fubon-costco',
    name: '富邦 Costco 聯名卡',
    redemption: '好多金，好市多消費折抵',
    period: '至 2027-06-30',
    tiers: [
      {
        rateDisplay: '3%',
        rateValue: 3,
        capText: 'NT$30,000／月',
        summary:
          '華航、長榮、華信、立榮、星宇、國泰、阿聯酋及指定旅行社。每月須登錄，限 50,000 名；2% 加碼與其他適用通路共用每月 600 元好多金。第三方支付排除。',
        details: ['店外一般 1%＋精選旅行加碼 2%（上限 600 元好多金／月）。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://www.fubon.com/banking/Personal/credit_card/all_card/Costco/costco.htm',
          },
        ],
        calcRule: {
          baseRate: 0.01,
          tiers: [{ bonusRate: 0.02, capSpendTwd: 30000 }],
        },
      },
    ],
  },
  {
    id: 'flight-cathay-cube',
    name: '國泰 CUBE 卡',
    redemption: '小樹點',
    period: '至 2027-06-30',
    tiers: [
      {
        rateDisplay: '3%',
        rateValue: 3,
        capText: '交易當日信用額度＋NT$50 萬／月',
        summary:
          '切換趣旅行，限指定航空公司及旅行社。回饋依權益等級和銀行認列通路。',
        details: [
          'LEVEL 2 以上切換「趣旅行」享 3% 小樹點回饋。',
          '2027H1 起 Booking.com 與 Airbnb 已退出趣旅行，國內飯店縮減為指定 10 家。',
        ],
        links: [
          {
            text: '銀行條款',
            href: 'https://www.cathay-cube.com.tw/cathaybk/personal/product/credit-card/cards/cube-list',
          },
        ],
        calcRule: {
          baseRate: 0.003,
          tiers: [{ bonusRate: 0.027, capSpendTwd: 500000 }],
        },
      },
    ],
  },
  {
    id: 'flight-chb-fun',
    name: '彰銀 Visa 商旅御璽 Fun 心卡',
    redemption: '刷卡金',
    period: '至 2027-06-30',
    tiers: [
      {
        rateDisplay: '2.8%',
        rateValue: 2.8,
        capText: '上限 NT$500／月（加碼 2.2% 封頂約 NT$22,727）',
        summary:
          '華航、長榮、星宇、台灣虎航、臺鐵、高鐵等指定交通／飛航通路，當月單筆滿 NT$1,000 且每月登錄限 500 名。',
        details: [
          '2027H1 調降為最高 2.8%（含卡片基本 0.6%＋加碼 2.2%，每月每戶回饋上限 NT$500；若含基本計算則封頂約 NT$17,857，試算暫依 2026 慣例以加碼 2.2% 計算封頂約 NT$22,727）。',
        ],
        links: [
          {
            text: '銀行條款',
            href: 'https://www.bankchb.com/frontend/bonusDetail.jsp?id=3858',
          },
        ],
        calcRule: {
          baseRate: 0.006,
          tiers: [{ bonusRate: 0.022, capSpendTwd: 22727 }],
        },
      },
    ],
  },
];

export const LOUNGE_CARDS: LoungeCardItem[] = [
  {
    id: 'lounge-kumamon',
    name: '玉山熊本熊卡 JCB 晶緻版',
    url: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/kumamon_card',
    annualFee: '首年免年費。次年符合電子帳單、自扣或任一筆合格消費可免。',
    taiwanOutbound: '台灣去程不適用此禮遇',
    taiwanOutboundEligible: false,
    japanReturn: '本人最多 6 次，限 JCB 指定日本機場貴賓室。',
    freeCondition: '須持 JCB 晶緻版實體卡及同名登機證。這項禮遇免刷機票。',
    validity: '2027-03-31',
  },
  {
    id: 'lounge-fubon-j',
    name: '台北富邦 J 卡 JCB 晶緻版',
    url: 'https://www.tw.jcb/zh-tw/consumers/platinum/airport-lounge/',
    annualFee: '免年費條件依發卡行公告',
    taiwanOutbound: '台灣去程不適用此禮遇',
    taiwanOutboundEligible: false,
    japanReturn: '本人最多 6 次，限 JCB 指定日本機場貴賓室。',
    freeCondition: '須持 JCB 晶緻版實體卡及同名登機證。這項禮遇免刷機票。',
    validity: '2027-03-31',
  },
  {
    id: 'lounge-taishin-j',
    name: '台新 Richart 卡 JCB 晶緻版',
    url: 'https://www.tw.jcb/zh-tw/consumers/platinum/airport-lounge/',
    annualFee: '免年費條件依發卡行公告',
    taiwanOutbound: '台灣去程不適用此禮遇',
    taiwanOutboundEligible: false,
    japanReturn: '本人最多 6 次，限 JCB 指定日本機場貴賓室。',
    freeCondition: '須持 JCB 晶緻版實體卡及同名登機證。這項禮遇免刷機票。',
    validity: '2027-03-31',
  },
  {
    id: 'lounge-sinopac-j',
    name: '永豐現金回饋 J 卡 JCB 晶緻版',
    url: 'https://www.tw.jcb/zh-tw/consumers/platinum/airport-lounge/',
    annualFee: '免年費條件依發卡行公告',
    taiwanOutbound: '台灣去程不適用此禮遇',
    taiwanOutboundEligible: false,
    japanReturn: '本人最多 6 次，限 JCB 指定日本機場貴賓室。',
    freeCondition: '須持 JCB 晶緻版實體卡及同名登機證。這項禮遇免刷機票。',
    validity: '2027-03-31',
  },
  {
    id: 'lounge-hsbc-sig',
    name: '滙豐旅人御璽卡',
    url: 'https://www.hsbc.com.tw/credit-cards/benefits/lounge-services/',
    annualFee: 'NT$2,500／年',
    taiwanOutbound: '本人可用合作機場貴賓室',
    taiwanOutboundEligible: true,
    japanReturn: '本人可用合作機場貴賓室，與去程共用 2 次／權益年。',
    freeCondition:
      '限正卡本人。刷國際機票全額或國外團費至少 80%；一般須提前 5 個工作天預約，連假須提前 7 個工作天。機場及航廈依合作名單。',
    validity: '2027-06-30',
  },
  {
    id: 'lounge-hsbc-inf',
    name: '滙豐旅人無限卡',
    url: 'https://www.hsbc.com.tw/credit-cards/benefits/lounge-services/',
    annualFee: 'NT$8,000／年',
    taiwanOutbound: '本人可用合作機場貴賓室',
    taiwanOutboundEligible: true,
    japanReturn: '本人可用合作機場貴賓室，與去程共用 8 次／權益年。',
    freeCondition:
      '限正卡本人。刷國際機票全額或國外團費至少 80%；一般須提前 5 個工作天預約，連假須提前 7 個工作天。機場及航廈依合作名單。',
    validity: '2027-06-30',
  },
  {
    id: 'lounge-esun-starlux',
    name: '玉山星宇航空商務鈦金卡',
    url: 'https://www.esunbank.com/zh-tw/personal/credit-card/benefit/vip-room',
    annualFee: 'NT$1,200／年',
    taiwanOutbound: '僅含臺灣機場指定餐廳（不含臺灣機場貴賓室）',
    taiwanOutboundEligible: true,
    japanReturn: '本人達標可用 U.First 海外貴賓室／餐廳或臺灣機場餐廳，全年限 2 次（每日限 1 次）。',
    freeCondition:
      '須至少 1 個工作天前於玉山 Wallet 申請 U.First 電子卡。60 天內同卡消費滿 NT$30,000 且含國際機票／國外團費，或 180 天內一般消費滿 NT$20 萬。',
    validity: '2027-12-31',
  },
];

export const JAPAN_SPEND_CARDS: OverseasCardItem[] = [
  {
    id: 'jp-kumamon-designated',
    name: '玉山熊本熊卡',
    subLabel: '日本指定商店',
    paymentTags: ['jpy-card'],
    netRateDisplay: '淨回饋 7%',
    netRateSubText: '回饋 8.5% · 手續費 1.5%',
    netRateValue: 7,
    capText: '約 NT$6,667／帳單期',
    redemption: '現金折抵',
    conditionSummary:
      '日圓刷卡。限合格日本指定商店，須登錄（活動期間僅需登錄 1 次）。日本一般 2.5%＋指定店 6%，加碼上限 NT$400／帳單期（與日本 PayPay、韓國、台灣指定商店共用）。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/kumamon_card',
      },
    ],
    period: '2027-03-31',
    calcRule: {
      baseRate: 0.01, // 2.5% - 1.5%
      tiers: [{ bonusRate: 0.06, capSpendTwd: 6667 }],
      note: '淨回饋計入 1.5% 海外手續費（一般 1% 淨回饋無上限＋指定 6% 上限 NT$400，逐筆無條件捨去）',
    },
  },
  {
    id: 'jp-kumamon-paypay',
    name: '玉山熊本熊卡',
    subLabel: 'PayPay 掃碼',
    paymentTags: ['paypay'],
    netRateDisplay: '淨回饋 6%',
    netRateSubText: '回饋 6% · 手續費 0%',
    netRateValue: 6,
    capText: '約 NT$6,667／帳單期',
    redemption: '現金折抵',
    conditionSummary:
      'PayPay。玉山 Wallet 綁卡掃 PayPay，臺幣扣款，免收 1.5% 海外手續費。需登錄 1 次，與台日韓指定商店共用 NT$400／帳單期上限；不享日本一般 2.5% 或台灣 0.5%。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/kumamon_card',
      },
    ],
    period: '2027-03-31',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.06, capSpendTwd: 6667 }],
    },
  },
  {
    id: 'jp-sinopac-dual',
    name: '永豐幣倍卡',
    paymentTags: ['jpy-card'],
    netRateDisplay: '淨回饋 4.5%',
    netRateSubText: '回饋 6% · 手續費 1.5%',
    netRateValue: 4.5,
    capText: 'NT$20,000／帳單期',
    redemption: '現金回饋',
    conditionSummary:
      '日圓刷卡。日本實體外幣交易。指定帳戶自扣及電子帳單，並達月均資產 NT$10 萬或大戶資格。精選通路共用上限。',
    links: [
      {
        text: '銀行條款',
        href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: 0.005, // 2% - 1.5%
      tiers: [{ bonusRate: 0.04, capSpendTwd: 20000 }],
    },
  },
  {
    id: 'jp-unicard-up',
    name: '玉山 Unicard UP 選',
    paymentTags: ['jpy-card'],
    netRateDisplay: '淨回饋 3%',
    netRateSubText: '回饋 4.5% · 手續費 1.5%',
    netRateValue: 3,
    capText: '約 NT$142,858／月',
    redemption: '玉山 e point',
    conditionSummary:
      '日圓刷卡。日本實體店用實體卡或 Apple Pay 感應，並以日圓結帳。須電子帳單及玉山自扣，另需每月 199 點或符合免訂閱條件。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: -0.005, // 1% - 1.5%
      tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
      monthlyFeeTwd: 199,
      note: '已扣 1.5% 手續費與每月 199 點訂閱成本（若達免訂閱門檻可再省 199）',
    },
  },
  {
    id: 'jp-unicard-any',
    name: '玉山 Unicard 任意選',
    paymentTags: ['jpy-card'],
    netRateDisplay: '淨回饋 2%',
    netRateSubText: '回饋 3.5% · 手續費 1.5%',
    netRateValue: 2,
    capText: 'NT$40,000／月',
    redemption: '玉山 e point',
    conditionSummary:
      '日圓刷卡。任意選須選入「日本」。日本實體店用實體卡或 Apple Pay 感應，並以日圓結帳。須電子帳單及玉山自扣。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: -0.005, // 1% - 1.5%
      tiers: [{ bonusRate: 0.025, capSpendTwd: 40000 }],
    },
  },
  {
    id: 'jp-taishin-richart',
    name: '台新 Richart 卡',
    paymentTags: ['jpy-card'],
    netRateDisplay: '淨回饋 1.8%',
    netRateSubText: '回饋 3.3% · 手續費 1.5%',
    netRateValue: 1.8,
    capText: '永久信用額度＋NT$30 萬／帳單期',
    redemption: '台新 Point',
    conditionSummary: '日圓刷卡。切換玩旅刷並達 LEVEL2，限合格海外消費。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
      },
    ],
    period: '2027-12-31',
    calcRule: {
      baseRate: -0.012, // 0.3% - 1.5%
      tiers: [{ bonusRate: 0.03, capSpendTwd: 300000 }],
    },
  },
  {
    id: 'jp-kumamon-general',
    name: '玉山熊本熊卡',
    subLabel: '日本一般消費',
    paymentTags: ['jpy-card'],
    netRateDisplay: '淨回饋 1%',
    netRateSubText: '回饋 2.5% · 手續費 1.5%',
    netRateValue: 1,
    capText: '無上限',
    redemption: '現金折抵',
    conditionSummary: '日圓刷卡。合格日本一般日圓交易。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/kumamon_card',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: 0.01,
    },
  },
  {
    id: 'jp-unicard-paypay',
    name: '玉山 Unicard',
    subLabel: 'PayPay 掃碼',
    paymentTags: ['paypay'],
    netRateDisplay: '淨回饋 0%',
    netRateSubText: '回饋 0% · 手續費 0%',
    netRateValue: 0,
    capText: '—',
    redemption: '—',
    conditionSummary:
      'PayPay。玉山 Wallet 綁卡掃 PayPay，以新臺幣及 Wallet 顯示匯率扣款。依目前官方活動免收海外交易手續費，無基本及指定通路回饋。',
    links: [
      {
        text: '玉山 Wallet 公告',
        href: 'https://event.esunbank.com.tw/credit/1120928j_paypay/index.html',
      },
    ],
    period: '依玉山 Wallet 公告',
    calcRule: {
      baseRate: 0,
    },
  },
];

export const KOREA_SPEND_CARDS: OverseasCardItem[] = [
  {
    id: 'kr-ctbc-uniopen',
    name: '中信 uniopen 聯名卡',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 4.5%',
    netRateSubText: '回饋 6% · 手續費 1.5%',
    netRateValue: 4.5,
    capText: 'NT$13,333／月',
    redemption: 'OPENPOINT',
    conditionSummary:
      '韓元刷卡。韓國實體店韓元交易，實體卡或 Apple Pay 等感應。免切換、免領券。國外一般 2%＋國外實體 1%（無上限）＋國外實體加碼 3%（上限 400 點／月）；另星巴克／Olive Young／新羅免稅等海外精選再加碼。',
    links: [
      {
        text: '銀行條款',
        href: 'https://mkt.ctbcbank.com/long/creditcard/N2025052600033_01/index.html',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: 0.015, // 3% - 1.5%
      tiers: [{ bonusRate: 0.03, capSpendTwd: 13333 }],
    },
  },
  {
    id: 'kr-sinopac-dual',
    name: '永豐幣倍卡',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 4.5%',
    netRateSubText: '回饋 6% · 手續費 1.5%',
    netRateValue: 4.5,
    capText: 'NT$20,000／帳單期',
    redemption: '現金回饋',
    conditionSummary:
      '韓元刷卡。韓國實體外幣消費。電子帳單、永豐臺外幣帳戶自扣，月均資產滿 NT$10 萬或達大戶等級。4% 加碼上限 NT$800。',
    links: [
      {
        text: '銀行條款',
        href: 'https://bank.sinopac.com/sinopacBT/personal/credit-card/introduction/bankcard/dual-currency-card.html',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: 0.005, // 2% - 1.5%
      tiers: [{ bonusRate: 0.04, capSpendTwd: 20000 }],
    },
  },
  {
    id: 'kr-fubon-j-reg',
    name: '台北富邦 J 卡｜登錄加碼',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 4.5%',
    netRateSubText: '回饋 6% · 手續費 1.5%',
    netRateValue: 4.5,
    capText: '約 NT$33,334／季',
    redemption: '現金或 LINE POINTS',
    conditionSummary:
      '韓元刷卡。韓國實體交易單筆滿 NT$1,000，須成功登錄，每季限量 6 萬名。額外 3% 加碼上限 NT$1,000／季。（⏳ 2027-01-01 官網尚未公告 2027 日韓泰新制，暫保留 2026Q4 紀錄供參考）',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.fubon.com/banking/personal/credit_card/all_card/omiyage/omiyage.htm',
      },
    ],
    period: '2026-12-31（2027 新制待公告）',
    calcRule: {
      baseRate: 0.015, // 3% - 1.5%
      tiers: [{ bonusRate: 0.03, capSpendTwd: 33334 }],
    },
  },
  {
    id: 'kr-dbs-eco',
    name: '星展 eco 永續極簡卡',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 3.5%',
    netRateSubText: '回饋 5% · 手續費 1.5%',
    netRateValue: 3.5,
    capText: 'NT$15,000／帳單期',
    redemption: '現金紅利',
    conditionSummary:
      '韓元刷卡。韓國實體店，可用實體卡、Apple Pay 或 Samsung Pay。帳單須有海外交易手續費。4% 加碼與指定地區共用 NT$600／期。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.dbs.com.tw/personal-zh/cards/dbs-credit-cards/eco-ez',
      },
    ],
    period: '2027-12-31',
    calcRule: {
      baseRate: -0.005, // 1% - 1.5%
      tiers: [{ bonusRate: 0.04, capSpendTwd: 15000 }],
    },
  },
  {
    id: 'kr-unicard-up',
    name: '玉山 Unicard UP 選',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 3%',
    netRateSubText: '回饋 4.5% · 手續費 1.5%',
    netRateValue: 3,
    capText: '約 NT$142,858／月',
    redemption: '玉山 e point',
    conditionSummary:
      '韓元刷卡。韓國實體韓元付款，含 Apple Pay 感應。電子帳單、玉山自扣，另需每月 199 點或符合免訂閱條件。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: -0.005,
      tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
      monthlyFeeTwd: 199,
    },
  },
  {
    id: 'kr-unicard-any',
    name: '玉山 Unicard 任意選',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 2%',
    netRateSubText: '回饋 3.5% · 手續費 1.5%',
    netRateValue: 2,
    capText: 'NT$40,000／月',
    redemption: '玉山 e point',
    conditionSummary:
      '韓元刷卡。選入「韓國」，實體卡或 Apple Pay 感應刷韓元。須電子帳單及玉山自扣，與其他指定通路共用上限。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: -0.005,
      tiers: [{ bonusRate: 0.025, capSpendTwd: 40000 }],
    },
  },
  {
    id: 'kr-taishin-jkopay',
    name: '台新街口聯名卡',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 2%',
    netRateSubText: '回饋 3.5% · 手續費 1.5%',
    netRateValue: 2,
    capText: 'NT$400,000／月',
    redemption: '街口幣',
    conditionSummary:
      '韓元刷卡。韓元或交易國別為韓國，實體卡及 Apple Pay 均可符合；精選通路加碼 2.5% 共用 10,000 街口幣／月。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg038/card001/',
      },
    ],
    period: '2027-06-30',
    calcRule: {
      baseRate: -0.005, // 1% - 1.5%
      tiers: [{ bonusRate: 0.025, capSpendTwd: 400000 }],
    },
  },
  {
    id: 'kr-taishin-richart',
    name: '台新 Richart 卡',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 1.8%',
    netRateSubText: '回饋 3.3% · 手續費 1.5%',
    netRateValue: 1.8,
    capText: '永久信用額度＋NT$30 萬／帳單期',
    redemption: '台新 Point',
    conditionSummary: '韓元刷卡。切換玩旅刷並達 LEVEL2，限合格海外消費。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.taishinbank.com.tw/TSB/personal/credit/intro/overview/cg047/card001/',
      },
    ],
    period: '2027-12-31',
    calcRule: {
      baseRate: -0.012,
      tiers: [{ bonusRate: 0.03, capSpendTwd: 300000 }],
    },
  },
  {
    id: 'kr-fubon-j-base',
    name: '台北富邦 J 卡｜免登錄',
    paymentTags: ['krw-card'],
    netRateDisplay: '淨回饋 1.5%',
    netRateSubText: '回饋 3% · 手續費 1.5%',
    netRateValue: 1.5,
    capText: '無上限',
    redemption: '現金或 LINE POINTS',
    conditionSummary:
      '韓元刷卡。合格韓國地區消費。這一級距免活動登錄。（⏳ 2027-01-01 官網尚未公告 2027 日韓泰新制，暫保留 2026Q4 紀錄供參考）',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.fubon.com/banking/personal/credit_card/all_card/omiyage/omiyage.htm',
      },
    ],
    period: '2026-12-31（2027 新制待公告）',
    calcRule: {
      baseRate: 0.015,
    },
  },
];

export const KOREA_MOBILE_PAY_ITEMS: KoreaMobilePayItem[] = [
  {
    id: 'kr-qr-ctbc-linepay',
    name: '中信 LINE Pay Visa 卡',
    providerTag: 'line',
    rateDisplay: '最高 25%',
    rateSubText: '未扣發卡行手續費',
    rateValue: 25,
    capText: '約 NT$2,000／月（待核實）',
    redemption: 'LINE POINTS',
    summary:
      'LINE Pay。2027/1/1–3/31 指定吃喝補給店 Visa 版合計最高 25%（5%＋10%＋10% 中信 LP／賴點／DAWAY；台新卡 8%）；另 GS25 專檔 2027/1/1–2/28 最高 30%。須同意行銷資訊提供政策。⏳ 官網活動注意事項折疊區塊未能讀取，各加碼單帳號月上限與總池待核實。',
    links: [
      {
        text: '活動條款',
        href: 'https://web-tw-pay.line.me/cms/event/template1.3/d8c6595a-5a73-438d-98d4-375ef1a11f73',
      },
    ],
    period: '2027-03-31',
    calcRule: {
      baseRate: 0.028,
      tiers: [{ bonusRate: 0.222, capSpendTwd: 2000 }],
    },
  },
  {
    id: 'kr-qr-easywallet',
    name: '悠遊付錢包／連結銀行帳戶',
    providerTag: 'easywallet',
    rateDisplay: '淨回饋 18.5%',
    rateSubText: '回饋 18.5% · 手續費 0%',
    rateValue: 18.5,
    capText: '約 NT$3,243／月',
    redemption: '悠遊付回饋金',
    summary:
      '悠遊付錢包／銀行帳戶（不適用信用卡）。限韓國 TWQR 特約店家（Paybooc），每筆 18.5% 悠遊付回饋金＋免 1.5% 海外手續費合併最高 20%。每會員每月上限 NT$600（總上限：1 月 13 萬／2 月 15.5 萬／3 月 13 萬）；另贈樂天免稅店 $100 現金回饋券（2,000 張／月）。',
    links: [
      {
        text: '活動條款',
        href: 'https://www.easycard.com.tw/offer?cls=1506473490,1506473503,1508721809,&id=1797240484',
      },
    ],
    period: '2027-03-31',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.185, capSpendTwd: 3243 }],
    },
  },
  {
    id: 'kr-qr-visa-linepay',
    name: '台灣發行的合格 Visa 信用卡',
    providerTag: 'line',
    rateDisplay: '最高 15%',
    rateSubText: '未扣發卡行手續費',
    rateValue: 15,
    capText: '約 NT$2,000／月（待核實）',
    redemption: 'LINE POINTS',
    summary:
      'LINE Pay。2027/1/1–3/31 指定吃喝補給店活動 5%＋Visa 加碼 10%。須同意行銷資訊提供政策，未計入各發卡行回饋。⏳ 官網活動注意事項折疊區塊未能讀取，各加碼單帳號月上限與總池待核實。',
    links: [
      {
        text: '活動條款',
        href: 'https://web-tw-pay.line.me/cms/event/template1.3/d8c6595a-5a73-438d-98d4-375ef1a11f73',
      },
    ],
    period: '2027-03-31',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.15, capSpendTwd: 2000 }],
    },
  },
  {
    id: 'kr-qr-pxpay-bank',
    name: '全支付＋國泰世華／將來銀行帳戶',
    providerTag: 'pxpay',
    rateDisplay: '淨回饋 8.5%',
    rateSubText: '回饋 8.5% · 手續費 0%',
    rateValue: 8.5,
    capText: '銀行加碼 NT$2,000／週',
    redemption: '全點',
    summary:
      '全支付。限韓國 ZeroPay／HIVEX 合作店。國泰世華帳戶 +5% 官網載明至 2027-01-02；⏳ 將來銀行延長與 2027 韓國基礎回饋分頁因 JS 限制未能讀取，待核實。',
    links: [
      {
        text: '活動條款',
        href: 'https://marketing.pxpayplus.com/pxplus_marketing_page/KoreaEvent',
      },
    ],
    period: '2027-01-02（明日屆滿，韓國分頁待核實）',
    calcRule: {
      baseRate: 0,
      tiers: [
        { bonusRate: 0.035, capSpendTwd: 28572 },
        { bonusRate: 0.05, capSpendTwd: 2000 },
      ],
    },
  },
  {
    id: 'kr-qr-pxpay-10k',
    name: '全支付＋銀行帳戶（單筆滿萬）',
    providerTag: 'pxpay',
    rateDisplay: '淨回饋 8.5%',
    rateSubText: '回饋 8.5% · 手續費 0%',
    rateValue: 8.5,
    capText: '單筆 NT$10,000 達 850 全點',
    redemption: '全點',
    summary:
      '全支付。限韓國 ZeroPay／HIVEX 合作店。單筆折合滿 NT$10,000，享 3.5%＋5%，與一般回饋共用每月 1,000 全點。⏳ 2027 韓國分頁 JS 未能讀取，待核實是否續辦。',
    links: [
      {
        text: '活動條款',
        href: 'https://marketing.pxpayplus.com/pxplus_marketing_page/KoreaEvent',
      },
    ],
    period: '2026-12-31（2027 待核實）',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.085, capSpendTwd: 11765 }],
    },
  },
  {
    id: 'kr-qr-pxpay-general',
    name: '全支付＋銀行帳戶（一般消費）',
    providerTag: 'pxpay',
    rateDisplay: '淨回饋 3.5%',
    rateSubText: '回饋 3.5% · 手續費 0%',
    rateValue: 3.5,
    capText: 'NT$10,000／筆，約 NT$28,572／月',
    redemption: '全點',
    summary:
      '全支付。限韓國 ZeroPay／HIVEX 合作店。每筆上限 350 全點，每月上限 1,000 全點，與滿萬方案共用。⏳ 2027 韓國分頁 JS 未能讀取，待核實是否續辦。',
    links: [
      {
        text: '活動條款',
        href: 'https://marketing.pxpayplus.com/pxplus_marketing_page/KoreaEvent',
      },
    ],
    period: '2026-12-31（2027 待核實）',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.035, capSpendTwd: 28572 }],
    },
  },
];

export const KOREA_JKOPAY_NOTE =
  '街口支付：台新街口聯名卡的韓國消費回饋已列在刷卡榜。街口 App 韓境掃碼高回饋尚未查到可核對的官方條款。';
