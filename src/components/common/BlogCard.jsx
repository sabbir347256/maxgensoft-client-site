"use client";

import Link from "next/link";
import { Calendar, MessageSquare, User, ArrowRight } from "lucide-react";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";

const defaultBlogImages = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop",
];

const BlogCard = ({ blog, index = 0 }) => {
  const { t, num } = useLanguage();
  const postImage =
    blog.image || defaultBlogImages[index % defaultBlogImages.length];

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(104,77,244,0.14)]">
      <div>
        <Link
          href="/blog-details"
          className="relative block h-56 w-full overflow-hidden"
        >
          <ImagePlaceholder
            icon={User}
            tone={blog.tone}
            image={postImage}
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#070B1E]/0 transition-colors duration-500 group-hover:bg-[#070B1E]/15" />
        </Link>

        <div className="p-6 pb-4 text-left">
          <div className="mb-3.5 flex flex-wrap items-center gap-5 text-xs font-medium text-slate-400">
            <span className="flex items-center gap-1.5">
              <Calendar size={14} className="text-[#684DF4]" />
              {blog.date}
            </span>
            <span className="flex items-center gap-1.5">
              <MessageSquare size={14} className="text-[#684DF4]" />
              {num(blog.comments)} {t.common.comments}
            </span>
          </div>

          <h3 className="mb-3 text-lg font-bold leading-snug text-[#0F172A] transition-colors duration-300 group-hover:text-[#684DF4]">
            <Link href="/blog-details">{blog.title}</Link>
          </h3>

          <p className="text-sm leading-relaxed text-slate-500">
            {blog.excerpt || t.blog.excerpt}
          </p>
        </div>
      </div>

      <div className="mx-6 flex items-center justify-between border-t border-slate-100 py-4 text-xs font-semibold">
        <span className="flex items-center gap-1.5 text-[#684DF4]">
          <User size={14} strokeWidth={2.2} />
          <span>{blog.author || t.common.by}</span>
        </span>

        <Link
          href="/blog-details"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 transition-colors duration-300 group-hover:text-[#684DF4]"
        >
          <span>{t.common.readMoreCaps}</span>
          <ArrowRight
            size={13}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
