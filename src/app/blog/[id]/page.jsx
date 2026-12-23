import BlogDetailsMain from "@/components/blog/BlogDetailsMain";

const BlogDetailsPage = async ({ params }) => {
  const { id } = await params;

  return <BlogDetailsMain blogId={id} />;
};

export default BlogDetailsPage;
