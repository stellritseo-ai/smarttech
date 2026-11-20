import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProductDocument extends Document {
  name: string;
  slug: string;
  sku: string;
  brand: mongoose.Types.ObjectId | string;
  category: mongoose.Types.ObjectId | string;
  subCategory?: string;
  shortDescription: string;
  fullDescription: string;
  images: {
    publicId: string;
    url: string;
    secureUrl: string;
    altText?: string;
    isPrimary?: boolean;
    displayOrder?: number;
  }[];
  specifications: { key: string; value: string; group?: string }[];
  regularPrice: number;
  salePrice?: number;
  costPrice?: number;
  currency: string;
  stockQuantity: number;
  hasVariants: boolean;
  variants?: {
    sku: string;
    title: string;
    price: number;
    compareAtPrice?: number;
    inventoryQuantity: number;
    attributes: Record<string, string>;
    image?: any;
  }[];
  status: 'draft' | 'active' | 'archived';
  isFeatured: boolean;
  isNewArrival: boolean;
  isTrending: boolean;
  rating: number;
  reviewCount: number;
  seoTitle?: string;
  seoDescription?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProductDocument>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    sku: { type: String, required: true, unique: true, index: true },
    brand: { type: Schema.Types.ObjectId, ref: 'Brand', required: true, index: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    subCategory: { type: String, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    fullDescription: { type: String, required: true },
    images: [
      {
        publicId: { type: String, required: true },
        url: { type: String, required: true },
        secureUrl: { type: String, required: true },
        altText: { type: String, default: '' },
        isPrimary: { type: Boolean, default: false },
        displayOrder: { type: Number, default: 0 },
      },
    ],
    specifications: [
      {
        key: { type: String, required: true },
        value: { type: String, required: true },
        group: { type: String, default: 'General' },
      },
    ],
    regularPrice: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0 },
    costPrice: { type: Number, min: 0 },
    currency: { type: String, default: 'USD' },
    stockQuantity: { type: Number, required: true, default: 0, min: 0 },
    hasVariants: { type: Boolean, default: false },
    variants: [
      {
        sku: { type: String, required: true },
        title: { type: String, required: true },
        price: { type: Number, required: true },
        compareAtPrice: { type: Number },
        inventoryQuantity: { type: Number, default: 0 },
        attributes: { type: Map, of: String },
        image: { type: Schema.Types.Mixed },
      },
    ],
    status: {
      type: String,
      enum: ['draft', 'active', 'archived'],
      default: 'active',
      index: true,
    },
    isFeatured: { type: Boolean, default: false, index: true },
    isNewArrival: { type: Boolean, default: false, index: true },
    isTrending: { type: Boolean, default: false, index: true },
    rating: { type: Number, default: 5, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    seoTitle: { type: String, trim: true },
    seoDescription: { type: String, trim: true },
    tags: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

// Compound text index for search
ProductSchema.index({
  name: 'text',
  shortDescription: 'text',
  fullDescription: 'text',
  tags: 'text',
  sku: 'text',
});

// Compound indexing for catalog browsing
ProductSchema.index({ category: 1, status: 1, isFeatured: -1 });
ProductSchema.index({ brand: 1, status: 1 });
ProductSchema.index({ regularPrice: 1 });

export const Product: Model<IProductDocument> =
  mongoose.models.Product || mongoose.model<IProductDocument>('Product', ProductSchema);

export default Product;

