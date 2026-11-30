import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Coupon } from '@/models';
import { INITIAL_COUPONS } from '@/data/seedData';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { code, subtotal } = await req.json();

    if (!code) {
      return NextResponse.json({ valid: false, message: 'Please provide a promo code' }, { status: 400 });
    }

    const cleanCode = code.trim().toUpperCase();
    const conn = await connectToDatabase();

    let coupon: any = null;
    if (conn) {
      coupon = await Coupon.findOne({ code: cleanCode, isActive: true });
    }

    if (!coupon) {
      coupon = INITIAL_COUPONS.find((c) => c.code === cleanCode && c.isActive);
    }

    if (!coupon) {
      return NextResponse.json({ valid: false, message: 'Invalid or expired coupon code' }, { status: 404 });
    }

    if (coupon.minimumSpend && subtotal < coupon.minimumSpend) {
      return NextResponse.json(
        {
          valid: false,
          message: `Minimum order amount of $${coupon.minimumSpend} required for code ${cleanCode}`,
        },
        { status: 400 }
      );
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = (subtotal * coupon.discountValue) / 100;
      if (coupon.maximumDiscount) {
        discount = Math.min(discount, coupon.maximumDiscount);
      }
    } else {
      discount = coupon.discountValue;
    }

    discount = Math.min(discount, subtotal);

    return NextResponse.json({
      valid: true,
      code: cleanCode,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      discountAmount: Number(discount.toFixed(2)),
      message: `Coupon ${cleanCode} applied successfully!`,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

