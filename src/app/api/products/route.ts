import { NextResponse } from 'next/server';
import { MOCK_PRODUCTS } from '@/data/mock-products';
import { filterAndSortProducts } from '@/lib/pricing';

export const dynamic = 'force-static';

export async function GET() {
  const items = filterAndSortProducts(MOCK_PRODUCTS, {
    query: '',
    category: 'all',
    sort: 'lowest-price',
  });

  return NextResponse.json({
    items,
    total: items.length,
    source: 'mock',
  });
}
