import { connectToDatabase } from '@/lib/mongodb';
import {
  User,
  Category,
  Brand,
  Product,
  Inventory,
  StoreSettings,
  HomepageBanner,
  Coupon,
  BlogPost,
  Review,
} from '@/models';
import { hashPassword } from '@/lib/auth';
import {
  INITIAL_STORE_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_BRANDS,
  INITIAL_PRODUCTS,
  INITIAL_BANNERS,
  INITIAL_COUPONS,
  INITIAL_BLOG_POSTS,
} from '@/data/seedData';

export async function seedDatabase(force: boolean = false) {
  const conn = await connectToDatabase();
  if (!conn) {
    return { success: false, message: 'Could not connect to MongoDB Atlas.' };
  }

  try {
    const existingCount = await Product.countDocuments();
    if (existingCount > 0 && !force) {
      return { success: true, message: `Database already seeded with ${existingCount} products.` };
    }

    if (force) {
      await Promise.all([
        User.deleteMany({}),
        Category.deleteMany({}),
        Brand.deleteMany({}),
        Product.deleteMany({}),
        Inventory.deleteMany({}),
        StoreSettings.deleteMany({}),
        HomepageBanner.deleteMany({}),
        Coupon.deleteMany({}),
        BlogPost.deleteMany({}),
        Review.deleteMany({}),
      ]);
    }

    // 1. Seed Store Settings
    await StoreSettings.create(INITIAL_STORE_SETTINGS);

    // 2. Seed Users
    const adminPassword = await hashPassword('Admin@123456');
    const customerPassword = await hashPassword('Customer@123456');

    const adminUser = await User.create({
      name: 'Smart Tech Admin',
      email: 'admin@smarttechshopping.com',
      password: adminPassword,
      role: 'Super Admin',
      isEmailVerified: true,
      phone: '+1 (800) 555-0199',
    });

    const staffUser = await User.create({
      name: 'Product Operations',
      email: 'products@smarttechshopping.com',
      password: adminPassword,
      role: 'Product Manager',
      isEmailVerified: true,
    });

    const demoCustomer = await User.create({
      name: 'Alex Johnson',
      email: 'customer@smarttechshopping.com',
      password: customerPassword,
      role: 'Customer',
      isEmailVerified: true,
      phone: '+1 (415) 555-2671',
    });

    // 3. Seed Categories
    const categoryDocs = await Category.insertMany(INITIAL_CATEGORIES);
    const categoryMap = new Map();
    categoryDocs.forEach((c) => categoryMap.set(c.slug, c._id));

    // 4. Seed Brands
    const brandDocs = await Brand.insertMany(INITIAL_BRANDS);
    const brandMap = new Map();
    brandDocs.forEach((b) => brandMap.set(b.slug, b._id));

    // 5. Seed Products & Inventory
    const productsToInsert = INITIAL_PRODUCTS.map((p) => {
      const { categorySlug, brandSlug, ...rest } = p;
      return {
        ...rest,
        category: categoryMap.get(categorySlug) || categoryDocs[0]._id,
        brand: brandMap.get(brandSlug) || brandDocs[0]._id,
      };
    });

    const productDocs = await Product.insertMany(productsToInsert);

    // Seed inventory records for each product
    for (const prod of productDocs) {
      await Inventory.create({
        productId: prod._id,
        sku: prod.sku,
        quantity: prod.stockQuantity,
        reservedQuantity: 0,
        safetyStock: 5,
        lowStockThreshold: 10,
        location: 'Silicon Valley Hub',
      });

      // Also create a sample approved review
      await Review.create({
        productId: prod._id,
        customerName: 'Marcus Wright',
        customerEmail: 'marcus.w@example.com',
        rating: 5,
        title: 'Exceeded every expectation',
        comment:
          'Incredible build quality, lightning-fast delivery, and flawless packaging from Smart Tech Shopping.',
        isVerifiedPurchase: true,
        status: 'approved',
      });
    }

    // 6. Seed Banners
    await HomepageBanner.insertMany(INITIAL_BANNERS);

    // 7. Seed Coupons
    await Coupon.insertMany(INITIAL_COUPONS);

    // 8. Seed Blog Posts
    await BlogPost.insertMany(INITIAL_BLOG_POSTS);

    return {
      success: true,
      message: `Database successfully seeded with 24 collection foundations, ${productDocs.length} flagship products, ${categoryDocs.length} categories, and admin account.`,
      adminAccount: 'admin@smarttechshopping.com',
    };
  } catch (error: any) {
    console.error('Seed execution failed:', error);
    return { success: false, message: error.message };
  }
}

