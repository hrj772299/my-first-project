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
    period: '至 2026-12-31',
    tiers: [
      {
        rateDisplay: '7%',
        rateValue: 7,
        capText: '約 NT$46,154／每波',
        summary:
          '第二波消費期間 10/1–12/31，須於 12/22 16:00–12/24 23:59 登錄，限 10,000 名。指定航空含長榮、華航、星宇、台灣虎航、亞洲航空、國泰，另有指定旅行社。6.5% 加碼上限 3,000 蝦幣，共用於全活動通路。',
        details: [
          '基本 0.5% 無上限，第二波活動加碼 6.5%（上限 3,000 蝦幣／波），合計最高 7%。',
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
    period: '至 2026-12-31',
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
            href: 'https://dawho.tw/hot/2026h2dawhoplus/',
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
            href: 'https://dawho.tw/hot/2026h2dawhoplus/',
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
    period: '至 2026-12-31',
    tiers: [
      {
        rateDisplay: '6%',
        rateValue: 6,
        capText: 'NT$5,000／月',
        summary:
          '航空交易及指定旅行社。六大場景合計最高 NT$300／月，滿額後 1%。跨兩個以上指定場景且月累積滿 NT$10,000 另贈 NT$750，每月一次、活動期間最多三次。',
        details: ['6% 回饋（含基本 1%＋加碼 5%，加碼上限 NT$250～300／月）。'],
        links: [
          {
            text: '銀行條款',
            href: 'https://activity.ubot.com.tw/MWorldcard/index.htm',
          },
        ],
        calcRule: {
          baseRate: 0.01,
          tiers: [{ bonusRate: 0.05, capSpendTwd: 5000 }],
        },
      },
    ],
  },
  {
    id: 'flight-sinopac-dual',
    name: '永豐幣倍卡',
    redemption: '現金回饋',
    period: '至 2026-12-31',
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
    id: 'flight-chb-fun',
    name: '彰銀 Visa 商旅御璽 Fun 心卡',
    redemption: '刷卡金',
    period: '至 2026-12-31',
    tiers: [
      {
        rateDisplay: '5%',
        rateValue: 5,
        capText: '約 NT$11,364／月',
        summary:
          '華航、長榮、星宇、台灣虎航臨櫃或官網直刷（排除 LINE Pay、街口等行動／第三方支付）。當月單筆滿 NT$2,000 且每月登錄限 500 名。',
        details: [
          '基本 0.6%＋加碼 4.4%；官網 Note 3 與範例 2 明訂加碼上限 NT$500／月（5% 封頂約 NT$11,364），僅列 Visa 商旅御璽 Fun 心卡。',
        ],
        links: [
          {
            text: '銀行條款',
            href: 'https://www.bankchb.com/frontend/bonusDetail.jsp?id=3403',
          },
        ],
        calcRule: {
          baseRate: 0.006,
          tiers: [{ bonusRate: 0.044, capSpendTwd: 11364 }],
        },
      },
    ],
  },
  {
    id: 'flight-esun-unicard',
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
          '華航、長榮、日本航空、台灣虎航、樂桃、酷航直購。電子帳單＋玉山自扣，UP 選每月 149 點或符合免訂閱資格。指定旅行社以銀行另列通路為準。',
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
          monthlyFeeTwd: 149,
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
    period: '至 2026-12-31',
    tiers: [
      {
        rateDisplay: '3%',
        rateValue: 3,
        capText: 'NT$10,000／帳單期',
        summary:
          '個人御璽商旅卡、鈦金商旅卡及雙幣卡適用。航空公司購票須符合指定交易代碼。須登錄，限 15,000 名，自登錄成功當月起計算，精選通路共用 NT$300。',
        details: ['需先登錄，精選通路共用每月 NT$300 回饋上限。'],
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
    period: '至 2026-12-31',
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
    period: '至 2026-12-31',
    tiers: [
      {
        rateDisplay: '3%',
        rateValue: 3,
        capText: '交易當日信用額度＋NT$50 萬／月',
        summary:
          '切換趣旅行，限指定航空公司及旅行社。回饋依權益等級和銀行認列通路。',
        details: ['LEVEL 2 以上切換「趣旅行」享 3% 小樹點回饋。'],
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
    validity: '2026-12-31',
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
    capText: '約 NT$8,334／帳單期',
    redemption: '現金折抵',
    conditionSummary:
      '日圓刷卡。限合格日本指定商店，須登錄。日本一般 2.5%＋指定店 6%，加碼上限 NT$500／帳單期。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/kumamon_card',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: 0.01, // 2.5% - 1.5%
      tiers: [{ bonusRate: 0.06, capSpendTwd: 8334 }],
      note: '淨回饋計入 1.5% 海外手續費（一般 1% 淨回饋無上限＋指定 6% 上限 NT$500）',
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
    period: '2026-12-31',
    calcRule: {
      baseRate: 0.005, // 2% - 1.5%
      tiers: [{ bonusRate: 0.04, capSpendTwd: 20000 }],
    },
  },
  {
    id: 'jp-kumamon-paypay',
    name: '玉山熊本熊卡',
    subLabel: 'PayPay 掃碼',
    paymentTags: ['paypay'],
    netRateDisplay: '淨回饋 3.5%',
    netRateSubText: '回饋 3.5% · 手續費 0%',
    netRateValue: 3.5,
    capText: '約 NT$2,858／季',
    redemption: '現金折抵',
    conditionSummary:
      'PayPay。玉山 Wallet 綁卡掃 PayPay，臺幣扣款，每季最多 NT$100。廣告的 5% 含免收 1.5% 手續費。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/kumamon_card',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.035, capSpendTwd: 2858 }],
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
      '日圓刷卡。日本實體店用實體卡或 Apple Pay 感應，並以日圓結帳。須電子帳單及玉山自扣，另需每月 149 點或符合免訂閱條件。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: -0.005, // 1% - 1.5%
      tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
      monthlyFeeTwd: 149,
      note: '已扣 1.5% 手續費與每月 149 點訂閱成本（若達免訂閱門檻可再省 149）',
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
    period: '2026-12-31',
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
    period: '2026-12-31',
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
    netRateDisplay: '淨回饋 9.5%',
    netRateSubText: '回饋 11% · 手續費 1.5%',
    netRateValue: 9.5,
    capText: 'NT$6,250／月',
    redemption: 'OPENPOINT',
    conditionSummary:
      '韓元刷卡。韓國實體店韓元交易，實體卡或 Apple Pay 等感應。免登錄、免領券。3% 國外實體回饋＋8% 加碼（500 點／月）。',
    links: [
      {
        text: '銀行條款',
        href: 'https://mkt.ctbcbank.com/long/creditcard/N2025052600033_01/index.html',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: 0.015, // 3% - 1.5%
      tiers: [{ bonusRate: 0.08, capSpendTwd: 6250 }],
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
    period: '2026-12-31',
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
      '韓元刷卡。韓國實體交易單筆滿 NT$1,000，須成功登錄，每季限量 6 萬名。額外 3% 加碼上限 NT$1,000／季。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.fubon.com/banking/personal/credit_card/all_card/omiyage/omiyage.htm',
      },
    ],
    period: '2026-12-31',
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
    period: '2026-12-31',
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
      '韓元刷卡。韓國實體韓元付款，含 Apple Pay 感應。電子帳單、玉山自扣，另需每月 149 點或符合免訂閱條件。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.esunbank.com/zh-tw/personal/credit-card/intro/bank-card/unicard',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: -0.005,
      tiers: [{ bonusRate: 0.035, capSpendTwd: 142857 }],
      monthlyFeeTwd: 149,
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
    period: '2026-12-31',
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
    conditionSummary: '韓元刷卡。合格韓國地區消費。這一級距免活動登錄。',
    links: [
      {
        text: '銀行條款',
        href: 'https://www.fubon.com/banking/personal/credit_card/all_card/omiyage/omiyage.htm',
      },
    ],
    period: '2026-12-31',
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
    capText: '約 NT$2,000／月',
    redemption: 'LINE POINTS',
    summary:
      'LINE Pay。指定吃喝補給店 Visa 版合計 25%（5%＋10%＋10%，額外 7.2% 上限 144 點）；JCB 版僅吃喝 15%（無 Visa 10%）且排除旅遊購物 8%。須同意行銷資訊提供政策，台新卡加碼已於 2026/11/15 結束。',
    links: [
      {
        text: '活動條款',
        href: 'https://web-tw-pay.line.me/cms/event/template1.3/d51d21d6-a185-4b3e-90b5-c22310f98f33',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: 0.028,
      tiers: [{ bonusRate: 0.222, capSpendTwd: 2000 }],
    },
  },
  {
    id: 'kr-qr-visa-linepay',
    name: '台灣發行的合格 Visa 信用卡',
    providerTag: 'line',
    rateDisplay: '最高 15%',
    rateSubText: '未扣發卡行手續費',
    rateValue: 15,
    capText: '約 NT$2,000／月',
    redemption: 'LINE POINTS',
    summary:
      'LINE Pay。指定吃喝補給店。活動 5%（100 點）＋Visa 加碼 10%（200 點）。須同意行銷資訊提供政策。各加碼有總量限制，額滿即停；未計入各發卡行回饋。',
    links: [
      {
        text: '活動條款',
        href: 'https://web-tw-pay.line.me/cms/event/template1.3/d51d21d6-a185-4b3e-90b5-c22310f98f33',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.15, capSpendTwd: 2000 }],
    },
  },
  {
    id: 'kr-qr-easywallet',
    name: '悠遊付錢包／連結銀行帳戶',
    providerTag: 'easywallet',
    rateDisplay: '淨回饋 10.5%',
    rateSubText: '回饋 10.5% · 手續費 0%',
    rateValue: 10.5,
    capText: '約 NT$5,714／階段',
    redemption: '悠遊付回饋金',
    summary:
      '悠遊付錢包／銀行帳戶（不適用信用卡）。限韓國 TWQR 特約店家（對店員說 Paybooc），免 1.5% 費實領最高 12%；12 月拆 12/1–12/23 與 12/24–12/31 兩階段，每會員每階段上限 NT$600（全月最高 NT$1,200）。',
    links: [
      {
        text: '活動條款',
        href: 'https://www.easycard.com.tw/offer?cls=1506473490,1506473503,1508721809,&id=1786529493',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.105, capSpendTwd: 5715 }],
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
      '全支付。限韓國 ZeroPay／HIVEX 合作店。3.5% 一般回饋＋5% 銀行加碼（國泰／將來帳戶週加碼延至 2027-01-03，每週上限 100 全點），另有總量限制，消費前確認 App 額滿公告。',
    links: [
      {
        text: '活動條款',
        href: 'https://marketing.pxpayplus.com/pxplus_marketing_page/KoreaEvent',
      },
    ],
    period: '2027-01-03',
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
      '全支付。限韓國 ZeroPay／HIVEX 合作店。單筆折合滿 NT$10,000，享 3.5%＋5%，與一般回饋共用每月 1,000 全點。指定銀行付款加碼另計。',
    links: [
      {
        text: '活動條款',
        href: 'https://marketing.pxpayplus.com/pxplus_marketing_page/KoreaEvent',
      },
    ],
    period: '2026-12-31',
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
      '全支付。限韓國 ZeroPay／HIVEX 合作店。每筆上限 350 全點，每月上限 1,000 全點，與滿萬方案共用。',
    links: [
      {
        text: '活動條款',
        href: 'https://marketing.pxpayplus.com/pxplus_marketing_page/KoreaEvent',
      },
    ],
    period: '2026-12-31',
    calcRule: {
      baseRate: 0,
      tiers: [{ bonusRate: 0.035, capSpendTwd: 28572 }],
    },
  },
];

export const KOREA_JKOPAY_NOTE =
  '街口支付：台新街口聯名卡的韓國消費回饋已列在刷卡榜。街口 App 韓境掃碼高回饋尚未查到可核對的官方條款。';
