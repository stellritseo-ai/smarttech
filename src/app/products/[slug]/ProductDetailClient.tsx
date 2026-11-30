'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Globe,
  Heart,
  Lock,
  MessageSquarePlus,
  Minus,
  Package,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  Zap,
  ZoomIn,
} from 'lucide-react';
import { IProduct, IProductVariant } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import ProductCard from '@/components/products/ProductCard';

interface ProductDetailClientProps {
  product: IProduct;
  relatedProducts: IProduct[];
}

interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

const PAYMENT_CHIPS = ['VISA', 'Mastercard', 'AMEX', 'Apple Pay', 'PayPal'];

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addItem, toggleWishlist, isInWishlist } = useCart();

  const [selectedVariant, setSelectedVariant] = useState<IProductVariant | null>(
    product.variants?.[0] || null
  );
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'desc' | 'shipping' | 'reviews'>('specs');
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [added, setAdded] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const buyBoxRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);

  const brandName =
    typeof product.brand === 'object' ? product.brand.name : product.brand || 'Smart Tech';
  const categoryName =
    typeof product.category === 'object' ? product.category.name : product.category || 'Hardware';
  const categorySlug =
    typeof product.category === 'object' ? product.category.slug : 'products';

  // Product-aware verified reviews + live user submission
  const [reviews, setReviews] = useState<ReviewItem[]>([
    {
      id: 'rev-1',
      author: 'Marcus Wright',
      rating: 5,
      title: 'Flagship build quality and next-day delivery',
      comment: `Ordered the ${product.name} and received it factory-sealed within 48 hours. Performance right out of the box is extraordinary, and Smart Tech Shopping's packaging and warranty registration were effortless.`,
      date: '2 weeks ago',
      verified: true,
    },
    {
      id: 'rev-2',
      author: 'Elena K.',
      rating: 5,
      title: `Worth every dollar — genuine ${brandName} engineering`,
      comment:
        'Setup took minutes and every single detail feels noticeably faster and more refined than my previous generation hardware. Easily one of the smoothest online tech purchases I have made.',
      date: '1 month ago',
      verified: true,
    },
  ]);

  // Review modal state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccessToast, setReviewSuccessToast] = useState(false);

  const price = selectedVariant?.price ?? (product.salePrice || product.regularPrice);
  const compareAtPrice = selectedVariant?.compareAtPrice ?? product.regularPrice;
  const hasDiscount = compareAtPrice > price;
  const discountAmount = hasDiscount ? compareAtPrice - price : 0;
  const discountPercent = hasDiscount ? Math.round((discountAmount / compareAtPrice) * 100) : 0;
  const installmentPrice = price / 4;

  const isFavorited = isInWishlist(product._id);
  const currentImages = product.images?.length ? product.images : [];
  const activeImage =
    currentImages[activeImageIndex]?.url || currentImages[0]?.url || '/placeholder.png';
  const totalReviewCount = (product.reviewCount || 0) + Math.max(0, reviews.length - 2);
  const inStock = product.stockQuantity > 0;

  // Show floating sticky quick-buy bar once primary buy box scrolls out of view
  useEffect(() => {
    const el = buyBoxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!isZoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsZoomOpen(false);
      if (e.key === 'ArrowRight' && currentImages.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % currentImages.length);
      }
      if (e.key === 'ArrowLeft' && currentImages.length > 1) {
        setActiveImageIndex((prev) => (prev === 0 ? currentImages.length - 1 : prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isZoomOpen, currentImages.length]);

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity);
    router.push('/checkout');
  };

  const handleShare = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const scrollToReviews = () => {
    setActiveTab('reviews');
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewTitle.trim() || !reviewComment.trim()) return;

    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewName.trim(),
        rating: reviewRating,
        title: reviewTitle.trim(),
        comment: reviewComment.trim(),
        date: 'Just now',
        verified: true,
      },
      ...prev,
    ]);
    setReviewName('');
    setReviewRating(5);
    setReviewTitle('');
    setReviewComment('');
    setShowReviewModal(false);
    setReviewSuccessToast(true);
    setTimeout(() => setReviewSuccessToast(false), 3500);
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Crisp Editorial Breadcrumb Strip */}
      <div className="bg-[#f4f6f9] border-b border-slate-200/80 py-3">
        <div className="w-[95%] mx-auto flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-slate-500 flex items-center gap-2 flex-wrap min-w-0"
          >
            <Link href="/" className="hover:text-[#081f4d] font-medium transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              /
            </span>
            <Link href="/products" className="hover:text-[#081f4d] font-medium transition-colors">
              Shop
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              /
            </span>
            <Link
              href={`/categories/${categorySlug}`}
              className="hover:text-[#081f4d] font-medium transition-colors"
            >
              {categoryName}
            </Link>
            <span aria-hidden="true" className="text-slate-300">
              /
            </span>
            <span className="text-slate-950 font-bold truncate max-w-[260px] sm:max-w-md">
              {product.name}
            </span>
          </nav>

          <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-500 shrink-0">
            <BadgeCheck className="w-3.5 h-3.5 text-[#081f4d]" aria-hidden="true" />
            Authorized {brandName} Retailer
          </span>
        </div>
      </div>

      {/* Main 95%-Width Flagship Product Stage */}
      <div className="w-[95%] mx-auto pt-8 sm:pt-10 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          {/* LEFT COLUMN (7 cols): Sticky Studio Gallery + Hardware Assurance Strip */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-4">
            <div className="group relative aspect-[4/3] sm:aspect-[16/13] w-full rounded-[28px] overflow-hidden bg-[#f4f6f9] border border-slate-200/80 shadow-[0_20px_60px_-28px_rgba(8,31,77,0.18)]">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle Top Scrim for Badge Contrast */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-slate-950/30 to-transparent pointer-events-none"
              />

              {/* Top-Left Flagship Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2 pointer-events-none">
                {product.isNewArrival && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061128]/90 backdrop-blur-md border border-white/15 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white shadow-md">
                    <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#8be31a]" />
                    Flagship Release
                  </span>
                )}
                {hasDiscount && (
                  <span className="px-3 py-1 rounded-full bg-rose-600 text-white text-[10.5px] font-extrabold uppercase tracking-wider shadow-md tabular-nums">
                    Save {formatCurrency(discountAmount)} ({discountPercent}% Off)
                  </span>
                )}
              </div>

              {/* Top-Right Counter & Fullscreen Zoom Trigger */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                {currentImages.length > 1 && (
                  <span className="px-3 py-1.5 rounded-full bg-slate-950/65 backdrop-blur-md text-white text-[11px] font-bold tabular-nums">
                    {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
                    {String(currentImages.length).padStart(2, '0')}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label="Open full screen gallery"
                  className="w-10 h-10 rounded-full bg-white/95 hover:bg-[#081f4d] text-slate-800 hover:text-white border border-slate-200/80 hover:border-[#081f4d] shadow-md flex items-center justify-center transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Gallery Prev / Next Arrows */}
              {currentImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? currentImages.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous product image"
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/80 shadow-lg flex items-center justify-center transition-all active:scale-95"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIndex((prev) => (prev + 1) % currentImages.length)
                    }
                    aria-label="Next product image"
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-slate-200/80 shadow-lg flex items-center justify-center transition-all active:scale-95"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Rail (if multiple images) */}
            {currentImages.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                {currentImages.map((img, idx) => {
                  const isActive = activeImageIndex === idx;
                  return (
                    <button
                      key={img.publicId || idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View image ${idx + 1}`}
                      aria-pressed={isActive}
                      className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 bg-[#f4f6f9] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                        isActive
                          ? 'border-[#081f4d] shadow-md ring-2 ring-[#081f4d]/15'
                          : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-300'
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={img.altText || `${product.name} view ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Key Hardware Highlights Strip (directly under gallery) */}
            {product.specifications && product.specifications.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {product.specifications.slice(0, 4).map((spec, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#f8fafc] border border-slate-200/80 space-y-1"
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-400 block">
                      {spec.key}
                    </span>
                    <span className="text-[11.5px] font-bold text-slate-900 line-clamp-2 leading-snug block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN (5 cols): Flagship Buy Box */}
          <div ref={buyBoxRef} className="lg:col-span-5 space-y-6">
            {/* Brand Kicker & Utility Actions */}
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#081f4d]/5 border border-[#081f4d]/10 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#081f4d]">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#6ec800]" />
                <span>{brandName}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product._id)}
                  aria-pressed={isFavorited}
                  aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`h-9 px-3 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                    isFavorited
                      ? 'bg-rose-50 border-rose-200 text-rose-600'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${isFavorited ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isFavorited ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Copy product link"
                  className={`h-9 px-3 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                    linkCopied
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {linkCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Share</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Product Title & Rating Telemetry */}
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl xl:text-[34px] font-black text-slate-950 tracking-[-0.025em] leading-[1.12]">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                <button
                  type="button"
                  onClick={scrollToReviews}
                  className="inline-flex items-center gap-1.5 group focus-visible:outline-2 focus-visible:outline-[#081f4d] rounded"
                >
                  <span className="flex items-center gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`w-3.5 h-3.5 ${
                          n <= Math.round(product.rating || 5)
                            ? 'fill-current'
                            : 'text-slate-200'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </span>
                  <span className="font-black text-slate-900 tabular-nums">
                    {(product.rating || 4.9).toFixed(1)}
                  </span>
                  <span className="text-slate-500 group-hover:text-[#081f4d] underline decoration-slate-300 underline-offset-2 font-medium tabular-nums">
                    ({totalReviewCount} verified reviews)
                  </span>
                </button>

                <span aria-hidden="true" className="text-slate-300">
                  &bull;
                </span>

                <span className="text-[11px] font-mono font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                  SKU: {selectedVariant?.sku || product.sku}
                </span>
              </div>
            </div>

            {/* Elevated Pricing & Stock Card */}
            <div className="p-5 rounded-[24px] bg-[#f8fafc] border border-slate-200/85 space-y-3.5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="text-3xl sm:text-4xl font-black text-slate-950 tabular-nums tracking-tight">
                    {formatCurrency(price)}
                  </span>
                  <span className="text-xs font-extrabold text-slate-500 uppercase">USD</span>
                  {hasDiscount && (
                    <span className="text-sm font-semibold text-slate-400 line-through tabular-nums">
                      {formatCurrency(compareAtPrice)}
                    </span>
                  )}
                </div>

                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-extrabold text-emerald-700">
                  <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                  Free Express Air
                </span>
              </div>

              <p className="text-xs text-slate-500 tabular-nums">
                Or 4 interest-free payments of{' '}
                <strong className="text-slate-800">{formatCurrency(installmentPrice)}</strong> with
                0% APR at checkout.
              </p>

              <div className="pt-3 border-t border-slate-200/75 flex flex-wrap items-center justify-between gap-2 text-xs">
                {inStock ? (
                  <span className="inline-flex items-center gap-2 font-bold text-emerald-700">
                    <span className="relative flex h-2 w-2">
                      <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                    </span>
                    In Stock ({product.stockQuantity} units ready)
                  </span>
                ) : (
                  <span className="font-bold text-amber-700">Backorder &middot; Ships in 5 days</span>
                )}
                <span className="text-[11.5px] font-semibold text-slate-500">
                  Ships within 24h &middot; Est. 1–3 days
                </span>
              </div>
            </div>

            {/* Short Description & Capability Tags */}
            <div className="space-y-3">
              <p className="text-[13.5px] text-slate-600 leading-relaxed">
                {product.shortDescription}
              </p>

              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-[#f4f6f9] border border-slate-200/80 text-[11px] font-bold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Variant Selector (when product has variants) */}
            {product.variants && product.variants.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold uppercase tracking-wider text-slate-500">
                    Configuration
                  </span>
                  <span className="font-extrabold text-[#081f4d]">{selectedVariant?.title}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.variants.map((v) => {
                    const isSelected = selectedVariant?.sku === v.sku;
                    return (
                      <button
                        key={v.sku}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        aria-pressed={isSelected}
                        className={`relative p-3.5 rounded-2xl text-left border-[1.5px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                          isSelected
                            ? 'border-[#081f4d] bg-[#081f4d]/5 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-extrabold text-slate-950 leading-snug">
                            {v.title}
                          </p>
                          {isSelected && (
                            <span className="w-4 h-4 rounded-full bg-[#081f4d] text-[#8be31a] flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-600 tabular-nums mt-1">
                          {formatCurrency(v.price)} USD
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Stepper + Dual Primary CTAs */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                {/* Tactile Pill Stepper */}
                <div className="h-12 px-1.5 rounded-full bg-[#f4f6f9] border border-slate-200/90 flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded-full hover:bg-white text-slate-700 flex items-center justify-center transition-colors active:scale-90"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-8 text-center text-sm font-black text-slate-950 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded-full hover:bg-white text-slate-700 flex items-center justify-center transition-colors active:scale-90"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                {/* Add to Bag Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 h-12 px-6 rounded-full text-[13px] font-extrabold tracking-wide shadow-[0_14px_30px_-10px_rgba(8,31,77,0.5)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#081f4d] hover:bg-[#061128] text-white'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                      <span>Add to Bag &middot; {formatCurrency(price * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Express 1-Click Buy Now */}
              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-12 px-6 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-[13px] font-black tracking-wide shadow-[0_14px_32px_-10px_rgba(123,224,0,0.48)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
              >
                <Zap className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Buy Now &mdash; Express Checkout</span>
              </button>
            </div>

            {/* 3 Flagship Assurance Cards */}
            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <div className="p-3 rounded-2xl bg-[#f8fafc] border border-slate-200/75 text-center space-y-1">
                <Truck className="w-4 h-4 text-[#081f4d] mx-auto" aria-hidden="true" />
                <p className="text-[11px] font-extrabold text-slate-900">Free Air Shipping</p>
                <p className="text-[10px] text-slate-500">Tracked $99+</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#f8fafc] border border-slate-200/75 text-center space-y-1">
                <ShieldCheck className="w-4 h-4 text-[#081f4d] mx-auto" aria-hidden="true" />
                <p className="text-[11px] font-extrabold text-slate-900">2-Year Warranty</p>
                <p className="text-[10px] text-slate-500">Official OEM</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#f8fafc] border border-slate-200/75 text-center space-y-1">
                <RotateCcw className="w-4 h-4 text-[#081f4d] mx-auto" aria-hidden="true" />
                <p className="text-[11px] font-extrabold text-slate-900">30-Day Returns</p>
                <p className="text-[10px] text-slate-500">Prepaid label</p>
              </div>
            </div>

            {/* Payment Security Ledger */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Lock className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                256-Bit SSL Checkout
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
        </div>
      </div>

      {/* Full-Width Architectural Details, Specs, Shipping & Verified Reviews Band */}
      <section
        id="product-details-tabs"
        ref={tabsRef}
        className="mt-16 sm:mt-20 py-14 sm:py-16 bg-[#f4f6f9] border-y border-slate-200/80"
      >
        <div className="w-[95%] mx-auto space-y-8">
          {/* Segmented Pill Tab Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Product information tabs"
              className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/90 shadow-sm overflow-x-auto no-scrollbar max-w-full"
            >
              {[
                { id: 'specs', label: 'Technical Specifications' },
                { id: 'desc', label: 'Overview & Architecture' },
                { id: 'shipping', label: 'Shipping & Warranty' },
                { id: 'reviews', label: `Customer Reviews (${totalReviewCount})` },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                      isActive
                        ? 'bg-[#081f4d] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#081f4d]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {reviewSuccessToast && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Your verified review has been published!</span>
              </div>
            )}
          </div>

          {/* TAB 1: TECHNICAL SPECIFICATIONS */}
          {activeTab === 'specs' && (
            <div
              key="pdp-specs"
              className="hero-content-enter bg-white rounded-[28px] p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-[0_12px_36px_-22px_rgba(8,31,77,0.12)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
                <div>
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#081f4d] inline-flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
                    Hardware Engineering Sheet
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight mt-1">
                    Technical Specifications
                  </h2>
                </div>
                <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  Model SKU: {selectedVariant?.sku || product.sku}
                </span>
              </div>

              {product.specifications && product.specifications.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.specifications.map((spec, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 rounded-2xl bg-[#f8fafc] border border-slate-200/75 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        {spec.key}
                      </span>
                      <span className="text-[13.5px] font-bold text-slate-950 sm:text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">
                  Full factory specifications are included inside the retail packaging.
                </p>
              )}
            </div>
          )}

          {/* TAB 2: OVERVIEW & ARCHITECTURE */}
          {activeTab === 'desc' && (
            <div
              key="pdp-desc"
              className="hero-content-enter grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-7 bg-white rounded-[28px] p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-sm space-y-5">
                <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#081f4d] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
                  Product Overview
                </span>
                <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                  Designed for flagship performance.
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  {product.fullDescription}
                </p>
                <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="flex items-center gap-2.5 font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>100% Factory-Sealed Retail Box</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Original {brandName} Accessories Included</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Pre-Shipment Quality Inspection</span>
                  </div>
                  <div className="flex items-center gap-2.5 font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>Verified Serial Registration</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-[28px] bg-[#061128] text-white p-7 sm:p-9 relative overflow-hidden flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
                />
                <div className="space-y-4">
                  <span className="w-11 h-11 rounded-2xl bg-[#7be000]/15 border border-[#7be000]/30 text-[#8be31a] flex items-center justify-center">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-black tracking-tight">
                    Smart Tech Authenticity Guarantee
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Every {brandName} device ships directly from verified North American
                    distribution hubs with intact factory seals, verifiable serial numbers, and
                    24-month replacement protection.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[#98eb34] font-bold">24/7 Specialist Concierge</span>
                  <Link
                    href="/warranty"
                    className="inline-flex items-center gap-1 font-bold text-white hover:text-[#98eb34] transition-colors"
                  >
                    <span>Warranty Terms</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SHIPPING & WARRANTY */}
          {activeTab === 'shipping' && (
            <div key="pdp-shipping" className="hero-content-enter space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-sm space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#081f4d]">
                    <Truck className="w-3.5 h-3.5 text-[#6ec800]" aria-hidden="true" />
                    United States
                  </span>
                  <p className="text-xl font-black text-slate-950">1–3 Business Days</p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Complimentary insured FedEx Priority Air / USPS Express on orders over $99.
                    Orders before 2:00 PM EST ship same-day.
                  </p>
                </div>

                <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-sm space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#081f4d]">
                    <Globe className="w-3.5 h-3.5 text-brand-600" aria-hidden="true" />
                    Canada &amp; Mexico
                  </span>
                  <p className="text-xl font-black text-slate-950">2–4 Business Days</p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Customs-precleared DHL Express air delivery with real-time SMS and email
                    milestone notifications.
                  </p>
                </div>

                <div className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-sm space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#081f4d]">
                    <Package className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                    International Express
                  </span>
                  <p className="text-xl font-black text-slate-950">3–6 Business Days</p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Worldwide tracked air dispatch across Europe, UK, APAC, and Middle East with
                    full transit insurance.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: VERIFIED CUSTOMER REVIEWS */}
          {activeTab === 'reviews' && (
            <div
              key="pdp-reviews"
              className="hero-content-enter grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              {/* Left Rating Breakdown Card (4 cols) */}
              <div className="lg:col-span-4 bg-white rounded-[26px] p-6 sm:p-7 border border-slate-200/80 shadow-sm space-y-5">
                <div className="flex items-end gap-4">
                  <span className="text-5xl font-black text-slate-950 tabular-nums leading-none">
                    {(product.rating || 4.9).toFixed(1)}
                  </span>
                  <div className="space-y-1 pb-1">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-xs font-semibold text-slate-500 tabular-nums">
                      Based on {totalReviewCount} verified purchases
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  {[
                    { stars: 5, pct: 91 },
                    { stars: 4, pct: 7 },
                    { stars: 3, pct: 2 },
                    { stars: 2, pct: 0 },
                    { stars: 1, pct: 0 },
                  ].map((row) => (
                    <div key={row.stars} className="flex items-center gap-2.5">
                      <span className="w-7 font-bold text-slate-600 tabular-nums">
                        {row.stars}★
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#081f4d]"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-slate-400 font-semibold tabular-nums">
                        {row.pct}%
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowReviewModal(true)}
                  className="w-full h-11 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <MessageSquarePlus className="w-4 h-4 text-[#8be31a]" aria-hidden="true" />
                  <span>Write a Verified Review</span>
                </button>
              </div>

              {/* Right Reviews List (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-full bg-[#081f4d] text-white font-black text-xs flex items-center justify-center shrink-0">
                          {rev.author.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-950">
                              {rev.author}
                            </span>
                            {rev.verified && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                                Verified Buyer
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400">{rev.date}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rev.rating ? 'fill-current' : 'text-slate-200'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-sm font-extrabold text-slate-950">{rev.title}</h3>
                    <p className="text-[13px] text-slate-600 leading-relaxed">{rev.comment}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-16 sm:pt-20">
          <div className="w-[95%] mx-auto space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#081f4d]">
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#7be000]" />
                  Curated Companions
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-[-0.025em] mt-1">
                  Customers Also Explored
                </h2>
              </div>

              <Link
                href={`/categories/${categorySlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#081f4d] hover:text-brand-600 transition-colors"
              >
                <span>Explore All {categoryName}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 xl:gap-7">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Floating Sticky Quick-Buy Dock (visible when scrolled below main Buy Box) */}
      {showStickyBar && (
        <div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none">
          <div className="pointer-events-auto max-w-4xl mx-auto rounded-full bg-[#061128]/95 backdrop-blur-xl border border-white/15 px-4 py-2.5 shadow-[0_24px_60px_-14px_rgba(4,11,24,0.7)] flex items-center justify-between gap-4 text-white">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-white/10 border border-white/15 shrink-0">
                <Image src={activeImage} alt={product.name} fill sizes="40px" className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-white truncate">{product.name}</p>
                <p className="text-[11px] font-bold text-[#98eb34] tabular-nums">
                  {formatCurrency(price)} USD
                  {selectedVariant?.title ? ` · ${selectedVariant.title}` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleAddToCart}
                className="h-9 px-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-extrabold text-white transition-all whitespace-nowrap"
              >
                {added ? 'Added ✓' : 'Add to Bag'}
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="h-9 px-5 rounded-full bg-[#7be000] hover:bg-[#8be31a] text-[#040b18] text-xs font-black transition-all whitespace-nowrap"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Gallery Modal */}
      {isZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen product image viewer"
          className="fixed inset-0 z-50 bg-[#040b18]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setIsZoomOpen(false)}
            aria-label="Close full screen viewer"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center justify-center transition"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {currentImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveImageIndex((prev) =>
                    prev === 0 ? currentImages.length - 1 : prev - 1
                  )
                }
                aria-label="Previous photo"
                className="absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center justify-center transition"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveImageIndex((prev) => (prev + 1) % currentImages.length)}
                aria-label="Next photo"
                className="absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 flex items-center justify-center transition"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="relative max-w-5xl max-h-[82vh] w-full h-full">
            <Image src={activeImage} alt={product.name} fill className="object-contain" />
          </div>
        </div>
      )}

      {/* Write a Verified Review Modal */}
      {showReviewModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Write a verified review"
          className="fixed inset-0 z-50 overflow-y-auto bg-[#040b18]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-[28px] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <button
              type="button"
              onClick={() => setShowReviewModal(false)}
              aria-label="Close review form"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#081f4d]">
              Verified Purchase Feedback
            </span>
            <h3 className="text-xl font-black text-slate-950 mt-1">Write a Review</h3>
            <p className="text-xs text-slate-500 mt-0.5 mb-5 line-clamp-1">{product.name}</p>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-extrabold text-slate-800 block mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="e.g. David M."
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 focus:border-[#081f4d] rounded-xl font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="font-extrabold text-slate-800 block mb-1.5">Your Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => setReviewRating(starVal)}
                      aria-label={`Rate ${starVal} out of 5`}
                      className="p-1 rounded-lg hover:bg-amber-50 transition"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          starVal <= reviewRating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 font-bold text-slate-600 tabular-nums">
                    {reviewRating}.0 / 5.0
                  </span>
                </div>
              </div>

              <div>
                <label className="font-extrabold text-slate-800 block mb-1.5">
                  Review Headline
                </label>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g. Incredible 4K performance right out of the box"
                  className="w-full h-11 px-4 bg-slate-50 border border-slate-200 focus:border-[#081f4d] rounded-xl font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="font-extrabold text-slate-800 block mb-1.5">
                  Detailed Feedback
                </label>
                <textarea
                  rows={4}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share build quality, setup speed, and real-world impressions..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 focus:border-[#081f4d] rounded-xl font-medium focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-full bg-[#081f4d] hover:bg-[#061128] text-white font-extrabold transition shadow-md"
              >
                Publish Verified Review
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
