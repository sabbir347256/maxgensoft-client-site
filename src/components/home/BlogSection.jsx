"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import BlogCard from "@/components/common/BlogCard";
import { useLanguage } from "@/context/LanguageContext";

const BlogSection = ({ limit = 3 }) => {
  const { t, data } = useLanguage();
  const { blogs } = data;
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = Math.min(limit, blogs.length);
  const canSlide = blogs.length > visibleCount;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + blogs.length) % blogs.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % blogs.length);
  };

  const displayedBlogs = Array.from({ length: visibleCount }, (_, idx) => {
    return blogs[(startIndex + idx) % blogs.length];
  });

  return (
    <section className="relative overflow-hidden bg-[#F5F7FA] py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.92) 0px, rgba(255,255,255,0.92) 55px, rgba(226,232,240,0.45) 55px, rgba(226,232,240,0.45) 115px)",
        }}
      />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-10 h-64 w-96 text-[#684DF4]/[0.06]"
        viewBox="0 0 420 260"
        fill="none"
      >
        <path
          d="M 20 220 C 120 110, 240 160, 400 20"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M 60 250 C 165 145, 275 190, 420 65"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <div className="container-x relative z-10">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 select-none text-5xl font-extrabold uppercase tracking-wider text-[#684DF4]/[0.06] sm:text-6xl md:text-7xl"
          >
            ARTICLES
          </span>

          <SectionTitle
            tag={t.blog.tag}
            title={t.blog.title}
            highlight={t.blog.highlight}
          />
        </div>

        <div className="relative">
          {canSlide && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous blog posts"
              className="absolute -left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#684DF4] text-white shadow-lg shadow-[#684DF4]/35 transition-all duration-300 hover:scale-110 hover:bg-[#563ad8] lg:-left-14"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {displayedBlogs.map((b, idx) => (
              <BlogCard
                key={`${b.title}-${startIndex}-${idx}`}
                blog={b}
                index={idx}
              />
            ))}
          </div>

          {canSlide && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next blog posts"
              className="absolute -right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#684DF4] text-white shadow-lg shadow-[#684DF4]/35 transition-all duration-300 hover:scale-110 hover:bg-[#563ad8] lg:-right-14"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
