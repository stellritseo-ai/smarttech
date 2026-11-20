'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Layers, Plus, Trash2, ExternalLink, X } from 'lucide-react';
import { INITIAL_CATEGORIES } from '@/data/seedData';

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>(INITIAL_CATEGORIES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState(
    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newCat = {
      _id: `cat_${Date.now()}`,
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
      description,
      displayOrder: categories.length + 1,
      image: { url: imageUrl, publicId: `cat_${Date.now()}` },
    };
    setCategories([...categories, newCat]);
    setIsModalOpen(false);
    setName('');
    setDescription('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
            Taxonomy & Navigation
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Departments & Categories ({categories.length})
          </h1>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition shadow-md self-start"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.slug}
            className="bg-slate-950 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-subtle flex flex-col justify-between"
          >
            <div>
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 mb-3">
                {cat.image?.url && (
                  <Image src={cat.image.url} alt={cat.name} fill className="object-cover" />
                )}
              </div>
              <h3 className="font-bold text-white text-base">{cat.name}</h3>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">slug: {cat.slug}</p>
              <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                {cat.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs">
              <span className="text-brand-400 font-bold">Active in Menu</span>
              <button
                onClick={() => setCategories(categories.filter((c) => c.slug !== cat.slug))}
                className="text-slate-500 hover:text-red-400 transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-8 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-5 right-5 text-slate-400">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-lg font-bold text-white mb-4">Add Department</h2>
            <form onSubmit={handleAdd} className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-300 block mb-1">Category Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>
              <div>
                <label className="font-bold text-slate-300 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>
              <div>
                <label className="font-bold text-slate-300 block mb-1">Banner Image URL</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-brand-600 text-white rounded-xl font-bold transition shadow-md"
              >
                Save Category
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

