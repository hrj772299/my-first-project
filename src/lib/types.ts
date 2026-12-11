export type ProductCategory = '3c' | 'appliance' | 'audio' | 'lifestyle';

export type SortOption = 'lowest-price' | 'max-savings' | 'store-count';

export interface StoreOffer {
  storeId: string;
  storeName: string;
  price: number;
  shippingFee: number;
  inStock: boolean;
  updatedAt: string;
  url: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: ProductCategory;
  specs: string[];
  offers: StoreOffer[];
}

export interface ProductWithSummary extends Product {
  lowestTotal: number;
  highestTotal: number;
  savings: number;
  bestOffer: StoreOffer | null;
  inStockStoreCount: number;
  sortedOffers: StoreOffer[];
}
