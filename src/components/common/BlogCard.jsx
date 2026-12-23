"use client";

import Link from "next/link";
import { Calendar, MessageSquare, ArrowRight, FileText } from "lucide-react";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const BlogCard = ({ blog }) => {
  const blogId = blog?._id || blog?.id;
  const href = blogId ? `/blog/${encodeURIComponent(blogId)}` : "/blog";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Link href={href} className="block overflow-hidden">
        {blog?.image || blog?.thumbnail ? (
          <img
            src={blog.image || blog.thumbnail}
            alt={blog.title}
            className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <ImagePlaceholder
            icon={FileText}
            tone={blog?.tone ?? 0}
            className="h-56 w-full"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-4 text-xs text-slate-500">
          {blog?.date && (
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {blog.date}
            </span>
          )}
          <span className="flex items-center gap-1">
            <MessageSquare size={14} />
            {blog?.comments ?? 0}
          </span>
        </div>

        <h3 className="mb-3 line-clamp-2 text-lg font-bold text-navy transition-colors group-hover:text-primary">
          <Link href={href}>{blog?.title}</Link>
        </h3>

        <p className="mb-5 line-clamp-2 flex-1 text-sm text-slate-600">
          {blog?.excerpt || blog?.description || blog?.content}
        </p>

        <Link
          href={href}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          Read More
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
