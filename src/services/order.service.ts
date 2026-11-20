import { connectToDatabase } from '@/lib/mongodb';
import { Order, Inventory, InventoryTransaction, AuditLog } from '@/models';
import { sendEmail, generateOrderConfirmationEmail } from '@/lib/email';
import { IOrder } from '@/types';

export async function createOrder(orderData: Partial<IOrder>) {
  const conn = await connectToDatabase();

  if (conn) {
    try {
      const order = new Order(orderData);
      const savedOrder = await order.save();

      // Update inventory and log transaction for each item
      for (const item of order.items) {
        try {
          await Inventory.findOneAndUpdate(
            { sku: item.sku },
            { $inc: { quantity: -item.quantity, reservedQuantity: item.quantity } }
          );

          await InventoryTransaction.create({
            sku: item.sku,
            type: 'sale',
            quantityDelta: -item.quantity,
            referenceOrderNumber: order.orderNumber,
            notes: `Sold via Order #${order.orderNumber}`,
          });
        } catch (invErr) {
          console.warn('Inventory update notice:', invErr);
        }
      }

      // Log in audit log
      await AuditLog.create({
        action: 'order.create',
        performedBy: {
          email: order.customer.email,
          name: order.customer.fullName,
          role: 'Customer',
        },
        entity: 'Order',
        entityId: savedOrder._id.toString(),
        details: { orderNumber: order.orderNumber, grandTotal: order.grandTotal },
      });

      // Send transactional confirmation email
      try {
        const emailHtml = generateOrderConfirmationEmail(savedOrder);
        await sendEmail({
          to: order.customer.email,
          subject: `Order Confirmed: #${order.orderNumber} - Smart Tech Shopping`,
          html: emailHtml,
        });
      } catch (mailErr) {
        console.error('Failed to dispatch order email:', mailErr);
      }

      return JSON.parse(JSON.stringify(savedOrder));
    } catch (err) {
      console.error('Error saving order to MongoDB:', err);
      throw err;
    }
  }

  // Dev fallback response if DB is offline
  return {
    _id: `ord_${Date.now()}`,
    ...orderData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function getOrders(params: {
  userId?: string;
  email?: string;
  page?: number;
  limit?: number;
  status?: string;
}) {
  const page = Math.max(1, params.page || 1);
  const limit = Math.max(1, Math.min(100, params.limit || 20));
  const skip = (page - 1) * limit;

  const conn = await connectToDatabase();
  if (conn) {
    try {
      const filter: any = {};
      if (params.userId) filter['customer.userId'] = params.userId;
      if (params.email) filter['customer.email'] = params.email;
      if (params.status) filter.fulfillmentStatus = params.status;

      const total = await Order.countDocuments(filter);
      const orders = await Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean();

      return {
        orders: JSON.parse(JSON.stringify(orders)),
        pagination: { total, page, limit, totalPages: Math.ceil(total / limit) },
      };
    } catch (err) {
      console.error('Error fetching orders:', err);
    }
  }

  return {
    orders: [],
    pagination: { total: 0, page: 1, limit, totalPages: 0 },
  };
}

export async function getOrderByNumber(orderNumber: string) {
  const conn = await connectToDatabase();
  if (conn) {
    try {
      const order = await Order.findOne({ orderNumber }).lean();
      if (order) return JSON.parse(JSON.stringify(order));
    } catch (err) {
      console.error('Error fetching order by number:', err);
    }
  }
  return null;
}

export async function updateOrderFulfillment(
  orderNumber: string,
  updates: {
    fulfillmentStatus: string;
    carrier?: string;
    trackingNumber?: string;
    notes?: string;
  }
) {
  const conn = await connectToDatabase();
  if (conn) {
    const updatePayload: any = {
      fulfillmentStatus: updates.fulfillmentStatus,
    };
    if (updates.carrier || updates.trackingNumber) {
      updatePayload['shipmentDetails.carrier'] = updates.carrier;
      updatePayload['shipmentDetails.trackingNumber'] = updates.trackingNumber;
      updatePayload['shipmentDetails.shippedAt'] = new Date();
    }
    if (updates.notes) {
      updatePayload.notes = updates.notes;
    }

    const updated = await Order.findOneAndUpdate({ orderNumber }, updatePayload, { new: true });
    return updated ? JSON.parse(JSON.stringify(updated)) : null;
  }
  return null;
}

