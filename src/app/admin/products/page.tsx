'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Package,
  Plus,
  Search,
  Edit,
  Trash2,
  Copy,
  ExternalLink,
  UploadCloud,
  X,
  Check,
  AlertCircle,
} from 'lucide-react';
import { IProduct } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { INITIAL_CATEGORIES, INITIAL_BRANDS } from '@/data/seedData';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [brand, setBrand] = useState('Apple');
  const [category, setCategory] = useState('smartphones');
  const [regularPrice, setRegularPrice] = useState(999.0);
  const [salePrice, setSalePrice] = useState<number | undefined>(undefined);
  const [costPrice, setCostPrice] = useState(750.0);
  const [stockQuantity, setStockQuantity] = useState(50);
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products?limit=50&search=${encodeURIComponent(search)}`);
      const data = await res.json();
      if (data.products) setProducts(data.products);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [search]);

  // Handle Cloudinary Upload
  const handleCloudinaryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      // 1. Get signed params from backend
      const sigRes = await fetch('/api/uploads/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folder: 'smart-tech-shopping/products' }),
      });
      const sigData = await sigRes.json();

      // If mock signature dev mode, preview directly
      if (sigData.signature === 'mock_signature_dev') {
        const objectUrl = URL.createObjectURL(file);
        setImageUrl(objectUrl);
        setUploading(false);
        return;
      }

      // 2. Direct upload to Cloudinary CDN
      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', sigData.apiKey);
      formData.append('timestamp', sigData.timestamp.toString());
      formData.append('signature', sigData.signature);
      formData.append('folder', sigData.folder);

      const cloudRes = await fetch(
        `https://api.cloudinary.com/v1_1/${sigData.cloudName}/image/upload`,
        { method: 'POST', body: formData }
      );
      const cloudData = await cloudRes.json();

      if (cloudData.secure_url) {
        setImageUrl(cloudData.secure_url);
      }
    } catch (err: any) {
      console.error('Cloudinary upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');

    try {
      const payload = {
        name,
        sku: sku || `TEC-${Date.now().toString().slice(-6)}`,
        brand,
        category,
        regularPrice: Number(regularPrice),
        salePrice: salePrice ? Number(salePrice) : undefined,
        costPrice: Number(costPrice),
        stockQuantity: Number(stockQuantity),
        shortDescription,
        fullDescription: fullDescription || shortDescription,
        currency: 'USD',
        status: 'active',
        isFeatured: true,
        images: [
          {
            publicId: `smart-tech-shopping/products/${Date.now()}`,
            url: imageUrl,
            secureUrl: imageUrl,
            altText: name,
            isPrimary: true,
          },
        ],
        specifications: [
          { key: 'Warranty', value: '2-Year Full Hardware Coverage', group: 'Warranty' },
          { key: 'Authentication', value: '100% Genuine Factory Sealed', group: 'Quality' },
        ],
        tags: [brand, category, 'Flagship'],
      };

      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save product');

      setStatusMsg('Product created successfully in MongoDB and catalog!');
      setTimeout(() => {
        setIsModalOpen(false);
        loadProducts();
      }, 1000);
    } catch (err: any) {
      setStatusMsg(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (slug: string) => {
    if (!confirm('Are you sure you want to permanently delete this product?')) return;
    try {
      await fetch(`/api/products/${slug}`, { method: 'DELETE' });
      setProducts(products.filter((p) => p.slug !== slug));
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
            Catalog Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Products & Cloudinary Assets ({products.length})
          </h1>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-md self-start"
        >
          <Plus className="w-4 h-4" /> Add New Flagship Product
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search products by title, SKU, or brand..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/60 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Item</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Brand</th>
                <th className="py-3.5 px-4">Pricing</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-slate-900/40 transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 relative shrink-0 overflow-hidden">
                        <Image
                          src={product.images?.[0]?.url || '/placeholder.png'}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 max-w-xs">
                        <p className="font-bold text-white truncate">{product.name}</p>
                        <span className="text-[10px] text-slate-400">
                          {typeof product.category === 'object' ? product.category.name : product.category}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-400 font-semibold">{product.sku}</td>
                  <td className="py-3 px-4 text-slate-300 font-medium">
                    {typeof product.brand === 'object' ? product.brand.name : product.brand}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-white">
                      {formatCurrency(product.salePrice || product.regularPrice)}
                    </span>
                    {product.salePrice && (
                      <span className="text-[10px] text-slate-500 line-through block">
                        {formatCurrency(product.regularPrice)}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-bold ${
                        product.stockQuantity <= 10 ? 'text-amber-400' : 'text-emerald-400'
                      }`}
                    >
                      {product.stockQuantity} units
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800 uppercase">
                      {product.status || 'Active'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2 text-slate-400">
                      <Link
                        href={`/products/${product.slug}`}
                        target="_blank"
                        className="p-1.5 hover:text-brand-400 hover:bg-slate-800 rounded-lg transition"
                        title="View Live"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.slug)}
                        className="p-1.5 hover:text-red-400 hover:bg-slate-800 rounded-lg transition"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Product Modal with Cloudinary Upload */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-1">Create Flagship Product</h2>
            <p className="text-xs text-slate-400 mb-6">
              Saved directly to MongoDB Atlas and media uploaded to Cloudinary CDN.
            </p>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sony WH-1000XM6 Headphones"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Brand</label>
                  <select
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  >
                    {INITIAL_BRANDS.map((b) => (
                      <option key={b.slug} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Department</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  >
                    {INITIAL_CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Regular Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={regularPrice}
                    onChange={(e) => setRegularPrice(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Sale Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Optional"
                    value={salePrice || ''}
                    onChange={(e) => setSalePrice(e.target.value ? Number(e.target.value) : undefined)}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-300 block mb-1">Initial Stock</label>
                  <input
                    type="number"
                    required
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                  />
                </div>
              </div>

              {/* Cloudinary Image Upload Section */}
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                <label className="font-bold text-slate-300 block">Cloudinary Media Asset</label>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-slate-900 border border-slate-800 relative shrink-0 overflow-hidden">
                    <Image src={imageUrl} alt="preview" fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-brand-400 font-bold text-xs transition border border-slate-700">
                      <UploadCloud className="w-3.5 h-3.5" />
                      {uploading ? 'Signing & Uploading...' : 'Upload Image via Cloudinary'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCloudinaryUpload}
                        className="hidden"
                      />
                    </label>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Direct signed upload to `smart-tech-shopping/products`
                    </p>
                  </div>
                </div>
                <div>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Or paste direct image URL"
                    className="w-full p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 font-mono text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-300 block mb-1">Short Description</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Key features summary..."
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>

              {statusMsg && (
                <div className="p-3 bg-brand-950/60 border border-brand-800 text-brand-300 rounded-xl text-xs font-semibold">
                  {statusMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={saving}
                className="w-full py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-bold transition shadow-md disabled:opacity-50"
              >
                {saving ? 'Creating Document...' : 'Publish Product to Store'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
