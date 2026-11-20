export type UserRole = 'Super Admin' | 'Admin' | 'Product Manager' | 'Order Manager' | 'Customer';

export interface IUser {
  _id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatar?: string;
  isEmailVerified: boolean;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface IAddress {
  _id?: string;
  userId?: string;
  fullName: string;
  phone: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault?: boolean;
}

export interface ICloudinaryAsset {
  publicId: string;
  url: string;
  secureUrl: string;
  format?: string;
  width?: number;
  height?: number;
  altText?: string;
  folder?: string;
  createdAt?: string;
}

export interface IProductVariant {
  _id?: string;
  sku: string;
  title: string; // e.g. "Space Black / 256GB"
  price: number;
  compareAtPrice?: number;
  costPrice?: number;
  inventoryQuantity: number;
  attributes: Record<string, string>; // { Color: "Space Black", Storage: "256GB" }
  image?: ICloudinaryAsset;
  barcode?: string;
}

export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  sku: string;
  brand: string | { _id: string; name: string; slug: string; logo?: string };
  category: string | { _id: string; name: string; slug: string };
  subCategory?: string;
  shortDescription: string;
  fullDescription: string;
  images: ICloudinaryAsset[];
  specifications: { key: string; value: string; group?: string }[];
  regularPrice: number;
  salePrice?: number;
  costPrice?: number;
  currency: string;
  stockQuantity: number;
  hasVariants: boolean;
  variants?: IProductVariant[];
  status: 'draft' | 'active' | 'archived';
  isFeatured: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  rating: number;
  reviewCount: number;
  seoTitle?: string;
  seoDescription?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: ICloudinaryAsset;
  parentId?: string | null;
  featured?: boolean;
  displayOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface IBrand {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  logo?: ICloudinaryAsset;
  website?: string;
  isFeatured?: boolean;
}

export interface IOrderItem {
  productId: string;
  productName: string;
  productSlug: string;
  sku: string;
  variantId?: string;
  variantTitle?: string;
  image: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface IOrder {
  _id: string;
  orderNumber: string;
  customer: {
    userId?: string;
    fullName: string;
    email: string;
    phone: string;
  };
  shippingAddress: IAddress;
  billingAddress: IAddress;
  items: IOrderItem[];
  subtotal: number;
  discountAmount: number;
  couponCode?: string;
  taxAmount: number;
  shippingAmount: number;
  grandTotal: number;
  currency: string;
  paymentStatus: 'pending' | 'authorized' | 'paid' | 'failed' | 'refunded';
  fulfillmentStatus: 'unfulfilled' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'stripe' | 'card' | 'cod' | 'paypal' | 'bank_transfer';
  paymentDetails?: {
    transactionId?: string;
    paidAt?: string;
    receiptUrl?: string;
  };
  shipmentDetails?: {
    carrier?: string;
    trackingNumber?: string;
    trackingUrl?: string;
    shippedAt?: string;
    estimatedDelivery?: string;
  };
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICartItem {
  productId: string;
  variantId?: string;
  variantTitle?: string;
  name: string;
  slug: string;
  sku: string;
  image: string;
  price: number;
  regularPrice: number;
  quantity: number;
  stockQuantity: number;
}

export interface ICoupon {
  _id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minimumSpend?: number;
  maximumDiscount?: number;
  expiryDate?: string;
  usageLimit?: number;
  usedCount: number;
  isActive: boolean;
}

export interface IReview {
  _id: string;
  productId: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  rating: number;
  title: string;
  comment: string;
  isVerifiedPurchase: boolean;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface IBlogPost {
  _id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  featuredImage: ICloudinaryAsset;
  author: {
    name: string;
    role?: string;
    avatar?: string;
  };
  readTime: string;
  tags: string[];
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
}

export interface IHomepageBanner {
  _id: string;
  title: string;
  subtitle: string;
  tag?: string;
  ctaText: string;
  ctaLink: string;
  image: ICloudinaryAsset;
  position: 'hero' | 'promo_bar' | 'category_feature' | 'mid_grid';
  displayOrder: number;
  isActive: boolean;
}

export interface IStoreSettings {
  storeName: string;
  storeEmail: string;
  storePhone: string;
  storeAddress: string;
  currency: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  standardShippingFee: number;
  expressShippingFee: number;
  taxRatePercentage: number;
  maintenanceMode: boolean;
  announcementBarText?: string;
  announcementBarActive: boolean;
  socialLinks: {
    twitter?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
}

