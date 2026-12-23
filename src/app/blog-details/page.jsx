import BlogDetailsMain from "@/components/blog/BlogDetailsMain";

const BlogDetailsPage = async ({ params }) => {
  const { id } = await params;

  return (
    <div>
      <BlogDetailsMain blogId={id} />
    </div>
  );
};

export default BlogDetailsPage;
