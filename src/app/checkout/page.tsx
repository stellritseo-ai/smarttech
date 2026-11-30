'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CreditCard,
  Lock,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  User as UserIcon,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatCurrency } from '@/lib/utils';
import logoImg from '@/app/assets/logo.png';

const PAYMENT_CHIPS = ['VISA', 'Mastercard', 'AMEX', 'Apple Pay', 'PayPal'];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    items,
    subtotal,
    discountAmount,
    couponCode,
    shippingAmount,
    applyCoupon,
    removeCoupon,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { user } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [step1Error, setStep1Error] = useState('');

  // Form Fields
  const [contactEmail, setContactEmail] = useState('customer@smarttechshopping.com');
  const [fullName, setFullName] = useState('Alex Johnson');
  const [phone, setPhone] = useState('+1 (415) 555-2671');
  const [street, setStreet] = useState('742 Evergreen Terrace');
  const [apartment, setApartment] = useState('Suite 400');
  const [city, setCity] = useState('San Francisco');
  const [state, setState] = useState('CA');
  const [postalCode, setPostalCode] = useState('94107');
  const [country, setCountry] = useState('United States');

  // Hydrate contact info if authenticated user loads asynchronously
  useEffect(() => {
    if (user?.email) setContactEmail(user.email);
    if (user?.name) setFullName(user.name);
  }, [user]);

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');

  // Payment Method
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'cod'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  // Inline Promo Code
  const [promoInput, setPromoInput] = useState('');
  const [promoLoading, setPromoLoading] = useState(false);
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  if (items.length === 0) {
    return (
      <div className="bg-[#f4f6f9] min-h-[calc(100vh-110px)] py-16 flex items-center justify-center px-4">
        <div className="bg-white rounded-[30px] p-10 sm:p-14 border border-slate-200/80 shadow-[0_20px_60px_-28px_rgba(8,31,77,0.16)] text-center max-w-lg w-full space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#081f4d]/5 border border-[#081f4d]/10 text-[#081f4d] flex items-center justify-center mx-auto">
            <ShoppingBag className="w-8 h-8" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-black text-slate-950 tracking-tight">
              Your shopping bag is empty
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
              Add flagship devices, smart-home gear, or accessories to your bag to proceed to
              express checkout.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold shadow-md transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8be31a]" aria-hidden="true" />
              <span>Explore Flagship Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#f4f6f9] hover:bg-slate-200/80 text-slate-700 text-xs font-bold transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const finalShipping = shippingMethod === 'express' ? 19.99 : shippingAmount;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = Number((taxableAmount * 0.085).toFixed(2));
  const finalTotal = Number((taxableAmount + taxAmount + finalShipping).toFixed(2));
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleContinueToShipping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !fullName.trim() || !street.trim() || !city.trim() || !postalCode.trim()) {
      setStep1Error('Please complete all required contact and shipping address fields.');
      return;
    }
    setStep1Error('');
    setStep(2);
  };

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    setPromoLoading(true);
    setPromoFeedback(null);
    const res = await applyCoupon(code);
    setPromoLoading(false);
    setPromoFeedback({ ok: res.success, msg: res.message });
    if (res.success) setPromoInput('');
  };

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

      clearCart();
      router.push(`/order-success/${data.order.orderNumber}`);
    } catch (err: any) {
      setErrorMsg(err.message || 'Payment processing error. Please verify your details.');
    } finally {
      setLoading(false);
    }
  };

  const stepsMeta = [
    { num: 1 as const, label: 'Shipping Info' },
    { num: 2 as const, label: 'Delivery Speed' },
    { num: 3 as const, label: 'Secure Payment' },
  ];

  return (
    <div className="bg-[#f4f6f9] min-h-screen py-8 sm:py-10 pb-20">
      <div className="w-[95%] mx-auto space-y-7">
        {/* Flagship Dark-Obsidian Checkout Header + Interactive 3-Step Progress Bar */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-6 sm:p-8 shadow-[0_24px_64px_-26px_rgba(6,17,40,0.48)]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 w-80 h-80 rounded-full bg-[#2563eb]/20 blur-[110px]"
          />

          <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
            {/* Left: Logo Capsule + Back Link */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/"
                aria-label="Smart Tech Shopping — Home"
                className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-white shadow-lg"
              >
                <Image
                  src={logoImg}
                  alt="Smart Tech Shopping"
                  className="h-8 w-auto object-contain select-none"
                />
              </Link>

              <div className="space-y-0.5">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#98eb34]">
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  256-Bit SSL Encrypted Checkout
                </span>
                <div className="flex items-center gap-3">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                    Express Checkout
                  </h1>
                  <Link
                    href="/cart"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit Bag</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Interactive 3-Step Visual Stepper */}
            <ol
              aria-label="Checkout progress"
              className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-0.5"
            >
              {stepsMeta.map((s, idx) => {
                const isDone = step > s.num;
                const isCurrent = step === s.num;
                const canClick = s.num < step;
                return (
                  <li key={s.num} className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <button
                      type="button"
                      disabled={!canClick}
                      onClick={() => canClick && setStep(s.num)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-extrabold transition-all ${
                        isCurrent
                          ? 'bg-[#7be000] border-[#7be000] text-[#040b18] shadow-md'
                          : isDone
                          ? 'bg-white/10 hover:bg-white/15 border-[#7be000]/40 text-white cursor-pointer'
                          : 'bg-white/5 border-white/10 text-slate-400 cursor-default'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10.5px] font-black flex items-center justify-center tabular-nums ${
                          isCurrent
                            ? 'bg-[#040b18] text-[#8be31a]'
                            : isDone
                            ? 'bg-[#7be000] text-[#040b18]'
                            : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : s.num}
                      </span>
                      <span>{s.label}</span>
                    </button>
                    {idx < stepsMeta.length - 1 && (
                      <span aria-hidden="true" className="w-4 h-px bg-white/20 hidden sm:block" />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Main 12-Column Checkout Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-9 items-start">
          {/* LEFT COLUMN (7 cols): 3 Sculpted Checkout Steps */}
          <div className="lg:col-span-7 space-y-5">
            {/* STEP 1: CUSTOMER & SHIPPING INFORMATION */}
            <section className="bg-white rounded-[26px] p-6 sm:p-8 border border-slate-200/80 shadow-[0_12px_36px_-22px_rgba(8,31,77,0.14)]">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-xl text-xs font-black flex items-center justify-center tabular-nums ${
                      step > 1
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#081f4d] text-[#8be31a]'
                    }`}
                  >
                    {step > 1 ? <Check className="w-4 h-4 stroke-[3]" /> : '01'}
                  </span>
                  <div>
                    <h2 className="text-base font-black text-slate-950 tracking-tight">
                      Customer &amp; Shipping Information
                    </h2>
                    <p className="text-[11.5px] text-slate-500">
                      Where should we dispatch your insured air parcel?
                    </p>
                  </div>
                </div>

                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-3.5 py-1.5 rounded-full bg-[#f4f6f9] hover:bg-[#081f4d] text-[#081f4d] hover:text-white text-xs font-extrabold transition-colors"
                  >
                    Edit
                  </button>
                )}
              </div>

              {step === 1 ? (
                <form onSubmit={handleContinueToShipping} className="pt-6 space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-email"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="checkout-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="w-full h-11 pl-10 pr-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-phone"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="checkout-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full h-11 pl-10 pr-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-name"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        Recipient Full Name
                      </label>
                      <div className="relative">
                        <UserIcon
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="checkout-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full h-11 pl-10 pr-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-country"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        Country / Region
                      </label>
                      <select
                        id="checkout-country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-semibold text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Australia">Australia</option>
                        <option value="Germany">Germany</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="checkout-street"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        Street Address
                      </label>
                      <div className="relative">
                        <MapPin
                          className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                          aria-hidden="true"
                        />
                        <input
                          id="checkout-street"
                          type="text"
                          required
                          autoComplete="street-address"
                          value={street}
                          onChange={(e) => setStreet(e.target.value)}
                          className="w-full h-11 pl-10 pr-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-apt"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        Suite / Apt <span className="text-slate-400 font-medium">(Opt.)</span>
                      </label>
                      <input
                        id="checkout-apt"
                        type="text"
                        value={apartment}
                        onChange={(e) => setApartment(e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-state"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        State / Province
                      </label>
                      <input
                        id="checkout-state"
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="checkout-zip"
                        className="font-extrabold text-slate-800 block mb-1.5"
                      >
                        Postal Code
                      </label>
                      <input
                        id="checkout-zip"
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        className="w-full h-11 px-4 bg-slate-50 focus:bg-white border border-slate-200 focus:border-[#081f4d] rounded-2xl text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10 transition-all"
                      />
                    </div>
                  </div>

                  {step1Error && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{step1Error}</span>
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full h-12 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-[13px] font-extrabold shadow-[0_14px_30px_-10px_rgba(8,31,77,0.5)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.985]"
                    >
                      <span>Continue to Delivery Speed</span>
                      <ArrowRight className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-5 p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/75 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="font-extrabold text-slate-950">
                      {fullName} <span className="font-medium text-slate-500">({phone})</span>
                    </p>
                    <p>
                      {street}
                      {apartment ? `, ${apartment}` : ''}, {city}, {state} {postalCode} &middot;{' '}
                      {country}
                    </p>
                    <p className="text-slate-400">{contactEmail}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                </div>
              )}
            </section>

            {/* STEP 2: DELIVERY SPEED & LOGISTICS */}
            <section className="bg-white rounded-[26px] p-6 sm:p-8 border border-slate-200/80 shadow-[0_12px_36px_-22px_rgba(8,31,77,0.14)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-xl text-xs font-black flex items-center justify-center tabular-nums ${
                      step > 2
                        ? 'bg-emerald-600 text-white'
                        : step === 2
                        ? 'bg-[#081f4d] text-[#8be31a]'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {step > 2 ? <Check className="w-4 h-4 stroke-[3]" /> : '02'}
                  </span>
                  <div>
                    <h2
                      className={`text-base font-black tracking-tight ${
                        step >= 2 ? 'text-slate-950' : 'text-slate-400'
                      }`}
                    >
                      Delivery Speed &amp; Logistics
                    </h2>
                    <p className="text-[11.5px] text-slate-500">
                      Choose insured standard air or priority next-day courier
                    </p>
                  </div>
                </div>

                {step > 2 && (
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-3.5 py-1.5 rounded-full bg-[#f4f6f9] hover:bg-[#081f4d] text-[#081f4d] hover:text-white text-xs font-extrabold transition-colors"
                  >
                    Edit
                  </button>
                )}
              </div>

              {step === 2 && (
                <div className="mt-6 pt-5 border-t border-slate-100 space-y-3.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setShippingMethod('standard')}
                    aria-pressed={shippingMethod === 'standard'}
                    className={`w-full text-left flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border-[1.5px] transition-all ${
                      shippingMethod === 'standard'
                        ? 'border-[#081f4d] bg-[#081f4d]/5 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          shippingMethod === 'standard'
                            ? 'border-[#081f4d] bg-[#081f4d]'
                            : 'border-slate-300'
                        }`}
                      >
                        {shippingMethod === 'standard' && (
                          <span className="w-2 h-2 rounded-full bg-[#8be31a]" />
                        )}
                      </span>
                      <div>
                        <p className="font-extrabold text-slate-950 text-[13px]">
                          Express Tracked Air (1–3 Business Days)
                        </p>
                        <p className="text-slate-500 mt-0.5">
                          Insured USPS Priority / FedEx Express &middot; Free over $99
                        </p>
                      </div>
                    </div>
                    <span className="font-black text-sm text-emerald-700 tabular-nums shrink-0">
                      {shippingAmount === 0 ? 'FREE' : formatCurrency(shippingAmount)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod('express')}
                    aria-pressed={shippingMethod === 'express'}
                    className={`w-full text-left flex items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border-[1.5px] transition-all ${
                      shippingMethod === 'express'
                        ? 'border-[#081f4d] bg-[#081f4d]/5 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          shippingMethod === 'express'
                            ? 'border-[#081f4d] bg-[#081f4d]'
                            : 'border-slate-300'
                        }`}
                      >
                        {shippingMethod === 'express' && (
                          <span className="w-2 h-2 rounded-full bg-[#8be31a]" />
                        )}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-extrabold text-slate-950 text-[13px]">
                            Priority Next-Day Air Overnight
                          </p>
                          <span className="px-2 py-0.5 rounded-full bg-[#7be000]/20 text-[#2f5c00] text-[9.5px] font-extrabold uppercase">
                            Fastest
                          </span>
                        </div>
                        <p className="text-slate-500 mt-0.5">
                          DHL / FedEx Overnight Air with direct signature hand-off
                        </p>
                      </div>
                    </div>
                    <span className="font-black text-sm text-slate-950 tabular-nums shrink-0">
                      $19.99
                    </span>
                  </button>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="w-full h-12 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-[13px] font-extrabold shadow-[0_14px_30px_-10px_rgba(8,31,77,0.5)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.985]"
                    >
                      <span>Continue to Secure Payment</span>
                      <ArrowRight className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {step > 2 && (
                <div className="mt-5 p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/75 text-xs flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Truck className="w-4 h-4 text-[#081f4d] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-extrabold text-slate-950">
                        {shippingMethod === 'express'
                          ? 'Priority Next-Day Air Overnight'
                          : 'Express Tracked Air (1–3 Business Days)'}
                      </p>
                      <p className="text-slate-500">
                        {finalShipping === 0 ? 'Complimentary insured dispatch' : '$19.99 USD'}
                      </p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                </div>
              )}
            </section>

            {/* STEP 3: PAYMENT METHOD & AUTHORIZATION */}
            <section className="bg-white rounded-[26px] p-6 sm:p-8 border border-slate-200/80 shadow-[0_12px_36px_-22px_rgba(8,31,77,0.14)]">
              <div className="flex items-center gap-3">
                <span
                  className={`w-8 h-8 rounded-xl text-xs font-black flex items-center justify-center tabular-nums ${
                    step === 3 ? 'bg-[#081f4d] text-[#8be31a]' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  03
                </span>
                <div>
                  <h2
                    className={`text-base font-black tracking-tight ${
                      step === 3 ? 'text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    Payment Method &amp; Authorization
                  </h2>
                  <p className="text-[11.5px] text-slate-500">
                    All transactions are encrypted and hardware-verified
                  </p>
                </div>
              </div>

              {step === 3 && (
                <div className="mt-6 pt-5 border-t border-slate-100 space-y-5 text-xs">
                  {/* 3 Clean Payment Method Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        id: 'card' as const,
                        label: 'Credit / Debit',
                        sub: 'Visa, MC, Amex',
                        icon: <CreditCard className="w-4 h-4" aria-hidden="true" />,
                      },
                      {
                        id: 'paypal' as const,
                        label: 'PayPal Express',
                        sub: 'Instant buyer cover',
                        icon: <Wallet className="w-4 h-4" aria-hidden="true" />,
                      },
                      {
                        id: 'cod' as const,
                        label: 'Pay on Delivery',
                        sub: 'Cash or tap at door',
                        icon: <Truck className="w-4 h-4" aria-hidden="true" />,
                      },
                    ].map((pm) => {
                      const active = paymentMethod === pm.id;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          aria-pressed={active}
                          className={`p-4 rounded-2xl border-[1.5px] text-left transition-all ${
                            active
                              ? 'border-[#081f4d] bg-[#081f4d]/5 shadow-sm'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span
                              className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                                active
                                  ? 'bg-[#081f4d] text-[#8be31a]'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {pm.icon}
                            </span>
                            {active && (
                              <span className="w-4 h-4 rounded-full bg-[#081f4d] text-[#8be31a] flex items-center justify-center">
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                            )}
                          </div>
                          <p className="font-extrabold text-slate-950">{pm.label}</p>
                          <p className="text-[10.5px] text-slate-500 mt-0.5">{pm.sub}</p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Encrypted Card Vault Fields */}
                  {paymentMethod === 'card' && (
                    <div className="p-5 rounded-2xl bg-[#f8fafc] border border-slate-200/85 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 inline-flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                          Encrypted Card Vault
                        </span>
                        <div className="flex items-center gap-1">
                          {['VISA', 'MC', 'AMEX'].map((c) => (
                            <span
                              key={c}
                              className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[9.5px] font-extrabold text-slate-600"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="checkout-card-num"
                          className="font-extrabold text-slate-800 block mb-1.5"
                        >
                          Card Number
                        </label>
                        <input
                          id="checkout-card-num"
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full h-11 px-4 bg-white border border-slate-200 focus:border-[#081f4d] rounded-xl font-mono text-[13px] font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3.5">
                        <div>
                          <label
                            htmlFor="checkout-card-exp"
                            className="font-extrabold text-slate-800 block mb-1.5"
                          >
                            Expiry Date (MM/YY)
                          </label>
                          <input
                            id="checkout-card-exp"
                            type="text"
                            value={cardExp}
                            onChange={(e) => setCardExp(e.target.value)}
                            className="w-full h-11 px-4 bg-white border border-slate-200 focus:border-[#081f4d] rounded-xl font-mono text-[13px] font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="checkout-card-cvc"
                            className="font-extrabold text-slate-800 block mb-1.5"
                          >
                            CVC / Security Code
                          </label>
                          <input
                            id="checkout-card-cvc"
                            type="password"
                            maxLength={4}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full h-11 px-4 bg-white border border-slate-200 focus:border-[#081f4d] rounded-xl font-mono text-[13px] font-bold text-slate-900 focus:outline-none focus:ring-4 focus:ring-[#081f4d]/10"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/85 text-slate-600 leading-relaxed">
                      Authorize securely via <strong className="text-slate-900">PayPal</strong> upon
                      clicking below. Full buyer protection and instant receipt generation included.
                    </div>
                  )}

                  {paymentMethod === 'cod' && (
                    <div className="p-4 rounded-2xl bg-[#f8fafc] border border-slate-200/85 text-slate-600 leading-relaxed">
                      Pay upon courier arrival via contactless card or cash. Your shipment will be
                      dispatched immediately with signature confirmation.
                    </div>
                  )}

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="w-full h-14 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-sm font-black tracking-wide shadow-[0_16px_36px_-10px_rgba(123,224,0,0.52)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.985] disabled:opacity-55"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-[#040b18]/25 border-t-[#040b18] animate-spin" />
                        <span>Authorizing &amp; Reserving Inventory...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
                        <span>Authorize &amp; Pay {formatCurrency(finalTotal)} USD</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      2-Year OEM Warranty Included
                    </span>
                    <span aria-hidden="true">&bull;</span>
                    <span className="inline-flex items-center gap-1.5">
                      <RotateCcw className="w-3.5 h-3.5 text-[#081f4d]" aria-hidden="true" />
                      30-Day Money-Back Guarantee
                    </span>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN (5 cols): Sticky Order Summary & Live Promo Vault */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <div className="bg-white rounded-[28px] p-6 sm:p-7 border border-slate-200/80 shadow-[0_14px_40px_-22px_rgba(8,31,77,0.16)] space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-black text-slate-950 tracking-tight">
                    Order Summary
                  </h3>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {totalQty} {totalQty === 1 ? 'item' : 'items'} reserved in bag
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#081f4d]/5 border border-[#081f4d]/10 text-[11px] font-extrabold text-[#081f4d] tabular-nums">
                  {formatCurrency(finalTotal)} USD
                </span>
              </div>

              {/* Scrollable Itemized Cart Review with Quick Qty Tweaks */}
              <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variantId || 'main'}`}
                    className="py-3.5 flex gap-3.5 items-center"
                  >
                    <div className="relative w-16 h-16 rounded-2xl bg-[#f4f6f9] border border-slate-200/70 shrink-0 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-extrabold text-slate-950 line-clamp-1">
                        {item.name}
                      </p>
                      {item.variantTitle && (
                        <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                          {item.variantTitle}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="inline-flex items-center rounded-full bg-[#f4f6f9] border border-slate-200/80 h-6 px-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-5 h-5 rounded-full hover:bg-white text-slate-600 flex items-center justify-center"
                          >
                            <Minus className="w-2.5 h-2.5" aria-hidden="true" />
                          </button>
                          <span className="px-2 text-[11px] font-black text-slate-900 tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-5 h-5 rounded-full hover:bg-white text-slate-600 flex items-center justify-center"
                          >
                            <Plus className="w-2.5 h-2.5" aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.variantId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <span className="text-xs font-black text-slate-950 tabular-nums shrink-0">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Interactive Promo Code Bar */}
              <div className="pt-4 border-t border-slate-100 space-y-2.5">
                {couponCode ? (
                  <div className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs">
                    <span className="inline-flex items-center gap-2 font-extrabold text-emerald-800">
                      <Tag className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{couponCode} Applied</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removeCoupon();
                        setPromoFeedback(null);
                      }}
                      className="text-emerald-700 hover:text-rose-600 font-bold inline-flex items-center gap-1"
                    >
                      <span>Remove</span>
                      <X className="w-3 h-3" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex items-center gap-2">
                    <label htmlFor="checkout-promo" className="sr-only">
                      Promo code
                    </label>
                    <div className="relative flex-1">
                      <Tag
                        className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="checkout-promo"
                        type="text"
                        placeholder="Promo code (try WELCOME10)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="w-full h-10 pl-9 pr-3 rounded-full bg-[#f4f6f9] focus:bg-white border border-slate-200 focus:border-[#081f4d] text-xs font-mono font-bold uppercase placeholder:normal-case placeholder:font-sans placeholder-slate-400 focus:outline-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={promoLoading}
                      className="h-10 px-4 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold transition-all shrink-0 disabled:opacity-50"
                    >
                      {promoLoading ? '...' : 'Apply'}
                    </button>
                  </form>
                )}

                {promoFeedback && (
                  <p
                    className={`text-[11px] font-bold px-1 ${
                      promoFeedback.ok ? 'text-emerald-700' : 'text-rose-600'
                    }`}
                  >
                    {promoFeedback.msg}
                  </p>
                )}
              </div>

              {/* Financial Breakdown Ledger */}
              <div className="space-y-2.5 text-xs text-slate-600 border-t border-slate-100 pt-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {formatCurrency(subtotal)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Promo Discount ({couponCode})</span>
                    <span className="tabular-nums">-{formatCurrency(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>
                    {shippingMethod === 'express' ? 'Next-Day Air Express' : 'Express Air Shipping'}
                  </span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {finalShipping === 0 ? (
                      <span className="text-emerald-700 font-extrabold">FREE</span>
                    ) : (
                      formatCurrency(finalShipping)
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Sales Tax (8.5%)</span>
                  <span className="font-bold text-slate-900 tabular-nums">
                    {formatCurrency(taxAmount)}
                  </span>
                </div>

                <div className="flex items-baseline justify-between pt-4 border-t border-slate-200">
                  <div>
                    <span className="text-sm font-black text-slate-950 block">Grand Total</span>
                    <span className="text-[10.5px] text-slate-400">Includes insured air dispatch</span>
                  </div>
                  <span className="text-xl font-black text-slate-950 tabular-nums">
                    {formatCurrency(finalTotal)}{' '}
                    <span className="text-xs font-extrabold text-slate-500">USD</span>
                  </span>
                </div>
              </div>

              {/* Accepted Payment Chips */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold text-slate-400 inline-flex items-center gap-1">
                  <Lock className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                  Protected Checkout
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {PAYMENT_CHIPS.map((chip) => (
                    <span
                      key={chip}
                      className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200/80 text-[9.5px] font-extrabold text-slate-600"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Obsidian Warranty Guarantee Card */}
            <div className="rounded-[24px] bg-[#061128] text-white p-5 border border-white/10 shadow-lg flex items-start gap-3.5 text-xs">
              <span className="w-10 h-10 rounded-xl bg-[#7be000]/15 border border-[#7be000]/30 text-[#8be31a] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-extrabold text-white">Protected by Smart Tech Guarantee</p>
                <p className="text-slate-300 text-[11.5px] mt-1 leading-relaxed">
                  100% factory-sealed OEM hardware, automatic 2-year warranty registration, and
                  30-day prepaid returns.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
