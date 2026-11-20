'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatCurrency } from '@/lib/utils';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, discountAmount, couponCode, shippingAmount, grandTotal, clearCart } = useCart();
  const { user } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Shipping Address, 2: Shipping Method, 3: Payment
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form Fields
  const [contactEmail, setContactEmail] = useState(user?.email || 'customer@smarttechshopping.com');
  const [fullName, setFullName] = useState(user?.name || 'Alex Johnson');
  const [phone, setPhone] = useState('+1 (415) 555-2671');
  const [street, setStreet] = useState('742 Evergreen Terrace');
  const [apartment, setApartment] = useState('Suite 400');
  const [city, setCity] = useState('San Francisco');
  const [state, setState] = useState('CA');
  const [postalCode, setPostalCode] = useState('94107');
  const [country, setCountry] = useState('United States');

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod' | 'paypal' | 'bank_transfer'>('card');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  if (items.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen py-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-slate-900">Your cart is empty</h2>
          <Link href="/products" className="inline-block mt-4 text-xs font-bold text-brand-600 underline">
            Return to Store
          </Link>
        </div>
      </div>
    );
  }

  const finalShipping = shippingMethod === 'express' ? 19.99 : shippingAmount;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Number((taxableAmount * 0.085).toFixed(2));
  const finalTotal = Number((taxableAmount + taxAmount + finalShipping).toFixed(2));

  const handlePlaceOrder = async () => {
    setLoading(true);
    setErrorMsg('');

    try {
      const orderPayload = {
        customer: {
          fullName,
          email: contactEmail,
          phone,
        },
        shippingAddress: {
          fullName,
          phone,
          street,
          apartment,
          city,
          state,
          postalCode,
          country,
        },
        items: items.map((i) => ({
          productId: i.productId,
          productName: i.name,
          productSlug: i.slug,
          sku: i.sku,
          variantId: i.variantId,
          variantTitle: i.variantTitle,
          image: i.image,
          unitPrice: i.price,
          quantity: i.quantity,
          totalPrice: i.price * i.quantity,
        })),
        subtotal,
        discountAmount,
        couponCode,
        taxAmount,
        shippingAmount: finalShipping,
        grandTotal: finalTotal,
        paymentMethod,
        cardDetails: { cardNumber, cardExp, cardCvc, cardHolder: fullName },
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      // Clear cart
      clearCart();

      // Redirect to Order Confirmation
      router.push(`/order-success/${data.order.orderNumber}`);
    } catch (err: any) {
      setErrorMsg(err.message || 'Payment processing error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Checkout Header */}
        <div className="mb-10 text-center">
          <Link href="/" className="inline-flex items-center space-x-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-slate-950 flex items-center justify-center text-white font-black text-sm">
              ST•
            </div>
            <span className="font-black text-lg text-slate-900 tracking-tight">SMART TECH SHOPPING</span>
          </Link>
          <div className="flex items-center justify-center gap-6 text-xs font-semibold text-slate-500 mt-2">
            <span className={step >= 1 ? 'text-brand-600 font-bold' : ''}>1. Shipping Info</span>
            <span>&rarr;</span>
            <span className={step >= 2 ? 'text-brand-600 font-bold' : ''}>2. Delivery Method</span>
            <span>&rarr;</span>
            <span className={step >= 3 ? 'text-brand-600 font-bold' : ''}>3. Secure Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Form Steps */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Address */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center font-bold">1</span>
                  Customer & Shipping Information
                </h2>
                {step > 1 && (
                  <button onClick={() => setStep(1)} className="text-xs font-semibold text-brand-600 hover:underline">
                    Edit
                  </button>
                )}
              </div>

              {step === 1 ? (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Recipient Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                      <label className="font-bold text-slate-700 block mb-1">Suite / Apt</label>
                      <input
                        type="text"
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">State / Province</label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-slate-700 block mb-1">Postal Code</label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="w-full mt-4 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition"
                  >
                    Continue to Delivery Method &rarr;
                  </button>
                </div>
              ) : (
                <div className="text-xs text-slate-600 bg-slate-50 p-4 rounded-2xl">
                  <p className="font-bold text-slate-900">{fullName} ({phone})</p>
                  <p>{street}, {apartment && `${apartment}, `}{city}, {state} {postalCode}</p>
                  <p>{country} &bull; {contactEmail}</p>
                </div>
              )}
            </div>

            {/* Step 2: Shipping Method */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center font-bold">2</span>
                  Delivery Speed & Logistics
                </h2>
                {step > 2 && (
                  <button onClick={() => setStep(2)} className="text-xs font-semibold text-brand-600 hover:underline">
                    Edit
                  </button>
                )}
              </div>

              {step === 2 && (
                <div className="space-y-3 text-xs">
                  <label
                    onClick={() => setShippingMethod('standard')}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                      shippingMethod === 'standard' ? 'border-brand-600 bg-brand-50/50' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input type="radio" checked={shippingMethod === 'standard'} readOnly />
                      <div>
                        <p className="font-bold text-slate-900">Standard Ground Logistics (2-4 Days)</p>
                        <p className="text-slate-500">Tracked with USPS / FedEx Ground</p>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900">
                      {shippingAmount === 0 ? 'FREE' : formatCurrency(shippingAmount)}
                    </span>
                  </label>

                  <label
                    onClick={() => setShippingMethod('express')}
                    className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition ${
                      shippingMethod === 'express' ? 'border-brand-600 bg-brand-50/50' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input type="radio" checked={shippingMethod === 'express'} readOnly />
                      <div>
                        <p className="font-bold text-slate-900">Priority Next-Day Air Express</p>
                        <p className="text-slate-500">DHL / FedEx Air with Signature Delivery</p>
                      </div>
                    </div>
                    <span className="font-bold text-slate-900">$19.99</span>
                  </label>

                  <button
                    onClick={() => setStep(3)}
                    className="w-full mt-4 py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition"
                  >
                    Continue to Payment &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Step 3: Payment */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle">
              <h2 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs flex items-center justify-center font-bold">3</span>
                Payment Method & Authorization
              </h2>

              {step === 3 && (
                <div className="space-y-4 text-xs">
                  {/* Payment Options */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3.5 rounded-2xl border font-bold text-left transition flex items-center gap-2 ${
                        paymentMethod === 'card' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200'
                      }`}
                    >
                      <CreditCard className="w-4 h-4" /> Credit / Debit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3.5 rounded-2xl border font-bold text-left transition flex items-center gap-2 ${
                        paymentMethod === 'cod' ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200'
                      }`}
                    >
                      <Truck className="w-4 h-4" /> Pay on Delivery
                    </button>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                      <div>
                        <label className="font-bold text-slate-700 block mb-1">Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full p-2.5 bg-white border border-slate-200 rounded-xl font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="font-bold text-slate-700 block mb-1">Expiry Date</label>
                          <input
                            type="text"
                            value={cardExp}
                            onChange={(e) => setCardExp(e.target.value)}
                            className="w-full p-2.5 bg-white border border-slate-200 rounded-xl font-mono"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-700 block mb-1">CVC / Security Code</label>
                          <input
                            type="password"
                            maxLength={4}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full p-2.5 bg-white border border-slate-200 rounded-xl font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {errorMsg && (
                    <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-bold text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition disabled:opacity-50"
                  >
                    {loading ? (
                      'Authorizing & Reserving Order...'
                    ) : (
                      <>
                        <Lock className="w-4 h-4" /> Authorize & Pay {formatCurrency(finalTotal)}
                      </>
                    )}
                  </button>

                  <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5 pt-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Bank-grade 256-Bit SSL Encryption &bull; Hardware Warranty Included</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-subtle space-y-5">
              <h3 className="text-base font-bold text-slate-900">Your Order Review</h3>

              <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.variantId || 'main'}`} className="py-3 flex gap-3 items-center">
                    <div className="w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 relative shrink-0 overflow-hidden">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0 text-xs">
                      <p className="font-bold text-slate-900 truncate">{item.name}</p>
                      {item.variantTitle && <p className="text-slate-500">{item.variantTitle}</p>}
                      <p className="text-slate-500">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">{formatCurrency(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount ({couponCode})</span>
                    <span>-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-bold text-slate-900">
                    {finalShipping === 0 ? 'FREE' : formatCurrency(finalShipping)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (8.5%)</span>
                  <span className="font-bold text-slate-900">{formatCurrency(taxAmount)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-slate-200 text-base font-black text-slate-900">
                  <span>Grand Total</span>
                  <span>{formatCurrency(finalTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

