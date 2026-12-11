import type {
  Product,
  ProductCategory,
  ProductWithSummary,
  SortOption,
  StoreOffer,
} from './types';

export const CATEGORY_LABELS: Record<ProductCategory | 'all', string> = {
  all: '全部',
  '3c': '3C 數位',
  appliance: '生活家電',
  audio: '耳機影音',
  lifestyle: '居家選物',
};

export const VALID_CATEGORIES: ReadonlySet<string> = new Set([
  'all',
  '3c',
  'appliance',
  'audio',
  'lifestyle',
]);

export const VALID_SORTS: ReadonlySet<string> = new Set([
  'lowest-price',
  'max-savings',
  'store-count',
]);

export function getEffectivePrice(offer: StoreOffer): number {
  return offer.price + offer.shippingFee;
}

export function formatTwd(amount: number): string {
  return `NT$ ${Math.round(amount).toLocaleString('zh-TW')}`;
}

export function summarizeProduct(product: Product): ProductWithSummary {
  const sortedOffers = [...product.offers].sort((a, b) => {
    if (a.inStock !== b.inStock) {
      return a.inStock ? -1 : 1;
    }
    const diff = getEffectivePrice(a) - getEffectivePrice(b);
    if (diff !== 0) {
      return diff;
    }
    return a.storeName.localeCompare(b.storeName, 'zh-Hant-TW');
  });

  const inStockOffers = sortedOffers.filter((offer) => offer.inStock);
  const pricingPool = inStockOffers.length > 0 ? inStockOffers : sortedOffers;

  if (pricingPool.length === 0) {
    return {
      ...product,
      lowestTotal: 0,
      highestTotal: 0,
      savings: 0,
      bestOffer: null,
      inStockStoreCount: 0,
      sortedOffers,
    };
  }

  const bestOffer = pricingPool[0];
  const lowestTotal = getEffectivePrice(bestOffer);
  const highestTotal = Math.max(
    ...pricingPool.map((offer) => getEffectivePrice(offer)),
  );
  const savings = Math.max(0, highestTotal - lowestTotal);

  return {
    ...product,
    lowestTotal,
    highestTotal,
    savings,
    bestOffer,
    inStockStoreCount: inStockOffers.length,
    sortedOffers,
  };
}

export interface FilterProductsOptions {
  query?: string;
  category?: ProductCategory | 'all';
  sort?: SortOption;
}

export function filterAndSortProducts(
  products: Product[],
  options: FilterProductsOptions = {},
): ProductWithSummary[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const category = options.category ?? 'all';
  const sort = options.sort ?? 'lowest-price';

  const matched = products.filter((product) => {
    if (category !== 'all' && product.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      product.name,
      product.brand,
      product.sku,
      ...product.specs,
      ...product.offers.map((offer) => offer.storeName),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const summarized = matched.map(summarizeProduct);

  return summarized.sort((a, b) => {
    if (sort === 'max-savings') {
      if (b.savings !== a.savings) {
        return b.savings - a.savings;
      }
      return a.lowestTotal - b.lowestTotal;
    }
    if (sort === 'store-count') {
      if (b.inStockStoreCount !== a.inStockStoreCount) {
        return b.inStockStoreCount - a.inStockStoreCount;
      }
      return a.lowestTotal - b.lowestTotal;
    }
    return a.lowestTotal - b.lowestTotal;
  });
}
