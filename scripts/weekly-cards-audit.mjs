import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DEPOSIT_AUDIT_ROWS, DEPOSIT_SCHEMES } from '../src/data/cards/deposits.ts';
import {
  DOMESTIC_GUIDE_ACCORDIONS,
  DOMESTIC_UNIVERSAL_SECTIONS,
} from '../src/data/cards/domestic.ts';
import { SOURCE_GROUPS } from '../src/data/cards/sources.ts';
import {
  FLIGHT_CARDS,
  JAPAN_SPEND_CARDS,
  KOREA_MOBILE_PAY_ITEMS,
  KOREA_SPEND_CARDS,
  LOUNGE_CARDS,
} from '../src/data/cards/travel.ts';

const DEFAULT_ROOT_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
);

export function getTaipeiTodayIso(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function extractLatestIsoDate(text) {
  if (!text || typeof text !== 'string') {
    return null;
  }

  const matches = text.matchAll(/\b(20\d{2})[-/](\d{1,2})[-/](\d{1,2})\b/g);
  let latest = null;

  for (const match of matches) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const probe = new Date(Date.UTC(year, month - 1, day));

    if (
      probe.getUTCFullYear() !== year ||
      probe.getUTCMonth() + 1 !== month ||
      probe.getUTCDate() !== day
    ) {
      continue;
    }

    const iso = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (latest === null || iso > latest) {
      latest = iso;
    }
  }

  return latest;
}

function addDaysIso(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  const year = String(dt.getUTCFullYear()).padStart(4, '0');
  const month = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dt.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function classifyExpiries(records, todayIso, windowDays = 14) {
  const cutoffIso = addDaysIso(todayIso, windowDays);
  const seen = new Set();
  const expired = [];
  const expiringSoon = [];

  for (const record of records) {
    const endDate = extractLatestIsoDate(record.rawDateText);
    if (!endDate) {
      continue;
    }

    const dedupeKey = `${record.section}::${record.name}::${endDate}`;
    if (seen.has(dedupeKey)) {
      continue;
    }
    seen.add(dedupeKey);

    const entry = {
      section: record.section,
      name: record.name,
      endDate,
      rawDateText: record.rawDateText,
    };

    if (endDate < todayIso) {
      expired.push(entry);
    } else if (endDate <= cutoffIso) {
      expiringSoon.push(entry);
    }
  }

  const byDateThenName = (a, b) =>
    a.endDate.localeCompare(b.endDate) ||
    a.section.localeCompare(b.section, 'zh-Hant') ||
    a.name.localeCompare(b.name, 'zh-Hant');

  expired.sort(byDateThenName);
  expiringSoon.sort(byDateThenName);

  return { expired, expiringSoon };
}

function addHttpUrl(set, href) {
  if (typeof href !== 'string') {
    return;
  }
  const trimmed = href.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    set.add(trimmed);
  }
}

