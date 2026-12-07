"use client";

import Link from "next/link";
import { Calendar, MessageSquare, User, ArrowRight } from "lucide-react";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";

const BlogCard = ({ blog }) => {
  const { t, num } = useLanguage();

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-lg">
      <ImagePlaceholder icon={User} tone={blog.tone} className="h-52" />
      <div className="p-5">
        <div className="mb-3 flex gap-4 text-xs">
          <span className="flex items-center gap-1"><Calendar size={13} />{blog.date}</span>
          <span className="flex items-center gap-1"><MessageSquare size={13} />{num(blog.comments)} {t.common.comments}</span>
        </div>
        <h3 className="mb-3 text-lg font-bold leading-snug text-navy">
          <Link href="/blog-details" className="hover:text-primary">{blog.title}</Link>
        </h3>
        <p className="mb-4 text-sm leading-relaxed">{t.blog.excerpt}</p>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold">
          <span className="flex items-center gap-1 text-primary"><User size={13} />{t.common.by}</span>
          <Link href="/blog-details" className="flex items-center gap-1 text-navy hover:text-primary">
            {t.common.readMoreCaps} <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
