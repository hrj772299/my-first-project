import assert from 'node:assert/strict';
import test from 'node:test';
import {
  filterAndSortProducts,
  formatTwd,
  getEffectivePrice,
  summarizeProduct,
} from '../src/lib/pricing.ts';

const sampleProducts = [
  {
    id: 'p1',
    sku: 'SKU-1',
    name: '無線降噪耳機',
    brand: 'AudioBrand',
    category: 'audio',
    specs: ['藍牙 5.3'],
    offers: [
      {
        storeId: 's1',
        storeName: '通路 A',
        price: 2800,
        shippingFee: 100,
        inStock: true,
        updatedAt: '5 分鐘前',
        url: 'https://example.com/s1',
      },
      {
        storeId: 's2',
        storeName: '通路 B',
        price: 2500,
        shippingFee: 0,
        inStock: false,
        updatedAt: '10 分鐘前',
        url: 'https://example.com/s2',
      },
      {
        storeId: 's3',
        storeName: '通路 C',
        price: 3400,
        shippingFee: 0,
        inStock: true,
        updatedAt: '3 分鐘前',
        url: 'https://example.com/s3',
      },
    ],
  },
  {
    id: 'p2',
    sku: 'SKU-2',
    name: '智慧電子鍋',
    brand: 'HomeBrand',
    category: 'appliance',
    specs: ['6 人份'],
    offers: [
      {
        storeId: 's1',
        storeName: '通路 A',
        price: 1990,
        shippingFee: 0,
        inStock: true,
        updatedAt: '2 分鐘前',
        url: 'https://example.com/p2/s1',
      },
    ],
  },
];

test('getEffectivePrice sums price and shipping fee', () => {
  assert.equal(getEffectivePrice(sampleProducts[0].offers[0]), 2900);
  assert.equal(getEffectivePrice(sampleProducts[0].offers[2]), 3400);
});

test('formatTwd formats currency with NT$ prefix and grouping', () => {
  assert.equal(formatTwd(6290), 'NT$ 6,290');
  assert.equal(formatTwd(0), 'NT$ 0');
});

test('summarizeProduct ignores cheaper out-of-stock offer when in-stock exists', () => {
  const summary = summarizeProduct(sampleProducts[0]);
  assert.equal(summary.lowestTotal, 2900);
  assert.equal(summary.highestTotal, 3400);
  assert.equal(summary.savings, 500);
  assert.equal(summary.bestOffer?.storeId, 's1');
  assert.equal(summary.inStockStoreCount, 2);
  assert.deepEqual(
    summary.sortedOffers.map((o) => o.storeId),
    ['s1', 's3', 's2'],
  );
});

test('summarizeProduct falls back when all offers are out of stock or empty', () => {
  const allOut = summarizeProduct({
    ...sampleProducts[1],
    offers: [{ ...sampleProducts[1].offers[0], inStock: false }],
  });
  assert.equal(allOut.lowestTotal, 1990);
  assert.equal(allOut.inStockStoreCount, 0);
  assert.equal(allOut.bestOffer?.storeId, 's1');

  const empty = summarizeProduct({ ...sampleProducts[1], offers: [] });
  assert.equal(empty.lowestTotal, 0);
  assert.equal(empty.highestTotal, 0);
  assert.equal(empty.savings, 0);
  assert.equal(empty.bestOffer, null);
  assert.equal(empty.inStockStoreCount, 0);
});

test('filterAndSortProducts filters by keyword/category and sorts correctly', () => {
  const byCategory = filterAndSortProducts(sampleProducts, {
    category: 'appliance',
  });
  assert.equal(byCategory.length, 1);
  assert.equal(byCategory[0].id, 'p2');

  const byQuery = filterAndSortProducts(sampleProducts, {
    query: 'audiobrand',
  });
  assert.equal(byQuery.length, 1);
  assert.equal(byQuery[0].id, 'p1');

  const byLowestPrice = filterAndSortProducts(sampleProducts, {
    sort: 'lowest-price',
  });
  assert.deepEqual(
    byLowestPrice.map((item) => item.id),
    ['p2', 'p1'],
  );

  const byMaxSavings = filterAndSortProducts(sampleProducts, {
    sort: 'max-savings',
  });
  assert.deepEqual(
    byMaxSavings.map((item) => item.id),
    ['p1', 'p2'],
  );

  const byStoreCount = filterAndSortProducts(sampleProducts, {
    sort: 'store-count',
  });
  assert.deepEqual(
    byStoreCount.map((item) => item.id),
    ['p1', 'p2'],
  );
});
