import { connectToDatabase } from '@/lib/mongodb';
import { Product, Category, Brand, Review, Inventory } from '@/models';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_BRANDS } from '@/data/seedData';

export async function getProducts(params: {
  category?: string;
  brand?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
  featured?: boolean;
  status?: string;
}) {
  const page = Math.max(1, params.page || 1);
  const limit = Math.max(1, Math.min(100, params.limit || 12));
  const skip = (page - 1) * limit;

  const conn = await connectToDatabase();

  if (conn) {
    try {
      const filter: any = {};

      if (params.status) {
        filter.status = params.status;
      } else {
        filter.status = 'active';
      }

      if (params.featured !== undefined) {
        filter.isFeatured = params.featured;
      }

      if (params.category) {
        const cat = await Category.findOne({ slug: params.category });
        if (cat) filter.category = cat._id;
      }

      if (params.brand) {
        const br = await Brand.findOne({ slug: params.brand });
        if (br) filter.brand = br._id;
      }

      if (params.minPrice !== undefined || params.maxPrice !== undefined) {
        filter.regularPrice = {};
        if (params.minPrice !== undefined) filter.regularPrice.$gte = params.minPrice;
        if (params.maxPrice !== undefined) filter.regularPrice.$lte = params.maxPrice;
      }

      if (params.search) {
        filter.$or = [
          { name: { $regex: params.search, $options: 'i' } },
          { shortDescription: { $regex: params.search, $options: 'i' } },
          { tags: { $in: [new RegExp(params.search, 'i')] } },
          { sku: { $regex: params.search, $options: 'i' } },
        ];
      }

      let sortOption: any = { createdAt: -1 };
      if (params.sort === 'price-asc') sortOption = { regularPrice: 1 };
      else if (params.sort === 'price-desc') sortOption = { regularPrice: -1 };
      else if (params.sort === 'rating') sortOption = { rating: -1 };
      else if (params.sort === 'popular') sortOption = { reviewCount: -1 };

      const total = await Product.countDocuments(filter);
      const products = await Product.find(filter)
        .populate('category', 'name slug')
        .populate('brand', 'name slug logo')
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .lean();

      // If DB search returns 0 matches (e.g. newly added storefront items not yet re-seeded), fall through to curated catalog fallback
      if (products.length > 0 || !params.search) {
        return {
          products: JSON.parse(JSON.stringify(products)),
          pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
          },
        };
      }
    } catch (err) {
      console.error('Error in getProducts from DB, falling back to seed:', err);
    }
  }

  // Graceful fallback using INITIAL_PRODUCTS
  let filtered = [...INITIAL_PRODUCTS].map((p, idx) => ({
    _id: `prod_${idx + 1}`,
    ...p,
    category: INITIAL_CATEGORIES.find((c) => c.slug === p.categorySlug) || {
      name: p.categorySlug,
      slug: p.categorySlug,
    },
    brand: INITIAL_BRANDS.find((b) => b.slug === p.brandSlug) || {
      name: p.brandSlug,
      slug: p.brandSlug,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));

  if (params.featured !== undefined) {
    filtered = filtered.filter((p) => p.isFeatured === params.featured);
  }

  if (params.category) {
    filtered = filtered.filter(
      (p) => (p.category as any)?.slug === params.category || (p as any).categorySlug === params.category
    );
  }

  if (params.brand) {
    filtered = filtered.filter(
      (p) => (p.brand as any)?.slug === params.brand || (p as any).brandSlug === params.brand
    );
  }

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (params.minPrice !== undefined) {
    filtered = filtered.filter((p) => (p.salePrice ?? p.regularPrice) >= (params.minPrice || 0));
  }
  if (params.maxPrice !== undefined) {
    filtered = filtered.filter(
      (p) => (p.salePrice ?? p.regularPrice) <= (params.maxPrice || 999999)
    );
  }

  if (params.sort === 'price-asc') {
    filtered.sort((a, b) => (a.salePrice ?? a.regularPrice) - (b.salePrice ?? b.regularPrice));
  } else if (params.sort === 'price-desc') {
    filtered.sort((a, b) => (b.salePrice ?? b.regularPrice) - (a.salePrice ?? a.regularPrice));
  } else if (params.sort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (params.sort === 'popular' || params.sort === 'trending') {
    filtered.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
  }

  const total = filtered.length;
  const paginated = filtered.slice(skip, skip + limit);

  return {
    products: paginated,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getProductBySlug(slug: string) {
  const conn = await connectToDatabase();
  if (conn) {
    try {
      const product = await Product.findOne({ slug })
        .populate('category', 'name slug')
        .populate('brand', 'name slug logo')
        .lean();
      if (product) {
        return JSON.parse(JSON.stringify(product));
      }
    } catch (err) {
      console.error('Error fetching product by slug:', err);
    }
  }

  // Fallback
  const found = INITIAL_PRODUCTS.find((p) => p.slug === slug);
  if (!found) return null;

  return {
    _id: `prod_${found.sku}`,
    ...found,
    category: INITIAL_CATEGORIES.find((c) => c.slug === found.categorySlug) || {
      name: found.categorySlug,
      slug: found.categorySlug,
    },
    brand: INITIAL_BRANDS.find((b) => b.slug === found.brandSlug) || {
      name: found.brandSlug,
      slug: found.brandSlug,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function getRelatedProducts(categorySlug: string, currentSlug: string, limit: number = 4) {
  const res = await getProducts({ category: categorySlug, limit: limit + 1 });
  return res.products.filter((p: any) => p.slug !== currentSlug).slice(0, limit);
}

