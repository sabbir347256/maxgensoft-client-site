"use client";

import SectionTitle from "@/shared/SectionTitle";
import BlogCard from "@/components/common/BlogCard";
import { useLanguage } from "@/context/LanguageContext";

const BlogSection = ({ limit = 3 }) => {
  const { t, data } = useLanguage();
  const { blogs } = data;

  return (
    <section className="py-20">
      <div className="container-x">
        <SectionTitle tag={t.blog.tag} title={t.blog.title} highlight={t.blog.highlight} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.slice(0, limit).map((b) => (
            <BlogCard key={b.title} blog={b} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
