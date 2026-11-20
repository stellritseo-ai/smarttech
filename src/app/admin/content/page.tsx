'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FileText, Plus, Sparkles, Check } from 'lucide-react';
import { INITIAL_BANNERS, INITIAL_BLOG_POSTS } from '@/data/seedData';

export default function AdminContentPage() {
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [posts, setPosts] = useState(INITIAL_BLOG_POSTS);

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      <div className="border-b border-slate-800 pb-6">
        <span className="text-xs font-bold text-brand-400 uppercase tracking-widest block mb-1">
          Content Management System
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Homepage Banners & Editorial Journal
        </h1>
      </div>

      {/* Homepage Banners */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-400" /> Hero & Promotional Banners
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {banners.map((banner, i) => (
            <div
              key={i}
              className="bg-slate-950 p-6 rounded-3xl border border-slate-800 shadow-subtle space-y-4"
            >
              <div className="relative aspect-[16/7] w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                <Image src={banner.image.url} alt="" fill className="object-cover" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">
                  Position: {banner.position}
                </span>
                <h3 className="font-bold text-white text-base mt-1">{banner.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{banner.subtitle}</p>
              </div>
              <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-800">
                <span className="text-emerald-400 font-bold">● Active on Homepage</span>
                <span className="text-slate-400 font-mono">CTA: &ldquo;{banner.ctaText}&rdquo; &rarr; {banner.ctaLink}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Posts */}
      <div className="space-y-4 pt-6 border-t border-slate-800">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-brand-400" /> Published Tech Articles
        </h2>

        <div className="bg-slate-950 rounded-3xl border border-slate-800 overflow-hidden divide-y divide-slate-800/60">
          {posts.map((post) => (
            <div key={post.slug} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-12 rounded-xl bg-slate-900 border border-slate-800 relative shrink-0 overflow-hidden">
                  <Image src={post.featuredImage.url} alt="" fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs sm:text-sm">{post.title}</h4>
                  <p className="text-[11px] text-slate-500">
                    {post.category} &bull; Author: {post.author.name} &bull; {post.readTime}
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800 uppercase">
                Published
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

