'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ICartItem, IProduct, IProductVariant } from '@/types';
import { calculateOrderTotals } from '@/lib/utils';

interface CartContextType {
  items: ICartItem[];
  addItem: (product: IProduct, variant?: IProductVariant | null, quantity?: number) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, variantId: string | undefined, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  couponCode: string;
  discountAmount: number;
  applyCoupon: (code: string) => Promise<{ success: boolean; message: string }>;
  removeCoupon: () => void;
  itemCount: number;
  subtotal: number;
  taxAmount: number;
  shippingAmount: number;
  grandTotal: number;
  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ICartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('sts_cart');
      if (savedCart) setItems(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem('sts_wishlist');
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedCoupon = localStorage.getItem('sts_coupon');
      if (savedCoupon) {
        const parsed = JSON.parse(savedCoupon);
        setCouponCode(parsed.code || '');
        setDiscountAmount(parsed.discountAmount || 0);
      }
    } catch (e) {
      console.warn('Storage read failed', e);
    }
    setMounted(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem('sts_cart', JSON.stringify(items));
    } catch (e) {}
  }, [items, mounted]);

  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem('sts_wishlist', JSON.stringify(wishlist));
    } catch (e) {}
  }, [wishlist, mounted]);

  const addItem = (product: IProduct, variant?: IProductVariant | null, quantity: number = 1) => {
    setItems((prev) => {
      const variantId = variant?._id || variant?.sku;
      const existingIndex = prev.findIndex(
        (i) => i.productId === product._id && i.variantId === variantId
      );

      const price = variant?.price ?? (product.salePrice || product.regularPrice);
      const regularPrice = variant?.compareAtPrice ?? product.regularPrice;
      const image = variant?.image?.url || product.images?.[0]?.url || '/placeholder.png';

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      return [
        ...prev,
        {
          productId: product._id,
          variantId,
          variantTitle: variant?.title,
          name: product.name,
          slug: product.slug,
          sku: variant?.sku || product.sku,
          image,
          price,
          regularPrice,
          quantity,
          stockQuantity: variant?.inventoryQuantity ?? product.stockQuantity,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const removeItem = (productId: string, variantId?: string) => {
    setItems((prev) =>
      prev.filter((i) => !(i.productId === productId && i.variantId === variantId))
    );
  };

  const updateQuantity = (productId: string, variantId: string | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, variantId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variantId === variantId ? { ...i, quantity } : i
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setDiscountAmount(0);
    try {
      localStorage.removeItem('sts_cart');
      localStorage.removeItem('sts_coupon');
    } catch (e) {}
  };

  const applyCoupon = async (code: string) => {
    try {
      const currentSubtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, subtotal: currentSubtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, message: data.message || 'Invalid coupon' };
      }

      setCouponCode(data.code);
      setDiscountAmount(data.discountAmount);
      localStorage.setItem('sts_coupon', JSON.stringify({ code: data.code, discountAmount: data.discountAmount }));
      return { success: true, message: data.message };
    } catch (e: any) {
      return { success: false, message: e.message || 'Network error' };
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountAmount(0);
    localStorage.removeItem('sts_coupon');
  };

  // Wishlist actions
  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const rawSubtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingFee = rawSubtotal >= 99 || rawSubtotal === 0 ? 0 : 9.99;
  const totals = calculateOrderTotals(items, discountAmount, 8.5, shippingFee);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        couponCode,
        discountAmount,
        applyCoupon,
        removeCoupon,
        itemCount,
        subtotal: totals.subtotal,
        taxAmount: totals.taxAmount,
        shippingAmount: totals.shippingAmount,
        grandTotal: totals.grandTotal,
        wishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
