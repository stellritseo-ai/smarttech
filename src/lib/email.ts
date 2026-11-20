/**
 * Email notifications service for Smart Tech Shopping
 * Handles customer order confirmations, shipping updates, registration, and password resets.
 */

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailParams): Promise<{ success: boolean; id?: string }> {
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!resendApiKey) {
    console.log(`[EMAIL DISPATCH] To: ${to} | Subject: "${subject}" (Resend API key not configured, logged in dev)`);
    return { success: true, id: `mock-${Date.now()}` };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'Smart Tech Shopping <orders@smarttechshopping.com>',
        to: [to],
        subject,
        html,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error('Failed to send email via Resend:', data);
      return { success: false };
    }

    return { success: true, id: data.id };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false };
  }
}

export function generateOrderConfirmationEmail(order: any): string {
  const itemsHtml = order.items
    .map(
      (item: any) => `
    <tr>
      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
        <p style="margin: 0; font-weight: 600; color: #0f172a;">${item.productName}</p>
        ${item.variantTitle ? `<p style="margin: 2px 0 0; font-size: 13px; color: #64748b;">${item.variantTitle}</p>` : ''}
        <p style="margin: 2px 0 0; font-size: 13px; color: #64748b;">Qty: ${item.quantity}</p>
      </td>
      <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; text-align: right; font-weight: 600; color: #0f172a;">
        $${(item.unitPrice * item.quantity).toFixed(2)}
      </td>
    </tr>
  `
    )
    .join('');

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation - Smart Tech Shopping</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden;">
          <div style="background: #0f172a; padding: 24px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">SMART TECH SHOPPING</h1>
            <p style="color: #38bdf8; margin: 6px 0 0; font-size: 14px;">Technology That Moves You Forward</p>
          </div>
          <div style="padding: 32px 24px;">
            <h2 style="margin-top: 0; color: #0f172a; font-size: 20px;">Thank you for your order!</h2>
            <p style="color: #475569; font-size: 15px; line-height: 1.5;">
              Hi ${order.customer.fullName}, we've received your order <strong>#${order.orderNumber}</strong> and our logistics team is currently preparing it for dispatch.
            </p>

            <div style="background: #f1f5f9; padding: 16px; border-radius: 8px; margin: 24px 0;">
              <p style="margin: 0; font-size: 13px; color: #64748b; text-transform: uppercase; font-weight: 600;">Order Summary</p>
              <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
                ${itemsHtml}
              </table>
              <div style="margin-top: 16px; border-top: 2px solid #cbd5e1; padding-top: 12px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 14px; color: #475569;">
                  <span>Subtotal:</span>
                  <span>$${order.subtotal.toFixed(2)}</span>
                </div>
                ${order.discountAmount > 0 ? `
                  <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 14px; color: #16a34a;">
                    <span>Discount:</span>
                    <span>-$${order.discountAmount.toFixed(2)}</span>
                  </div>
                ` : ''}
                <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 14px; color: #475569;">
                  <span>Shipping:</span>
                  <span>${order.shippingAmount === 0 ? 'FREE' : `$${order.shippingAmount.toFixed(2)}`}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 14px; color: #475569;">
                  <span>Estimated Tax:</span>
                  <span>$${order.taxAmount.toFixed(2)}</span>
                </div>
                <div style="display: flex; justify-content: space-between; margin-top: 12px; font-size: 18px; font-weight: 700; color: #0f172a;">
                  <span>Total:</span>
                  <span>$${order.grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div style="margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 16px; font-size: 14px; color: #64748b;">
              <p style="margin: 0;"><strong>Shipping To:</strong></p>
              <p style="margin: 4px 0 0; color: #334155;">
                ${order.shippingAddress.fullName}<br>
                ${order.shippingAddress.street}${order.shippingAddress.apartment ? `, ${order.shippingAddress.apartment}` : ''}<br>
                ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.postalCode}<br>
                ${order.shippingAddress.country}
              </p>
            </div>
          </div>
          <div style="background: #f8fafc; padding: 20px 24px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 13px; color: #94a3b8;">
            <p style="margin: 0;">Smart Tech Shopping Inc. &bull; 2-Year Warranty &bull; 30-Day Money Back Guarantee</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

