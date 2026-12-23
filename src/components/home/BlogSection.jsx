"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Newspaper,
} from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import BlogCard from "@/components/common/BlogCard";
import { useLanguage } from "@/context/LanguageContext";
import { useBlogs } from "@/lib/hooks/useApi";

const BlogSection = ({ limit = 3 }) => {
  const { t } = useLanguage();
  const { data: apiBlogs, isLoading, error } = useBlogs({ limit: 50 });

  const blogs = Array.isArray(apiBlogs?.data)
    ? apiBlogs.data
    : Array.isArray(apiBlogs)
      ? apiBlogs
      : [];

  const toneMap = [0, 1, 2, 3, 4, 5];
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = Math.min(limit, blogs.length);
  const canSlide = blogs.length > visibleCount;
  const activeSlide = blogs.length > 0 ? startIndex % blogs.length : 0;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + blogs.length) % blogs.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % blogs.length);
  };

  const displayedBlogs = Array.from({ length: visibleCount }, (_, idx) => {
    return blogs[(startIndex + idx) % blogs.length];
  });

  if (isLoading) {
    return (
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-slate-200/70 pb-8 md:flex-row md:items-end">
            <SectionTitle
              tag={t?.blog?.tag || "Insights"}
              title={t?.blog?.title || "Latest"}
              highlight={t?.blog?.highlight || "Articles"}
            />
            <div className="h-11 w-36 animate-pulse rounded-full bg-slate-200" />
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white/80"
              >
                <div className="h-56 animate-pulse bg-slate-200" />
                <div className="space-y-3 p-6">
                  <div className="h-3.5 w-24 animate-pulse rounded bg-slate-200" />
                  <div className="h-5 w-4/5 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error || blogs.length === 0) {
    return (
      <section className="py-20 lg:py-24">
        <div className="container-x">
          <div className="mb-12">
            <SectionTitle
              tag={t?.blog?.tag || "Insights"}
              title={t?.blog?.title || "Latest"}
              highlight={t?.blog?.highlight || "Articles"}
            />
          </div>
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200/80 bg-white/80 p-12 text-center backdrop-blur-xs">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#684DF4]/10 text-[#684DF4]">
              <Newspaper size={26} />
            </div>
            <h3 className="mb-1.5 text-lg font-bold text-navy">
              {error ? "Could not load articles" : "No articles yet"}
            </h3>
            <p className="text-sm text-slate-500">
              {error
                ? "Failed to load blogs. Please try again later."
                : "Check back soon for new stories and guides."}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-24 min-h-screen  bg-[#f1f3f7]">
      <div className="container-x">
        {/* <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-slate-200/70 pb-8 md:flex-row md:items-end">
          <SectionTitle
            tag={t?.blog?.tag || "Insights"}
            title={t?.blog?.title || "Latest"}
            highlight={t?.blog?.highlight || "Articles"}
          />

          <div className="flex flex-wrap items-center gap-3">
            {canSlide && (
              <div className="flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 p-1 shadow-xs">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous blog posts"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:bg-[#684DF4] hover:text-white"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="px-2.5 text-xs font-semibold tabular-nums text-slate-600">
                  {activeSlide + 1} / {blogs.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next blog posts"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-slate-700 transition hover:bg-[#684DF4] hover:text-white"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#684DF4]"
            >
              <span>{t?.blog?.viewAll || "All Articles"}</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div> */}

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {displayedBlogs.map((b, idx) => (
            <div
              key={b._id || b.id || idx}
              className="group rounded-2xl transition duration-300 hover:-translate-y-1.5"
            >
              <BlogCard
                blog={{
                  ...b,
                  tone: toneMap[(startIndex + idx) % toneMap.length],
                }}
                index={idx}
              />
            </div>
          ))}
        </div>

        {canSlide && (
          <div className="mt-10 flex items-center justify-center gap-2">
            {blogs.slice(0, Math.min(blogs.length, 8)).map((b, idx) => {
              const isActive = idx === activeSlide % Math.min(blogs.length, 8);
              return (
                <button
                  key={b._id || b.id || idx}
                  type="button"
                  onClick={() => setStartIndex(idx)}
                  aria-label={`Go to blog slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-[#684DF4]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
