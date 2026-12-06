import SectionTitle from "@/shared/SectionTitle";
import BlogCard from "@/components/common/BlogCard";
import { blogs } from "@/data/siteData";

const BlogSection = ({ limit = 3 }) => {
  return (
    <section className="py-20">
      <div className="container-x">
        <SectionTitle tag="News & Articles" title="Get Every Single Update" highlight="Blog" />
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
