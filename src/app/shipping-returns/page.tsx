import React from 'react';
import Link from 'next/link';
import { Truck, RotateCcw, ShieldCheck, Check } from 'lucide-react';

export const metadata = {
  title: 'Shipping & Returns Policy | Smart Tech Shopping',
  description: 'Complimentary express shipping and 30-day money back guarantee.',
};

export default function ShippingReturnsPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">
            Global Logistics Policy
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Shipping & Return Policies
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Last Updated: January 2025
          </p>
        </div>

        <div className="prose max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
          <h2 className="text-xl font-bold text-slate-900">1. Fast Express Dispatch</h2>
          <p>
            All in-stock electronics are packaged in anti-static, tamper-evident protective containers and dispatched from our California fulfillment center within 24 business hours of order authorization.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
            <li><strong>Complimentary Shipping:</strong> Free express ground delivery on all domestic orders over $99.</li>
            <li><strong>Priority Next-Day Air:</strong> Available at checkout for $19.99 via FedEx Air / DHL Express.</li>
            <li><strong>Signature Verification:</strong> High-value orders exceeding $500 require recipient signature upon drop-off to guarantee physical chain of custody.</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 pt-4">2. 30-Day Money-Back Guarantee</h2>
          <p>
            If you are not entirely satisfied with your purchase, you may initiate a return within 30 days of confirmed delivery for a 100% refund to your original payment method.
          </p>
          <p>
            Returned items must be in original cosmetic condition with all factory accessories, user manuals, and manufacturer packaging intact.
          </p>

          <h2 className="text-xl font-bold text-slate-900 pt-4">3. How to Initiate a Return</h2>
          <p>
            Visit your <Link href="/account" className="text-brand-600 font-bold hover:underline">Customer Account</Link> or email support@smarttechshopping.com with your order number. A pre-paid insured shipping return label will be generated for you immediately.
          </p>
        </div>
      </div>
    </div>
  );
}

