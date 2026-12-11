import { NextResponse } from 'next/server';
import { MOCK_PRODUCTS } from '@/data/mock-products';
import {
  filterAndSortProducts,
  VALID_CATEGORIES,
  VALID_SORTS,
} from '@/lib/pricing';
import type { ProductCategory, SortOption } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawCategory = searchParams.get('category') ?? 'all';
  const rawSort = searchParams.get('sort') ?? 'lowest-price';
  const rawQuery = (searchParams.get('q') ?? '').trim().slice(0, 100);

  if (!VALID_CATEGORIES.has(rawCategory)) {
    return NextResponse.json(
      { error: 'Invalid category parameter' },
      { status: 400 },
    );
  }

  if (!VALID_SORTS.has(rawSort)) {
    return NextResponse.json(
      { error: 'Invalid sort parameter' },
      { status: 400 },
    );
  }

  const items = filterAndSortProducts(MOCK_PRODUCTS, {
    query: rawQuery,
    category: rawCategory as ProductCategory | 'all',
    sort: rawSort as SortOption,
  });

  return NextResponse.json({
    items,
    total: items.length,
    source: 'mock',
  });
}
