'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-brand-600 uppercase tracking-widest block">
            Specialist Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Contact Smart Tech Shopping
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
            Our hardware engineers and customer logistics teams are standing by 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Info cards */}
          <div className="md:col-span-5 space-y-4 text-xs">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-subtle space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Direct Telephone</p>
                  <p className="text-slate-500">+1 (800) 555-TECH (8324)</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Email Inquiry</p>
                  <p className="text-slate-500">support@smarttechshopping.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                <div className="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Logistics Hub</p>
                  <p className="text-slate-500">100 Silicon Way, San Francisco, CA 94107</p>
                </div>
              </div>
            </div>

            <div className="bg-brand-50 p-6 rounded-3xl border border-brand-100 text-brand-900 space-y-1">
              <p className="font-bold">Average Response Speed: 14 Minutes</p>
              <p className="text-brand-700/80 leading-relaxed text-[11px]">
                Technical queries are answered by certified electronics specialists, not automated bots.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-subtle">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">Message Received</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Thank you for contacting Smart Tech Shopping. A product specialist will respond to your inquiry shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Johnson"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="Order inquiry, warranty claim, or product advice"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Detailed Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How may our specialist team assist you today?"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold transition shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" /> Dispatch Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

