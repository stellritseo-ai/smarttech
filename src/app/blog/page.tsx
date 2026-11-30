import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '@/data/seedData';

export const metadata = {
  title: 'Technology Journal & In-Depth Hardware Reviews',
  description:
    'Expert analysis, flagship camera shootouts, smart-home blueprints, and buying guides.',
};

export default function BlogIndexPage() {
  return (
    <div className="bg-[#f4f6f9] min-h-screen py-8 sm:py-10 pb-20">
      <div className="w-[95%] mx-auto space-y-9">
        {/* Obsidian Journal Hero Header */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#061128] text-white p-6 sm:p-9 lg:p-11 shadow-[0_24px_64px_-26px_rgba(6,17,40,0.46)]">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#081f4d] via-[#7be000] to-[#2563eb]"
          />
          <div className="relative z-10 max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-[#98eb34]">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Editorial Lab &amp; Dispatches
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-[-0.03em]">
              The Smart Tech Journal.
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Unbiased architectural deep-dives, smart-home security blueprints, camera shootouts,
              and independent hardware buying guides.
            </p>
          </div>
        </div>

        {/* Responsive 1 / 2 / 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {INITIAL_BLOG_POSTS.map((post, idx) => (
            <article
              key={post.slug}
              className="group relative bg-white rounded-[24px] overflow-hidden border border-slate-200/80 hover:border-[#081f4d]/25 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)] hover:shadow-[0_22px_48px_-20px_rgba(8,31,77,0.22)] focus-within:ring-2 focus-within:ring-[#081f4d] focus-within:ring-offset-2 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={post.featuredImage.url}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-full text-[10.5px] font-extrabold bg-white/95 backdrop-blur-md text-[#081f4d] shadow-sm">
                      {post.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10.5px] font-black bg-slate-950/65 text-white tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 pb-4">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2.5">
                    <span className="font-semibold text-slate-700 truncate">{post.author.name}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      &bull;
                    </span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap tabular-nums">
                      <Clock className="w-3 h-3 text-slate-400" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-[17px] font-extrabold text-slate-950 group-hover:text-[#081f4d] leading-[1.32] line-clamp-2 min-h-[2.8rem] transition-colors">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-[13px] text-slate-600 mt-2.5 line-clamp-2 min-h-[2.6rem] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[10.5px] font-bold">
                  #{post.tags?.[0] || post.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#081f4d] group-hover:text-brand-600 transition-colors">
                  <span>Read Article</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
