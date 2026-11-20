import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBrandDocument extends Document {
  name: string;
  slug: string;
  description?: string;
  logo?: {
    publicId: string;
    url: string;
    secureUrl: string;
  };
  website?: string;
  isFeatured: boolean;
}

const BrandSchema = new Schema<IBrandDocument>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, trim: true },
    logo: {
      publicId: String,
      url: String,
      secureUrl: String,
    },
    website: { type: String, trim: true },
    isFeatured: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Brand: Model<IBrandDocument> =
  mongoose.models.Brand || mongoose.model<IBrandDocument>('Brand', BrandSchema);

export default Brand;

