import React from 'react';

export const metadata = {
  title: 'Terms of Service | Smart Tech Shopping',
  description: 'Smart Tech Shopping website and purchase terms of service.',
};

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Effective Date: January 1, 2025
          </p>
        </div>

        <div className="prose max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
          <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
          <p>
            By visiting or ordering products from Smart Tech Shopping, you agree to comply with and be bound by these Terms of Service.
          </p>
          <h2 className="text-lg font-bold text-slate-900">2. Pricing & Availability</h2>
          <p>
            All product specifications, availability, and pricing are verified server-side. While we endeavor to maintain absolute catalog accuracy, in the event of an inadvertent technical pricing discrepancy, we reserve the right to cancel affected orders with immediate full refund.
          </p>
          <h2 className="text-lg font-bold text-slate-900">3. Hardware Ownership & Warranty</h2>
          <p>
            Ownership of electronics transfers to the customer upon confirmation of delivery by the courier. Every hardware device is covered by our 2-Year Full Hardware Warranty.
          </p>
        </div>
      </div>
    </div>
  );
}

