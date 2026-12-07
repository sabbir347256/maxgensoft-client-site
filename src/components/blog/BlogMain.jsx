"use client";

import PageBanner from "@/shared/PageBanner";
import BlogSection from "@/components/home/BlogSection";
import { useLanguage } from "@/context/LanguageContext";

const BlogMain = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner title={t.menu.blog} />
      <BlogSection limit={6} />
    </>
  );
};

export default BlogMain;
