# Smart Tech Shopping — Premium Custom E-Commerce Platform

A production-grade, independent e-commerce platform built from scratch with **React 18**, **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **MongoDB Atlas (Mongoose ODM)**, and **Cloudinary**.

---

## 🚀 Key Platform Features

1. **Custom Architecture from Scratch**:
   - Zero dependence on Shopify, WooCommerce, or hosted monoliths.
   - 100% custom backend with Next.js Server Components, API route handlers, and server-side validation.

2. **MongoDB Atlas Multi-Collection Architecture (24 Collections)**:
   - `users`, `customerProfiles`, `addresses`, `products`, `categories`, `brands`, `productVariants`, `inventory`, `inventoryTransactions`, `carts`, `wishlists`, `orders`, `payments`, `refunds`, `shipments`, `coupons`, `promotions`, `reviews`, `blogPosts`, `blogCategories`, `newsletterSubscribers`, `homepageBanners`, `storeSettings`, and `auditLogs`.
   - Comprehensive Mongoose schemas with compound indexes, unique constraints, and population.

3. **Cloudinary Asset Storage**:
   - Secure server-signed client uploads (`/api/uploads/sign`).
   - Automated WebP/AVIF format optimization and responsive image sizing.

4. **Complete Storefront**:
   - Apple / Best Buy high-tech design aesthetic (pure white `#ffffff`, deep charcoal `#0f172a`, and restrained electric blue accents).
   - Live search with instant autocomplete dropdown suggestions.
   - Department mega menu and product filtering (category, brand, price range, sorting).
   - Product detail page with image gallery zoom lightbox, live variant switching, specs table, verified customer reviews modal, and related tech.
   - Slide-over quick cart drawer with free shipping progress meter.
   - Multi-step checkout (Contact &rarr; Shipping &rarr; Delivery speed &rarr; Secure card/COD/wire authorization).
   - Order confirmation with printable tax invoice receipt.
   - Customer account portal with past orders and real-time shipment status tracker (`/track-order`).
   - Tech Journal editorial blog with Schema.org JSON-LD Article metadata.

5. **Custom Admin Dashboard (`/admin`)**:
   - Real-time revenue, order, and customer KPI statistics.
   - Interactive weekly sales trajectory chart.
   - Product manager with Cloudinary direct upload integration.
   - Category and department taxonomy manager.
   - Order fulfillment manager (update status to Shipped/Delivered, input carrier & tracking number).
   - Inventory SKU tracker with stock level adjustments.
   - Customer CRM directory.
   - Content & Banner CMS.
   - Store settings editor (currency, tax percentage, free shipping threshold).
   - One-click MongoDB Atlas 24-collection seeder & diagnostics tool (`/admin/seed`).

---

## 🔑 Default Credentials

- **Admin Account**: `admin@smarttechshopping.com` | Password: `Admin@123456`
- **Customer Account**: `customer@smarttechshopping.com` | Password: `Customer@123456`

---

## 🛠️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Add your **MongoDB Atlas** connection string (`MONGODB_URI`) and **Cloudinary** keys.

### 3. Seed the Database
You can initialize and populate all 24 collections either:
- Via Admin UI: Visit `/admin/seed` and click **Run Safe Seed**.
- Via API: Send a POST request to `/api/seed`.

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
npm run start
```
