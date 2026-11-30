import { NextRequest, NextResponse } from 'next/server';
import { getOrderByNumber, updateOrderFulfillment } from '@/services/order.service';
import { getSessionUser, hasAdminPermission } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest, { params }: { params: { orderNumber: string } }) {
  try {
    const order = await getOrderByNumber(params.orderNumber);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    return NextResponse.json({ order });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { orderNumber: string } }) {
  try {
    const session = await getSessionUser(req);
    if (!session || !hasAdminPermission(session.role, ['Super Admin', 'Admin', 'Order Manager'])) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();
    const updated = await updateOrderFulfillment(params.orderNumber, body);

    return NextResponse.json({ success: true, order: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

