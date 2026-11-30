import { NextRequest, NextResponse } from 'next/server';
import { getCategories } from '@/services/category.service';
import { connectToDatabase } from '@/lib/mongodb';
import { Category } from '@/models';
import { getSessionUser, hasAdminPermission } from '@/lib/auth';
import { slugify } from '@/lib/utils';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json({ categories });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session || !hasAdminPermission(session.role, ['Super Admin', 'Admin', 'Product Manager'])) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const conn = await connectToDatabase();
    if (!conn) return NextResponse.json({ error: 'DB offline' }, { status: 500 });

    const body = await req.json();
    const slug = body.slug ? slugify(body.slug) : slugify(body.name);

    const category = await Category.create({ ...body, slug });
    return NextResponse.json({ success: true, category }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

