import { NextRequest, NextResponse } from 'next/server';
import { generateUploadSignature } from '@/lib/cloudinary';
import { getSessionUser, hasAdminPermission } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    if (!session || !hasAdminPermission(session.role, ['Super Admin', 'Admin', 'Product Manager'])) {
      return NextResponse.json({ error: 'Unauthorized to upload assets' }, { status: 403 });
    }

    const { folder } = await req.json().catch(() => ({ folder: 'smart-tech-shopping/products' }));
    const signatureData = generateUploadSignature(folder);

    return NextResponse.json({
      success: true,
      ...signatureData,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

