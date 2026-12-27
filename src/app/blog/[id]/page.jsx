import { Suspense } from "react";
import BlogDetailsMain from "@/components/blog/BlogDetailsMain";

export async function generateStaticParams() {
  try {
    const res = await fetch("https://maxapi.subscribebd.com/api/v1/blogs", {
      cache: "no-store",
    });
    const data = await res.json();
    const blogs = data?.data?.items || data?.data || data || [];

    const params = Array.isArray(blogs)
      ? blogs
          .map((item) => ({
            id: String(item?._id || item?.id || item?.slug || "").trim(),
          }))
          .filter((item) => item.id.length > 0)
      : [];

    return params.length > 0 ? params : [{ id: "1" }];
  } catch {
    return [{ id: "1" }];
  }
}

export default async function BlogDetailsPage({ params }) {
  const { id } = await params;

  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <BlogDetailsMain blogId={id} />
    </Suspense>
  );
}
