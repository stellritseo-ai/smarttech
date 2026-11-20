import { connectToDatabase } from '@/lib/mongodb';
import { Category, Brand } from '@/models';
import { INITIAL_CATEGORIES, INITIAL_BRANDS } from '@/data/seedData';

export async function getCategories() {
  const conn = await connectToDatabase();
  if (conn) {
    try {
      const categories = await Category.find({}).sort({ displayOrder: 1, name: 1 }).lean();
      if (categories && categories.length > 0) {
        return JSON.parse(JSON.stringify(categories));
      }
    } catch (err) {
      console.error('Error fetching categories from DB:', err);
    }
  }
  return INITIAL_CATEGORIES.map((c, i) => ({
    _id: `cat_${i + 1}`,
    ...c,
  }));
}

export async function getBrands() {
  const conn = await connectToDatabase();
  if (conn) {
    try {
      const brands = await Brand.find({}).sort({ name: 1 }).lean();
      if (brands && brands.length > 0) {
        return JSON.parse(JSON.stringify(brands));
      }
    } catch (err) {
      console.error('Error fetching brands from DB:', err);
    }
  }
  return INITIAL_BRANDS.map((b, i) => ({
    _id: `brand_${i + 1}`,
    ...b,
  }));
}

