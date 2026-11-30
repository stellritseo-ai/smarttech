import { NextRequest, NextResponse } from 'next/server';
import { createOrder, getOrders } from '@/services/order.service';
import { getSessionUser, hasAdminPermission } from '@/lib/auth';
import { generateOrderNumber, calculateOrderTotals } from '@/lib/utils';
import { processPayment } from '@/lib/payments';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const session = await getSessionUser(req);
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') || undefined;
    const page = searchParams.get('page') ? Number(searchParams.get('page')) : 1;

    // If admin, return all or filtered orders. If customer, return their own orders.
    if (session && hasAdminPermission(session.role, ['Super Admin', 'Admin', 'Order Manager'])) {
      const result = await getOrders({ status, page });
      return NextResponse.json(result);
    } else if (session) {
      const result = await getOrders({ userId: session.userId, page });
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customer, shippingAddress, billingAddress, items, paymentMethod, couponCode, discountAmount } = body;

    if (!customer || !shippingAddress || !items || items.length === 0) {
      return NextResponse.json({ error: 'Incomplete order payload' }, { status: 400 });
    }

    const session = await getSessionUser(req);
    const orderNumber = generateOrderNumber();

    // Recalculate totals server-side for integrity
    const shippingFee = body.shippingAmount !== undefined ? body.shippingAmount : 0;
    const totals = calculateOrderTotals(items, discountAmount || 0, 8.5, shippingFee);

    // Process payment through payment service
    const paymentResult = await processPayment({
      method: paymentMethod || 'card',
      amount: totals.grandTotal,
      currency: 'USD',
      orderNumber,
      cardDetails: body.cardDetails,
    });

    if (!paymentResult.success) {
      return NextResponse.json({ error: paymentResult.error || 'Payment failed' }, { status: 400 });
    }

    const newOrder = await createOrder({
      orderNumber,
      customer: {
        userId: session?.userId,
        fullName: customer.fullName,
        email: customer.email,
        phone: customer.phone,
      },
      shippingAddress,
      billingAddress: billingAddress || shippingAddress,
      items,
      subtotal: totals.subtotal,
      discountAmount: totals.discountAmount,
      couponCode,
      taxAmount: totals.taxAmount,
      shippingAmount: totals.shippingAmount,
      grandTotal: totals.grandTotal,
      currency: 'USD',
      paymentStatus: paymentResult.paymentStatus,
      fulfillmentStatus: 'processing',
      paymentMethod: paymentMethod || 'card',
      paymentDetails: {
        transactionId: paymentResult.transactionId,
        paidAt: paymentResult.paymentStatus === 'paid' ? new Date().toISOString() : undefined,
      },
    });

    return NextResponse.json({ success: true, order: newOrder }, { status: 201 });
  } catch (error: any) {
    console.error('Order creation error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

