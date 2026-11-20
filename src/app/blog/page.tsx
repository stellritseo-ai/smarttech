import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Clock, User, ArrowRight } from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '@/data/seedData';

export const metadata = {
  title: 'Technology Journal & In-Depth Hardware Reviews',
  description: 'Expert analysis, flagship camera shootouts, workspace ergonomics, and buying guides.',
};

export default function BlogIndexPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-xs font-bold text-brand-600 mb-3">
            <BookOpen className="w-3.5 h-3.5" /> Editorial Analysis
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            The Smart Tech Journal
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
            Unbiased architectural deep-dives, lab testing, camera sensor shootouts, and buying guides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INITIAL_BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-subtle hover:shadow-hover hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={post.featuredImage.url}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-900/80 backdrop-blur-md text-white shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                    <span className="flex items-center gap-1 text-slate-600 font-medium">
                      <User className="w-3.5 h-3.5 text-slate-400" /> {post.author.name}
                    </span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="block group-hover:text-brand-600 transition">
                    <h2 className="text-xl font-bold text-slate-900 leading-snug">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 mt-3 line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 sm:px-8 sm:pb-8 pt-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1.5 transition"
                >
                  Read Full Editorial <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

