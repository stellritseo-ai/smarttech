import { NextRequest, NextResponse } from 'next/server';
import { getProductBySlug } from '@/services/product.service';
import { connectToDatabase } from '@/lib/mongodb';
import { Product } from '@/models';
import { getSessionUser, hasAdminPermission } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const product = await getProductBySlug(params.slug);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ product });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const session = await getSessionUser(req);
    if (!session || !hasAdminPermission(session.role, ['Super Admin', 'Admin', 'Product Manager'])) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const conn = await connectToDatabase();
    if (!conn) return NextResponse.json({ error: 'DB offline' }, { status: 500 });

    const body = await req.json();
    const updated = await Product.findOneAndUpdate({ slug: params.slug }, body, { new: true });

    return NextResponse.json({ success: true, product: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const session = await getSessionUser(req);
    if (!session || !hasAdminPermission(session.role, ['Super Admin', 'Admin'])) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const conn = await connectToDatabase();
    if (!conn) return NextResponse.json({ error: 'DB offline' }, { status: 500 });

    await Product.findOneAndDelete({ slug: params.slug });
    return NextResponse.json({ success: true, message: 'Product deleted' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

