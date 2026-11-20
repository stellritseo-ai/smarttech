import React from 'react';

export const metadata = {
  title: 'Privacy Policy | Smart Tech Shopping',
  description: 'Smart Tech Shopping data privacy and consumer security standards.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-2">
            Effective Date: January 1, 2025
          </p>
        </div>

        <div className="prose max-w-none text-slate-700 text-sm leading-relaxed space-y-6">
          <p>
            At Smart Tech Shopping (https://smarttechshopping.com), we respect your digital privacy. We never sell, trade, or monetize customer data.
          </p>
          <h2 className="text-lg font-bold text-slate-900">Information We Collect</h2>
          <p>
            We collect personal information necessary to fulfill orders, including customer name, shipping address, email address, and phone number. Payment card numbers are processed directly via PCI-DSS compliant gateways and are never stored on our servers.
          </p>
          <h2 className="text-lg font-bold text-slate-900">Security Architecture</h2>
          <p>
            All communications are encrypted using TLS 1.3 encryption. Media assets are delivered through secure Cloudinary CDN edge networks, and data records are managed in MongoDB Atlas with strict role-based access control.
          </p>
        </div>
      </div>
    </div>
  );
}

