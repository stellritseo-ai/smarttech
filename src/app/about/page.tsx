import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Cpu, Award, Globe, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Us — Independent Premium Technology Retail',
  description: 'Smart Tech Shopping is an independent, premium international consumer electronics company.',
};

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">
            Our Purpose
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Technology That Moves You Forward.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Smart Tech Shopping was established with a singular conviction: hardware retail should be as refined, thoughtful, and dependable as the devices themselves.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-3">
            <ShieldCheck className="w-6 h-6 text-brand-600" />
            <h3 className="font-bold text-slate-900 text-sm">100% Genuine Guaranteed</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every unit is factory sealed, brand authentic, and backed by a comprehensive 2-year warranty.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-3">
            <Cpu className="w-6 h-6 text-brand-600" />
            <h3 className="font-bold text-slate-900 text-sm">Curated Flagships Only</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We test hundreds of electronics in our testing lab to select only the top performers.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200/80 space-y-3">
            <Globe className="w-6 h-6 text-brand-600" />
            <h3 className="font-bold text-slate-900 text-sm">Worldwide Express</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Direct air freight logistics with 24-hour dispatch and signature verification upon arrival.
            </p>
          </div>
        </div>

        <div className="prose max-w-none text-slate-700 text-sm leading-relaxed space-y-6 pt-6 border-t border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900">An Independent Tech Retailer</h2>
          <p>
            Unlike mass online marketplaces flooded with counterfeit accessories and refurbished units masquerading as new, Smart Tech Shopping maintains strict end-to-end custody of our product lines.
          </p>
          <p>
            From the titanium architecture of the latest flagship smartphones to the thermal engineering of M3 Max workstation laptops and planar magnetic audio transducers, we celebrate the engineering craft behind modern electronics.
          </p>
        </div>

        <div className="text-center pt-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-brand-600 text-white rounded-full font-bold text-xs shadow-md transition"
          >
            Explore Flagship Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

