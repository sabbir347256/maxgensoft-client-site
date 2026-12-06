import PageBanner from "@/shared/PageBanner";
import BlogSection from "@/components/home/BlogSection";

const BlogMain = () => {
  return (
    <>
      <PageBanner title="Blog" />
      <BlogSection limit={6} />
    </>
  );
};

export default BlogMain;
