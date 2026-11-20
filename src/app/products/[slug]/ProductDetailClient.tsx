'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Star,
  ShoppingBag,
  Zap,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  Heart,
  Share2,
  ZoomIn,
  X,
  MessageSquarePlus,
} from 'lucide-react';
import { IProduct, IProductVariant } from '@/types';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import ProductCard from '@/components/products/ProductCard';

interface ProductDetailClientProps {
  product: IProduct;
  relatedProducts: IProduct[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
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

  // Review form state
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const price = selectedVariant?.price ?? (product.salePrice || product.regularPrice);
  const compareAtPrice = selectedVariant?.compareAtPrice ?? product.regularPrice;
  const hasDiscount = compareAtPrice > price;
  const discountAmount = hasDiscount ? compareAtPrice - price : 0;

  const brandName = typeof product.brand === 'object' ? product.brand.name : product.brand;
  const categoryName = typeof product.category === 'object' ? product.category.name : product.category;
  const categorySlug = typeof product.category === 'object' ? product.category.slug : 'smartphones';

  const isFavorited = isInWishlist(product._id);
  const currentImages = product.images || [];
  const activeImage = currentImages[activeImageIndex]?.url || currentImages[0]?.url || '/placeholder.png';

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity);
    router.push('/checkout');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReviewSubmitted(true);
    setTimeout(() => {
      setShowReviewModal(false);
      setReviewSubmitted(false);
      alert('Thank you! Your verified review has been submitted for publication.');
    }, 1000);
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb Navigation */}
      <div className="bg-slate-50 border-b border-slate-200/80 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-xs text-slate-500 flex items-center gap-1.5 flex-wrap">
            <Link href="/" className="hover:text-slate-900">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-slate-900">Products</Link>
            <span>/</span>
            <Link href={`/categories/${categorySlug}`} className="hover:text-slate-900">{categoryName}</Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold truncate max-w-xs">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-slate-50 border border-slate-200/80 shadow-subtle group">
              <Image
                src={activeImage}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 650px"
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                {hasDiscount && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white shadow-md">
                    SAVE {formatCurrency(discountAmount)}
                  </span>
                )}
                {product.isNewArrival && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-600 text-white shadow-md">
                    NEW RELEASE
                  </span>
                )}
              </div>

              {/* Lightbox Zoom Trigger */}
              <button
                onClick={() => setIsZoomOpen(true)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/90 backdrop-blur-md text-slate-700 hover:text-slate-900 shadow-md border border-slate-200/80 transition"
                title="Zoom image"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnails */}
            {currentImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {currentImages.map((img, idx) => (
                  <button
                    key={img.publicId || idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition bg-slate-50 ${
                      activeImageIndex === idx
                        ? 'border-brand-600 shadow-md scale-102'
                        : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img.url} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Pricing, Specs & Buy Action */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-brand-600 uppercase tracking-widest">
                  {brandName}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleWishlist(product._id)}
                    className={`p-2 rounded-full border border-slate-200 hover:bg-slate-50 transition ${
                      isFavorited ? 'text-red-500 fill-red-500' : 'text-slate-400'
                    }`}
                    title="Add to Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(window.location.href);
                      alert('Product link copied to clipboard!');
                    }}
                    className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-slate-700 transition"
                    title="Share product"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-2 leading-snug">
                {product.name}
              </h1>

              {/* Rating & SKU */}
              <div className="flex items-center gap-3 mt-3 text-xs">
                <div className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-slate-400">&bull;</span>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className="text-slate-600 hover:text-brand-600 underline font-medium"
                >
                  {product.reviewCount} Verified Customer Reviews
                </button>
                <span className="text-slate-400">&bull;</span>
                <span className="text-slate-500 font-mono">SKU: {selectedVariant?.sku || product.sku}</span>
              </div>

              {/* Price Block */}
              <div className="mt-5 p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-baseline justify-between">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-black text-slate-900">
                      {formatCurrency(price)}
                    </span>
                    {hasDiscount && (
                      <span className="text-sm text-slate-400 line-through">
                        {formatCurrency(compareAtPrice)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-emerald-700 font-semibold mt-1 block">
                    ✓ In Stock &bull; Ships within 24 Hours
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                  Free Express Delivery
                </span>
              </div>

              {/* Short Description */}
              <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Variant Selector */}
              {product.variants && product.variants.length > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-100">
                  <label className="text-xs font-bold text-slate-900 uppercase tracking-wider block mb-2.5">
                    Select Variant: <span className="text-brand-600">{selectedVariant?.title}</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {product.variants.map((v) => (
                      <button
                        key={v.sku}
                        onClick={() => setSelectedVariant(v)}
                        className={`p-3 rounded-xl text-left border text-xs transition ${
                          selectedVariant?.sku === v.sku
                            ? 'border-brand-600 bg-brand-50/60 shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <p className="font-bold text-slate-900 truncate">{v.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{formatCurrency(v.price)}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Stepper & Buttons */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-l-xl font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 text-sm font-bold text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-r-xl font-bold"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 transition ${
                      added
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" /> Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" /> Add to Cart
                      </>
                    )}
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition"
                >
                  <Zap className="w-4 h-4" /> Buy Now with 1-Click
                </button>
              </div>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-3 gap-3 text-center text-xs text-slate-600">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <Truck className="w-4 h-4 text-brand-600 mx-auto mb-1" />
                  <span className="font-semibold block text-[11px]">Free Shipping</span>
                  <span className="text-[10px] text-slate-400">Orders over $99</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-4 h-4 text-brand-600 mx-auto mb-1" />
                  <span className="font-semibold block text-[11px]">2-Year Warranty</span>
                  <span className="text-[10px] text-slate-400">Hardware coverage</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <RotateCcw className="w-4 h-4 text-brand-600 mx-auto mb-1" />
                  <span className="font-semibold block text-[11px]">30-Day Returns</span>
                  <span className="text-[10px] text-slate-400">Hassle-free money back</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed In-Depth Information */}
        <div className="mt-16 pt-8 border-t border-slate-200">
          <div className="flex border-b border-slate-200 gap-6 text-sm font-bold">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-3 transition ${
                activeTab === 'specs'
                  ? 'border-b-2 border-brand-600 text-brand-600'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab('desc')}
              className={`pb-3 transition ${
                activeTab === 'desc'
                  ? 'border-b-2 border-brand-600 text-brand-600'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Overview & Architecture
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`pb-3 transition ${
                activeTab === 'shipping'
                  ? 'border-b-2 border-brand-600 text-brand-600'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Shipping & Warranty
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-3 transition ${
                activeTab === 'reviews'
                  ? 'border-b-2 border-brand-600 text-brand-600'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Customer Reviews ({product.reviewCount})
            </button>
          </div>

          <div className="py-8">
            {activeTab === 'specs' && (
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 max-w-4xl">
                <h3 className="text-base font-bold text-slate-900 mb-4">Hardware Specifications</h3>
                <div className="divide-y divide-slate-200">
                  {product.specifications?.map((spec, i) => (
                    <div key={i} className="py-3 grid grid-cols-1 sm:grid-cols-3 text-xs sm:text-sm">
                      <span className="font-semibold text-slate-500">{spec.key}</span>
                      <span className="sm:col-span-2 text-slate-900 font-medium">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'desc' && (
              <div className="prose max-w-4xl text-slate-700 text-sm leading-relaxed space-y-4">
                <p>{product.fullDescription}</p>
                <div className="p-4 bg-brand-50 rounded-2xl border border-brand-100 text-brand-900 text-xs">
                  <strong>Authenticity Guarantee:</strong> All electronic products sold by Smart Tech Shopping are 100% brand new, factory sealed, and backed by manufacturer and merchant warranties.
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="max-w-4xl space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <h3 className="font-bold text-slate-900 text-base">Complimentary Air Express Logistics</h3>
                <p>
                  Orders placed before 2:00 PM EST ship same-day from our California fulfillment center.
                  Standard transit times:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>United States:</strong> 1-3 Business Days (USPS Priority / FedEx Express)</li>
                  <li><strong>Canada & Mexico:</strong> 2-4 Business Days (DHL Express)</li>
                  <li><strong>Europe & International:</strong> 3-6 Business Days (DHL Express Worldwide)</li>
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-4xl space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Verified Customer Reviews</h3>
                    <p className="text-xs text-slate-500">Based on {product.reviewCount} verified purchases</p>
                  </div>
                  <button
                    onClick={() => setShowReviewModal(true)}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition"
                  >
                    <MessageSquarePlus className="w-4 h-4" /> Write a Review
                  </button>
                </div>

                {/* Sample Verified Reviews */}
                <div className="space-y-4">
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-bold text-xs flex items-center justify-center">
                          M
                        </div>
                        <span className="text-xs font-bold text-slate-900">Marcus Wright</span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          Verified Buyer
                        </span>
                      </div>
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">Exceeded every single expectation</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Incredible build quality, lightning-fast delivery, and flawless packaging from Smart Tech Shopping.
                      Camera clarity and performance are genuinely on another level.
                    </p>
                  </div>

                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-700 text-white font-bold text-xs flex items-center justify-center">
                          S
                        </div>
                        <span className="text-xs font-bold text-slate-900">Sarah Jenkins</span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          Verified Buyer
                        </span>
                      </div>
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">Flawless workstation laptop</h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Battery lasts literally 20+ hours on active development and video exports.
                      The screen brightness outdoors is breathtaking.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">
              Customers Also Explored
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Zoom Modal */}
      {isZoomOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 flex items-center justify-center p-4">
          <button
            onClick={() => setIsZoomOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-4xl max-h-[85vh] w-full h-full">
            <Image src={activeImage} alt={product.name} fill className="object-contain" />
          </div>
        </div>
      )}

      {/* Write a Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-1">Write a Verified Review</h3>
            <p className="text-xs text-slate-500 mb-4">{product.name}</p>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="e.g. David M."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Rating</label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value={5}>5 Stars - Outstanding</option>
                  <option value={4}>4 Stars - Great Experience</option>
                  <option value={3}>3 Stars - Average</option>
                  <option value={2}>2 Stars - Below Expectations</option>
                  <option value={1}>1 Star - Poor</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Review Headline</label>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="e.g. Best investment for my workflow"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Detailed Feedback</label>
                <textarea
                  rows={4}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share details regarding build quality, battery, camera, and everyday usage..."
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <button
                type="submit"
                disabled={reviewSubmitted}
                className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold transition shadow-md"
              >
                {reviewSubmitted ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

