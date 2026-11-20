import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICategoryDocument extends Document {
  name: string;
  slug: string;
  description?: string;
  image?: {
    publicId: string;
    url: string;
    secureUrl: string;
    altText?: string;
  };
  parentId?: mongoose.Types.ObjectId | null;
  featured: boolean;
  displayOrder: number;
  seoTitle?: string;
  seoDescription?: string;
}

const CategorySchema = new Schema<ICategoryDocument>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, trim: true },
    image: {
      publicId: String,
      url: String,
      secureUrl: String,
      altText: String,
    },
    parentId: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
    featured: { type: Boolean, default: true, index: true },
    displayOrder: { type: Number, default: 0 },
    seoTitle: { type: String, trim: true },
    seoDescription: { type: String, trim: true },
  },
  { timestamps: true }
);

export const Category: Model<ICategoryDocument> =
  mongoose.models.Category || mongoose.model<ICategoryDocument>('Category', CategorySchema);

export default Category;

