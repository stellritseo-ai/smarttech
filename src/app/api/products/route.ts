import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/services/product.service';
import { connectToDatabase } from '@/lib/mongodb';
import { Product, Inventory } from '@/models';
import { getSessionUser, hasAdminPermission } from '@/lib/auth';
import { slugify, generateSKU } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const brand = searchParams.get('brand') || undefined;
    const search = searchParams.get('search') || undefined;
    const sort = searchParams.get('sort') || undefined;
    const minPrice = searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined;
    const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;
    const limit = searchParams.get('limit') ? Number(searchParams.get('limit')) : 12;
    const featured = searchParams.get('featured') ? searchParams.get('featured') === 'true' : undefined;

    const result = await getProducts({
      category,
      brand,
      search,
      sort,
      minPrice,
      maxPrice,
      page,
      limit,
      featured,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('GET /api/products error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session || !hasAdminPermission(session.role, ['Super Admin', 'Admin', 'Product Manager'])) {
      return NextResponse.json({ error: 'Unauthorized. Admin privileges required.' }, { status: 403 });
    }

    const body = await req.json();
    const conn = await connectToDatabase();
    if (!conn) {
      return NextResponse.json({ error: 'Database connection offline' }, { status: 500 });
    }

    const slug = body.slug ? slugify(body.slug) : slugify(body.name);
    const sku = body.sku || generateSKU();

    const product = new Product({
      ...body,
      slug,
      sku,
    });

    const saved = await product.save();

    // Create inventory record
    await Inventory.create({
      productId: saved._id,
      sku: saved.sku,
      quantity: saved.stockQuantity || 0,
    });

    return NextResponse.json({ success: true, product: saved }, { status: 201 });
  } catch (error: any) {
    console.error('POST /api/products error:', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

