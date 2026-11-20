import mongoose, { Schema, Document, Model } from 'mongoose';

// 23. storeSettings
const StoreSettingsSchema = new Schema(
  {
    storeName: { type: String, default: 'Smart Tech Shopping' },
    storeEmail: { type: String, default: 'support@smarttechshopping.com' },
    storePhone: { type: String, default: '+1 (800) 555-TECH' },
    storeAddress: { type: String, default: '100 Silicon Way, San Francisco, CA 94107' },
    currency: { type: String, default: 'USD' },
    currencySymbol: { type: String, default: '$' },
    freeShippingThreshold: { type: Number, default: 99 },
    standardShippingFee: { type: Number, default: 9.99 },
    expressShippingFee: { type: Number, default: 19.99 },
    taxRatePercentage: { type: Number, default: 8.5 },
    maintenanceMode: { type: Boolean, default: false },
    announcementBarText: {
      type: String,
      default: '🚀 Free Worldwide Express Shipping on Orders Over $99 | 2-Year Full Hardware Warranty',
    },
    announcementBarActive: { type: Boolean, default: true },
    socialLinks: {
      twitter: { type: String, default: 'https://twitter.com' },
      facebook: { type: String, default: 'https://facebook.com' },
      instagram: { type: String, default: 'https://instagram.com' },
      youtube: { type: String, default: 'https://youtube.com' },
    },
  },
  { timestamps: true }
);

// 24. auditLogs
const AuditLogSchema = new Schema(
  {
    action: { type: String, required: true }, // e.g., 'product.create', 'order.fulfill'
    performedBy: {
      userId: { type: Schema.Types.ObjectId, ref: 'User' },
      name: { type: String },
      email: { type: String },
      role: { type: String },
    },
    entity: { type: String, required: true }, // 'Product', 'Order', etc.
    entityId: { type: String },
    details: { type: Schema.Types.Mixed },
    ipAddress: { type: String },
  },
  { timestamps: true }
);

AuditLogSchema.index({ createdAt: -1 });

export const StoreSettings: Model<any> =
  mongoose.models.StoreSettings || mongoose.model('StoreSettings', StoreSettingsSchema);

export const AuditLog: Model<any> =
  mongoose.models.AuditLog || mongoose.model('AuditLog', AuditLogSchema);

