import mongoose, { Schema, Document, Model } from 'mongoose';

// 8. inventory
export interface IInventoryDocument extends Document {
  productId: mongoose.Types.ObjectId;
  variantId?: mongoose.Types.ObjectId;
  sku: string;
  quantity: number;
  reservedQuantity: number;
  safetyStock: number;
  lowStockThreshold: number;
  location: string;
  updatedAt: Date;
}

const InventorySchema = new Schema<IInventoryDocument>(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
    variantId: { type: Schema.Types.ObjectId, ref: 'ProductVariant' },
    sku: { type: String, required: true, unique: true, index: true },
    quantity: { type: Number, required: true, default: 0, min: 0 },
    reservedQuantity: { type: Number, default: 0, min: 0 },
    safetyStock: { type: Number, default: 5 },
    lowStockThreshold: { type: Number, default: 10 },
    location: { type: String, default: 'Main Warehouse' },
  },
  { timestamps: true }
);

// 9. inventoryTransactions
export interface IInventoryTransactionDocument extends Document {
  inventoryId: mongoose.Types.ObjectId;
  sku: string;
  type: 'initial' | 'sale' | 'restock' | 'adjustment' | 'return';
  quantityDelta: number;
  referenceOrderNumber?: string;
  notes?: string;
  performedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const InventoryTransactionSchema = new Schema<IInventoryTransactionDocument>(
  {
    inventoryId: { type: Schema.Types.ObjectId, ref: 'Inventory', required: true },
    sku: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: ['initial', 'sale', 'restock', 'adjustment', 'return'],
      required: true,
    },
    quantityDelta: { type: Number, required: true },
    referenceOrderNumber: { type: String },
    notes: { type: String },
    performedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// 7. productVariants
export interface IProductVariantDocument extends Document {
  productId: mongoose.Types.ObjectId;
  sku: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  costPrice?: number;
  attributes: Record<string, string>;
  image?: any;
  barcode?: string;
  isActive: boolean;
}

const ProductVariantSchema = new Schema<IProductVariantDocument>(
  {
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
    sku: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    compareAtPrice: { type: Number },
    costPrice: { type: Number },
    attributes: { type: Map, of: String },
    image: { type: Schema.Types.Mixed },
    barcode: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Inventory: Model<IInventoryDocument> =
  mongoose.models.Inventory || mongoose.model<IInventoryDocument>('Inventory', InventorySchema);

export const InventoryTransaction: Model<IInventoryTransactionDocument> =
  mongoose.models.InventoryTransaction ||
  mongoose.model<IInventoryTransactionDocument>('InventoryTransaction', InventoryTransactionSchema);

export const ProductVariant: Model<IProductVariantDocument> =
  mongoose.models.ProductVariant ||
  mongoose.model<IProductVariantDocument>('ProductVariant', ProductVariantSchema);