export async function collectAuditSnapshot({
  todayIso = getTaipeiTodayIso(),
  windowDays = 14,
  rootDir = DEFAULT_ROOT_DIR,
} = {}) {
  const cardsAppPath = path.join(
    rootDir,
    'src/components/cards/CardsCompareApp.tsx',
  );
  const cardsAppContent = await readFile(cardsAppPath, 'utf8');
  const lastVerifiedMatch = cardsAppContent.match(
    /最後查核\s+(20\d{2}-\d{2}-\d{2})/,
  );
  const siteLastVerified = lastVerifiedMatch ? lastVerifiedMatch[1] : null;

  const records = [];
  const urlSet = new Set();

  for (const section of DOMESTIC_UNIVERSAL_SECTIONS) {
    for (const item of section.items) {
      records.push({
        section: `國內萬用｜${section.title}`,
        name: item.name,
        rawDateText: item.period,
      });
      for (const tier of item.tiers) {
        for (const link of tier.links) {
          addHttpUrl(urlSet, link.href);
        }
      }
    }
  }

  for (const accordion of DOMESTIC_GUIDE_ACCORDIONS) {
    for (const promo of accordion.promoItems ?? []) {
      records.push({
        section: '適合我／限時首刷',
        name: `${promo.cardName}（${promo.description.slice(0, 18)}）`,
        rawDateText: promo.deadline,
      });
    }
  }

  for (const item of FLIGHT_CARDS) {
    records.push({
      section: '機票推薦',
      name: item.name,
      rawDateText: item.period,
    });
    for (const tier of item.tiers) {
      for (const link of tier.links) {
        addHttpUrl(urlSet, link.href);
      }
    }
  }

  for (const item of LOUNGE_CARDS) {
    records.push({
      section: '免費貴賓室',
      name: item.name,
      rawDateText: item.validity,
    });
    addHttpUrl(urlSet, item.url);
  }

  for (const item of JAPAN_SPEND_CARDS) {
    const label = item.subLabel ? `${item.name}（${item.subLabel}）` : item.name;
    records.push({
      section: '日本當地消費',
      name: label,
      rawDateText: item.period,
    });
    for (const link of item.links) {
      addHttpUrl(urlSet, link.href);
    }
  }

  for (const item of KOREA_SPEND_CARDS) {
    const label = item.subLabel ? `${item.name}（${item.subLabel}）` : item.name;
    records.push({
      section: '韓國當地消費',
      name: label,
      rawDateText: item.period,
    });
    for (const link of item.links) {
      addHttpUrl(urlSet, link.href);
    }
  }

  for (const item of KOREA_MOBILE_PAY_ITEMS) {
    records.push({
      section: '韓國行動支付 QR',
      name: item.name,
      rawDateText: item.period,
    });
    for (const link of item.links) {
      addHttpUrl(urlSet, link.href);
    }
  }

  for (const scheme of DEPOSIT_SCHEMES) {
    records.push({
      section: '高利活儲（試算方案）',
      name: scheme.fullName,
      rawDateText: scheme.promoEndDateIso ?? scheme.windowSummary,
    });
    addHttpUrl(urlSet, scheme.officialUrl);
  }

  const pendingItems = [];

  for (const row of DEPOSIT_AUDIT_ROWS) {
    records.push({
      section: '高利活儲（參考核對表）',
      name: row.accountCondition,
      rawDateText: row.articleDeadline,
    });
    if (/待核實|⏳/.test(row.auditStatus)) {
      pendingItems.push(`高利活儲｜${row.accountCondition}：${row.auditStatus}`);
    }
  }

  for (const group of SOURCE_GROUPS) {
    for (const link of group.extraLinks ?? []) {
      addHttpUrl(urlSet, link.href);
    }
    for (const item of group.items) {
      if (group.id === 'pending-verification') {
        pendingItems.push(`來源待核實清單｜${item.text}`);
      }
      for (const link of item.links) {
        addHttpUrl(urlSet, link.href);
      }
    }
  }

  const { expired, expiringSoon } = classifyExpiries(
    records,
    todayIso,
    windowDays,
  );

  return {
    todayIso,
    windowDays,
    siteLastVerified,
    expired,
    expiringSoon,
    pendingItems,
    urls: Array.from(urlSet).sort(),
  };
}

export async function checkUrls(
  urls,
  { concurrency = 6, timeoutMs = 12000, fetchImpl = fetch } = {},
) {
  const wafBlocked = [];
  const hardFailures = [];
  let okCount = 0;
  let index = 0;

  async function worker() {
    while (index < urls.length) {
      const currentIndex = index;
      index += 1;
      const url = urls[currentIndex];

      try {
        const res = await fetchImpl(url, {
          method: 'GET',
          redirect: 'follow',
          signal: AbortSignal.timeout(timeoutMs),
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; CardsWeeklyAuditBot/1.0)',
          },
        });

        if (res.status === 401 || res.status === 403 || res.status === 429) {
          wafBlocked.push({ url, status: res.status });
        } else if (res.status === 404 || res.status === 410 || res.status >= 500) {
          hardFailures.push({ url, status: res.status });
        } else {
          okCount += 1;
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error ?? 'Unknown error');
        hardFailures.push({ url, status: null, reason: message });
      }
    }
  }

  const workerCount = Math.min(Math.max(1, concurrency), Math.max(1, urls.length));
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return {
    total: urls.length,
    okCount,
    wafBlocked,
    hardFailures,
  };
}

