import mongoose, { Schema, Document, Model } from 'mongoose';

// 19. blogPosts
export interface IBlogPostDocument extends Document {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  featuredImage: {
    publicId: string;
    url: string;
    secureUrl: string;
    altText?: string;
  };
  author: {
    name: string;
    role?: string;
    avatar?: string;
  };
  readTime: string;
  tags: string[];
  isPublished: boolean;
  publishedAt?: Date;
  createdAt: Date;
}

const BlogPostSchema = new Schema<IBlogPostDocument>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    featuredImage: {
      publicId: { type: String, required: true },
      url: { type: String, required: true },
      secureUrl: { type: String, required: true },
      altText: { type: String },
    },
    author: {
      name: { type: String, default: 'Editorial Team' },
      role: { type: String, default: 'Tech Specialist' },
      avatar: { type: String },
    },
    readTime: { type: String, default: '4 min read' },
    tags: [{ type: String }],
    isPublished: { type: Boolean, default: true, index: true },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// 20. blogCategories
const BlogCategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String },
  },
  { timestamps: true }
);

// 21. newsletterSubscribers
const NewsletterSubscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    isActive: { type: Boolean, default: true },
    source: { type: String, default: 'footer_subscribe' },
  },
  { timestamps: true }
);

// 22. homepageBanners
const HomepageBannerSchema = new Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    tag: { type: String },
    ctaText: { type: String, default: 'Shop Now' },
    ctaLink: { type: String, default: '/products' },
    image: {
      publicId: { type: String, required: true },
      url: { type: String, required: true },
      secureUrl: { type: String, required: true },
      altText: { type: String },
    },
    position: {
      type: String,
      enum: ['hero', 'promo_bar', 'category_feature', 'mid_grid'],
      default: 'hero',
    },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const BlogPost: Model<IBlogPostDocument> =
  mongoose.models.BlogPost || mongoose.model<IBlogPostDocument>('BlogPost', BlogPostSchema);

export const BlogCategory: Model<any> =
  mongoose.models.BlogCategory || mongoose.model('BlogCategory', BlogCategorySchema);

export const NewsletterSubscriber: Model<any> =
  mongoose.models.NewsletterSubscriber ||
  mongoose.model('NewsletterSubscriber', NewsletterSubscriberSchema);

export const HomepageBanner: Model<any> =
  mongoose.models.HomepageBanner || mongoose.model('HomepageBanner', HomepageBannerSchema);

