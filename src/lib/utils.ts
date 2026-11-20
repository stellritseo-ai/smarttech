import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

export function generateOrderNumber(): string {
  const prefix = 'STS';
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${timestamp}-${random}`;
}

export function generateSKU(categoryPrefix: string = 'TEC', brandPrefix: string = 'GEN'): string {
  const random = Math.floor(100000 + Math.random() * 900000);
  return `${categoryPrefix.slice(0, 3).toUpperCase()}-${brandPrefix.slice(0, 3).toUpperCase()}-${random}`;
}

export function calculateOrderTotals(
  items: { price: number; quantity: number }[],
  couponDiscount: number = 0,
  taxRatePercentage: number = 8.5,
  shippingFee: number = 0
) {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = Math.min(couponDiscount, subtotal);
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = (taxableAmount * taxRatePercentage) / 100;
  const grandTotal = taxableAmount + taxAmount + shippingFee;

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    taxAmount: Number(taxAmount.toFixed(2)),
    shippingAmount: Number(shippingFee.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2)),
  };
}