export function buildAuditMarkdown({
  todayIso,
  windowDays = 14,
  siteLastVerified,
  expired,
  expiringSoon,
  pendingItems,
  linkCheck,
}) {
  const lines = [];
  lines.push(`# 每週信用卡與高利活儲自動檢查報告（${todayIso}）`);
  lines.push('');
  lines.push(`- **檢查時間（台灣時間）**：\`${todayIso} 08:00\`（Asia/Taipei）`);
  lines.push(
    `- **網站目前標註查核日**：\`${siteLastVerified ?? '未找到'}\``,
  );
  lines.push('');

  lines.push(`## 一、已過期活動／方案（共 ${expired.length} 項）`);
  if (expired.length === 0) {
    lines.push('- 目前無已過期項目。');
  } else {
    for (const item of expired) {
      lines.push(
        `- **${item.section}**｜${item.name}（表列截止日 \`${item.endDate}\`）`,
      );
    }
  }
  lines.push('');

  lines.push(
    `## 二、未來 ${windowDays} 天內即將到期（共 ${expiringSoon.length} 項）`,
  );
  if (expiringSoon.length === 0) {
    lines.push(`- 未來 ${windowDays} 天內無即將到期項目。`);
  } else {
    for (const item of expiringSoon) {
      lines.push(
        `- **${item.section}**｜${item.name}（到期日 \`${item.endDate}\`）`,
      );
    }
  }
  lines.push('');

  lines.push(`## 三、目前標記「⏳ 待核實」項目（共 ${pendingItems.length} 則）`);
  if (pendingItems.length === 0) {
    lines.push('- 目前無待核實項目。');
  } else {
    for (const text of pendingItems) {
      lines.push(`- ${text}`);
    }
  }
  lines.push('');

  lines.push('## 四、官方／來源連結健康檢查');
  if (!linkCheck) {
    lines.push('- 本次執行略過線上 HTTP 連線檢查（`--skip-http`）。');
  } else {
    lines.push(
      `- 檢查總數 \`${linkCheck.total}\` 條｜正常回應 \`${linkCheck.okCount}\`｜疑遭 WAF 阻擋（401／403／429）\`${linkCheck.wafBlocked.length}\`｜明確失效或逾時（404／410／5xx／錯誤）\`${linkCheck.hardFailures.length}\``,
    );
    if (linkCheck.hardFailures.length > 0) {
      lines.push('');
      lines.push('### 明確失效或連線逾時（最多列前 20 筆）');
      for (const fail of linkCheck.hardFailures.slice(0, 20)) {
        const detail = fail.status ? `HTTP ${fail.status}` : fail.reason;
        lines.push(`- \`${detail}\`｜${fail.url}`);
      }
    }
    if (linkCheck.wafBlocked.length > 0) {
      lines.push('');
      lines.push('### 疑遭官網 WAF 阻擋爬蟲（需改用 Antigravity 瀏覽器複核，最多列前 10 筆）');
      for (const item of linkCheck.wafBlocked.slice(0, 10)) {
        lines.push(`- \`HTTP ${item.status}\`｜${item.url}`);
      }
    }
  }
  lines.push('');

  lines.push('## 五、建議下一步（可複製貼給 Antigravity 執行雙軌複核與 Draft PR）');
  lines.push('```text');
  lines.push(
    `請依 ${todayIso} 的每週自動檢查結果與最新官網公告＋近期第三方實測，對 hrj772299/my-first-project 全站 7 大分頁執行雙軌查核（尤其已過期／即將到期項目、待核實清單與失效連結），只把 100% 官方確認的修正開立 Draft PR，並產出手機好讀的證據摘要。`,
  );
  lines.push('```');
  lines.push('');

  return lines.join('\n');
}

function parseCliArgs(argv) {
  const options = {
    todayIso: getTaipeiTodayIso(),
    windowDays: 14,
    skipHttp: false,
    outPath: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--skip-http') {
      options.skipHttp = true;
    } else if (arg === '--date' && argv[i + 1]) {
      options.todayIso = argv[i + 1];
      i += 1;
    } else if (arg === '--window-days' && argv[i + 1]) {
      options.windowDays = Number(argv[i + 1]);
      i += 1;
    } else if (arg === '--out' && argv[i + 1]) {
      options.outPath = argv[i + 1];
      i += 1;
    }
  }

  return options;
}

async function runCli() {
  const options = parseCliArgs(process.argv.slice(2));
  const snapshot = await collectAuditSnapshot({
    todayIso: options.todayIso,
    windowDays: options.windowDays,
  });

  const linkCheck = options.skipHttp ? null : await checkUrls(snapshot.urls);
  const markdown = buildAuditMarkdown({
    ...snapshot,
    linkCheck,
  });

  if (options.outPath) {
    await writeFile(options.outPath, markdown, 'utf8');
  } else {
    process.stdout.write(markdown);
  }
}

const isDirectRun =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectRun) {
  runCli().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
