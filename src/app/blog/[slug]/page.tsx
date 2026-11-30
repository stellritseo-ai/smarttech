import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { Clock, User, ArrowLeft, Share2 } from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '@/data/seedData';
import { getSiteUrl } from '@/lib/site-url';

export function generateStaticParams() {
  return INITIAL_BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: `${post.title} | Smart Tech Journal`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.featuredImage.url],
      type: 'article',
    },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = INITIAL_BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  // JSON-LD Article Schema
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    image: [post.featuredImage.url],
    datePublished: '2025-01-15T08:00:00+08:00',
    dateModified: '2025-01-15T09:20:00+08:00',
    author: {
      '@type': 'Person',
      name: post.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Smart Tech Shopping',
      logo: {
        '@type': 'ImageObject',
        url: `${getSiteUrl()}/assets/logo.png`,
      },
    },
    description: post.excerpt,
  };

  return (
    <article className="bg-white min-h-screen py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Tech Journal
        </Link>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 block w-fit mb-3">
          {post.category}
        </span>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center gap-4 text-xs text-slate-500 mt-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-xs">
              {post.author.name.charAt(0)}
            </div>
            <span className="font-semibold text-slate-900">{post.author.name}</span>
            <span className="text-slate-400">({post.author.role})</span>
          </div>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {post.readTime}
          </span>
        </div>

        {/* Featured Image */}
        <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden my-8 shadow-subtle border border-slate-200">
          <Image src={post.featuredImage.url} alt={post.title} fill className="object-cover" priority />
        </div>

        {/* Body Content */}
        <div className="prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
          <p className="font-semibold text-slate-900 text-lg sm:text-xl leading-snug">
            {post.excerpt}
          </p>
          <div className="whitespace-pre-line pt-2 text-slate-700">
            {post.content}
          </div>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-slate-400 mr-2">Tags:</span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

