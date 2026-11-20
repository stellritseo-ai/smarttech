import mongoose, { Schema, Document, Model } from 'mongoose';

// 2. customerProfiles
const CustomerProfileSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    preferences: {
      newsletter: { type: Boolean, default: true },
      notifications: { type: Boolean, default: true },
      currency: { type: String, default: 'USD' },
    },
    defaultShippingAddress: { type: Schema.Types.ObjectId, ref: 'Address' },
    defaultBillingAddress: { type: Schema.Types.ObjectId, ref: 'Address' },
    totalSpent: { type: Number, default: 0 },
    ordersCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// 3. addresses
const AddressSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    street: { type: String, required: true },
    apartment: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true, default: 'United States' },
    isDefault: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// 10. carts
const CartSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', index: true },
    sessionId: { type: String, index: true },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
        variantId: { type: String },
        variantTitle: { type: String },
        name: { type: String, required: true },
        slug: { type: String, required: true },
        sku: { type: String, required: true },
        image: { type: String, required: true },
        price: { type: Number, required: true },
        regularPrice: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 },
      },
    ],
    couponCode: { type: String },
    lastActiveAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// 11. wishlists
const WishlistSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    productIds: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
  },
  { timestamps: true }
);

// 13. payments
const PaymentSchema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    orderNumber: { type: String, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    status: {
      type: String,
      enum: ['pending', 'authorized', 'captured', 'failed', 'refunded'],
      default: 'pending',
    },
    gateway: { type: String, enum: ['stripe', 'paypal', 'manual', 'cod'], required: true },
    transactionId: { type: String, index: true },
    gatewayResponse: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

// 14. refunds
const RefundSchema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    paymentId: { type: Schema.Types.ObjectId, ref: 'Payment' },
    amount: { type: Number, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ['pending', 'completed', 'declined'], default: 'completed' },
    refundTransactionId: { type: String },
  },
  { timestamps: true }
);

// 15. shipments
const ShipmentSchema = new Schema(
  {
    orderId: { type: Schema.Types.ObjectId, ref: 'Order', required: true, index: true },
    orderNumber: { type: String, required: true },
    carrier: { type: String, required: true },
    trackingNumber: { type: String, required: true, index: true },
    trackingUrl: { type: String },
    shippedAt: { type: Date, default: Date.now },
    estimatedDelivery: { type: Date },
    deliveredAt: { type: Date },
    status: {
      type: String,
      enum: ['label_created', 'in_transit', 'out_for_delivery', 'delivered', 'failed'],
      default: 'in_transit',
    },
  },
  { timestamps: true }
);

// 16. coupons
const CouponSchema = new Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true, index: true },
    discountType: { type: String, enum: ['percentage', 'fixed'], required: true },
    discountValue: { type: Number, required: true, min: 0 },
    minimumSpend: { type: Number, default: 0 },
    maximumDiscount: { type: Number },
    expiryDate: { type: Date },
    usageLimit: { type: Number },
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

// 17. promotions
const PromotionSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    discountPercentage: { type: Number, required: true },
    applicableCategories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
    applicableProducts: [{ type: Schema.Types.ObjectId, ref: 'Product' }],
    bannerImage: { type: String },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const CustomerProfile: Model<any> =
  mongoose.models.CustomerProfile || mongoose.model('CustomerProfile', CustomerProfileSchema);
export const Address: Model<any> =
  mongoose.models.Address || mongoose.model('Address', AddressSchema);
export const Cart: Model<any> =
  mongoose.models.Cart || mongoose.model('Cart', CartSchema);
export const Wishlist: Model<any> =
  mongoose.models.Wishlist || mongoose.model('Wishlist', WishlistSchema);
export const Payment: Model<any> =
  mongoose.models.Payment || mongoose.model('Payment', PaymentSchema);
export const Refund: Model<any> =
  mongoose.models.Refund || mongoose.model('Refund', RefundSchema);
export const Shipment: Model<any> =
  mongoose.models.Shipment || mongoose.model('Shipment', ShipmentSchema);
export const Coupon: Model<any> =
  mongoose.models.Coupon || mongoose.model('Coupon', CouponSchema);
export const Promotion: Model<any> =
  mongoose.models.Promotion || mongoose.model('Promotion', PromotionSchema);

