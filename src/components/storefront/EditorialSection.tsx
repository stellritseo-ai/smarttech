'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { INITIAL_BLOG_POSTS } from '@/data/seedData';

type EditorialTopic = 'All' | 'Smart Living' | 'Buying Guides' | 'Security' | 'Reviews';

const EDITORIAL_TOPICS: { id: EditorialTopic; label: string; matches?: string[] }[] = [
  { id: 'All', label: 'All Dispatches' },
  { id: 'Smart Living', label: 'Smart Living', matches: ['Smart Living', 'Insights'] },
  { id: 'Buying Guides', label: 'Buying Guides', matches: ['Buying Guides'] },
  { id: 'Security', label: 'Security', matches: ['Home Safety', 'Cybersecurity'] },
  { id: 'Reviews', label: 'Lab Reviews', matches: ['Product Reviews'] },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

export default function EditorialSection() {
  const [activeTopic, setActiveTopic] = useState<EditorialTopic>('All');

  const indexedPosts = useMemo(
    () =>
      INITIAL_BLOG_POSTS.map((post, idx) => ({
        ...post,
        issueNumber: String(idx + 1).padStart(2, '0'),
      })),
    []
  );

  const filteredPosts = useMemo(() => {
    if (activeTopic === 'All') return indexedPosts;
    const topicCfg = EDITORIAL_TOPICS.find((t) => t.id === activeTopic);
    const allowed = topicCfg?.matches ?? [];
    return indexedPosts.filter((p) => allowed.includes(p.category));
  }, [activeTopic, indexedPosts]);

  const coverStory = indexedPosts[0];
  const stackedDispatches = indexedPosts.slice(1, 4);
  const bottomStrip = indexedPosts.slice(4, 7);

  return (
    <section
      aria-labelledby="editorial-journal-heading"
      className="relative py-20 sm:py-24 bg-[#f4f6f9] border-t border-slate-200/80"
    >
      <div className="w-[95%] mx-auto">
        {/* Editorial Masthead Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-slate-200/80">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#081f4d]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#7be000] ring-4 ring-[#7be000]/20"
              />
              <span>The Smart Tech Journal</span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span className="text-slate-500 tabular-nums">
                {indexedPosts.length} Curated Dispatches
              </span>
            </div>

            <h2
              id="editorial-journal-heading"
              className="text-3xl sm:text-4xl font-black tracking-[-0.03em] leading-[1.08] text-slate-950"
            >
              Tech Journal.{' '}
              <span className="text-slate-400 font-bold">
                Lab reviews &amp; smart-living guides.
              </span>
            </h2>
          </div>

          {/* Topic Filter Pills + All Articles CTA */}
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Filter journal dispatches by topic"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
            >
              {EDITORIAL_TOPICS.map((topic) => {
                const isActive = activeTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTopic(topic.id)}
                    className={`px-3.5 py-2 rounded-full text-[12px] font-bold transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d] ${
                      isActive
                        ? 'bg-[#081f4d] text-white shadow-[0_8px_20px_-8px_rgba(8,31,77,0.55)]'
                        : 'bg-white text-slate-600 hover:text-[#081f4d] border border-slate-200/90 hover:border-[#081f4d]/30'
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#081f4d] text-[#081f4d] hover:text-white border border-[#081f4d]/25 hover:border-[#081f4d] text-[12px] font-extrabold transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#081f4d]"
            >
              <span>All Articles</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Default Editorial Magazine Layout: 1 Cover Story + 3 Stacked Dispatches + 3 Bottom Deep-Dives */}
        {activeTopic === 'All' ? (
          <div key="editorial-all" className="hero-content-enter space-y-6">
            {/* Tier 1: Asymmetric 12-Column Cover Feature + Curated Stack */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left (7 cols): Dark-Canvas Full-Bleed Cover Story */}
              {coverStory && (
                <article className="group relative lg:col-span-7 min-h-[430px] sm:min-h-[490px] rounded-[28px] overflow-hidden bg-[#061128] border border-slate-900/10 shadow-[0_24px_60px_-24px_rgba(8,31,77,0.35)] focus-within:ring-2 focus-within:ring-[#8be31a] focus-within:ring-offset-2 flex flex-col justify-between p-6 sm:p-8">
                  <Image
                    src={coverStory.featuredImage.url}
                    alt={coverStory.featuredImage.altText || coverStory.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Multi-Stop Editorial Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040b18] via-[#040b18]/65 to-[#040b18]/25 transition-opacity duration-500"
                  />

                  {/* Top Metadata Bar */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#081f4d]/80 backdrop-blur-md border border-white/15 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white">
                        <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#8be31a]" />
                        Cover Story
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-bold text-white">
                        {coverStory.category}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-slate-200 tabular-nums">
                      <Clock className="w-3 h-3 text-[#8be31a]" aria-hidden="true" />
                      <span>{coverStory.readTime}</span>
                      <span aria-hidden="true" className="text-white/30">
                        ·
                      </span>
                      <span className="font-black text-white">{coverStory.issueNumber}</span>
                    </div>
                  </div>

                  {/* Bottom Headline & Author Footer */}
                  <div className="relative z-10 mt-auto pt-16">
                    <h3 className="text-2xl sm:text-[30px] font-black text-white leading-[1.15] tracking-[-0.02em] max-w-2xl">
                      <Link
                        href={`/blog/${coverStory.slug}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none group-hover:text-white transition-colors"
                      >
                        {coverStory.title}
                      </Link>
                    </h3>

                    <p className="text-xs sm:text-[14.5px] text-slate-200/90 mt-3 max-w-xl leading-relaxed line-clamp-2">
                      {coverStory.excerpt}
                    </p>

                    <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          aria-hidden="true"
                          className="w-9 h-9 rounded-full bg-white/15 border border-white/25 backdrop-blur-md text-white text-[11px] font-black flex items-center justify-center shrink-0"
                        >
                          {getInitials(coverStory.author.name)}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-bold text-white truncate">
                            {coverStory.author.name}
                          </p>
                          <p className="text-[11px] text-slate-300/80 truncate">
                            {coverStory.author.role}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-white/15 group-hover:bg-[#8be31a] backdrop-blur-md border border-white/20 group-hover:border-[#8be31a] text-white group-hover:text-[#061128] text-[12px] font-extrabold transition-all duration-300 shrink-0">
                        <span>Read Feature</span>
                        <span className="w-7 h-7 rounded-full bg-white/20 group-hover:bg-[#061128]/15 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5">
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              )}

              {/* Right (5 cols): Curated "Latest Dispatches" Vertical Stack */}
              <div className="lg:col-span-5 rounded-[28px] bg-white border border-slate-200/80 p-5 sm:p-6 shadow-[0_14px_36px_-22px_rgba(8,31,77,0.16)] flex flex-col justify-between">
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                  <span className="text-[10.5px] font-extrabold uppercase tracking-[0.16em] text-slate-400">
                    Editor&apos;s Dispatches
                  </span>
                  <span className="text-[11px] font-bold text-[#081f4d] tabular-nums">
                    02 — 04
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between divide-y divide-slate-100">
                  {stackedDispatches.map((post) => (
                    <article
                      key={post.slug}
                      className="group relative py-4 first:pt-4 last:pb-1 flex items-center gap-4 rounded-xl focus-within:ring-2 focus-within:ring-[#081f4d] focus-within:ring-offset-2"
                    >
                      {/* Clean Rounded Thumbnail */}
                      <div className="relative w-20 h-20 sm:w-[112px] sm:h-[96px] rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/60">
                        <Image
                          src={post.featuredImage.url}
                          alt={post.featuredImage.altText || post.title}
                          fill
                          loading="lazy"
                          sizes="120px"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                        />
                      </div>

                      {/* Dispatch Typography */}
                      <div className="min-w-0 flex-1 flex flex-col justify-between">
                        <div className="flex items-center gap-2 text-[10.5px] font-bold">
                          <span className="text-slate-300 font-black tabular-nums">
                            {post.issueNumber}
                          </span>
                          <span className="text-[#081f4d] uppercase tracking-[0.08em] truncate">
                            {post.category}
                          </span>
                          <span aria-hidden="true" className="text-slate-300">
                            &bull;
                          </span>
                          <span className="text-slate-400 font-medium whitespace-nowrap tabular-nums">
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="text-[14.5px] sm:text-[15.5px] font-extrabold text-slate-950 group-hover:text-[#081f4d] leading-[1.3] line-clamp-2 mt-1.5 transition-colors">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="after:absolute after:inset-0 focus-visible:outline-none"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                          <span className="font-medium truncate">{post.author.name}</span>
                          <span className="inline-flex items-center gap-0.5 font-extrabold text-[#081f4d] shrink-0">
                            <span>Read</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Tier 2: 3-Column Symmetrical Precision Reader Strip (Zero Orphans!) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bottomStrip.map((post) => (
                <article
                  key={post.slug}
                  className="group relative bg-white rounded-[24px] overflow-hidden border border-slate-200/80 hover:border-[#081f4d]/25 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)] hover:shadow-[0_22px_48px_-20px_rgba(8,31,77,0.22)] focus-within:ring-2 focus-within:ring-[#081f4d] focus-within:ring-offset-2 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* 16:10 Editorial Media Frame */}
                    <div className="relative aspect-[16/10] xl:aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={post.featuredImage.url}
                        alt={post.featuredImage.altText || post.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/35 to-transparent pointer-events-none"
                      />
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                        <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#081f4d] text-[10.5px] font-extrabold tracking-wide shadow-sm">
                          {post.category}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-950/65 backdrop-blur-md text-white text-[10.5px] font-black tabular-nums">
                          {post.issueNumber}
                        </span>
                      </div>
                    </div>

                    {/* Editorial Body */}
                    <div className="p-5 sm:p-6 pb-4">
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2.5">
                        <span className="font-semibold text-slate-700 truncate">
                          {post.author.name}
                        </span>
                        <span aria-hidden="true" className="text-slate-300">
                          &bull;
                        </span>
                        <span className="inline-flex items-center gap-1 whitespace-nowrap tabular-nums">
                          <Clock className="w-3 h-3 text-slate-400" aria-hidden="true" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-[16.5px] font-extrabold text-slate-950 group-hover:text-[#081f4d] leading-[1.32] line-clamp-2 min-h-[2.75rem] transition-colors">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="after:absolute after:inset-0 focus-visible:outline-none"
                        >
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-[13px] text-slate-600 mt-2.5 line-clamp-2 min-h-[2.6rem] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Razor-Aligned Bottom Footer */}
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-[10.5px] font-bold">
                      #{post.tags?.[0] || post.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-[#081f4d] group-hover:text-brand-600 transition-colors">
                      <span>Read Article</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* Filtered Topic Grid */
          <div
            key={`editorial-${activeTopic}`}
            className="hero-content-enter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="group relative bg-white rounded-[24px] overflow-hidden border border-slate-200/80 hover:border-[#081f4d]/25 shadow-[0_8px_28px_-18px_rgba(8,31,77,0.12)] hover:shadow-[0_22px_48px_-20px_rgba(8,31,77,0.22)] focus-within:ring-2 focus-within:ring-[#081f4d] focus-within:ring-offset-2 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] xl:aspect-[16/9] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={post.featuredImage.url}
                      alt={post.featuredImage.altText || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#081f4d] text-[10.5px] font-extrabold tracking-wide shadow-sm">
                        {post.category}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-slate-950/65 backdrop-blur-md text-white text-[10.5px] font-black tabular-nums">
                        {post.issueNumber}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 pb-4">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2.5">
                      <span className="font-semibold text-slate-700 truncate">
                        {post.author.name}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        &bull;
                      </span>
                      <span className="inline-flex items-center gap-1 whitespace-nowrap tabular-nums">
                        <Clock className="w-3 h-3 text-slate-400" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-[16.5px] font-extrabold text-slate-950 group-hover:text-[#081f4d] leading-[1.32] line-clamp-2 min-h-[2.75rem] transition-colors">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {post.title}
                      </Link>
                    </h3>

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
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
