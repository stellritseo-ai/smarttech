import React from 'react';
import { ShieldCheck, CheckCircle2, Wrench, RefreshCw } from 'lucide-react';

export const metadata = {
  title: '2-Year Full Hardware Warranty | Smart Tech Shopping',
  description: 'Learn about our comprehensive hardware warranty included with every purchase.',
};

export default function WarrantyPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block mb-1">
            Consumer Protection
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            2-Year Full Hardware Warranty
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Every device sold on Smart Tech Shopping includes factory & merchant warranty at no added fee.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm">Full Parts & Labor</h3>
            <p className="text-xs text-slate-600">
              100% covered against manufacturing defects, internal motherboard faults, and battery degradation.
            </p>
          </div>
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-2">
            <Wrench className="w-6 h-6 text-brand-600" />
            <h3 className="font-bold text-slate-900 text-sm">Certified Repair</h3>
            <p className="text-xs text-slate-600">
              Repairs performed exclusively using genuine OEM original manufacturer components.
            </p>
          </div>
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-2">
            <RefreshCw className="w-6 h-6 text-purple-600" />
            <h3 className="font-bold text-slate-900 text-sm">Expedited Replacement</h3>
            <p className="text-xs text-slate-600">
              If an item cannot be calibrated within 5 business days, an immediate replacement unit is shipped.
            </p>
          </div>
        </div>

        <div className="prose max-w-none text-slate-700 text-sm leading-relaxed space-y-4 pt-4 border-t border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Warranty Coverage Terms</h2>
          <p>
            Your 2-year warranty period begins on the day of delivery confirmation. Serial numbers are registered automatically in our secure MongoDB database when your order is placed.
          </p>
          <p>
            For warranty claims, contact support@smarttechshopping.com with your order number. Our diagnostic lab will review your claim and issue an insured prepaid return box.
          </p>
        </div>
      </div>
    </div>
  );
}

