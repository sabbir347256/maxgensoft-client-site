"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Video,
  FileText,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import ContactForm from "@/components/forms/ContactForm";
import { useLanguage } from "@/context/LanguageContext";
import { useBlog, useBlogs, useServices } from "@/lib/hooks/useApi";

const getYoutubeEmbedUrl = (url = "") => {
  const match = url.match(/(?:youtu\.be\/|v\/|embed\/|watch\?v=)([^&?#]+)/);
  return match?.[1] ? `https://www.youtube.com/embed/${match[1]}` : "";
};

const BlogDetailsMain = ({ blogId }) => {
  const { t, data } = useLanguage();

  const { data: blogResponse, isLoading, error } = useBlog(blogId);
  const { data: blogsResponse } = useBlogs({ limit: 5 });
  const { data: apiServices } = useServices({ limit: 5 });

  const blog = blogResponse?.data ?? blogResponse ?? null;

  const recentBlogs = Array.isArray(blogsResponse?.data)
    ? blogsResponse.data
    : Array.isArray(blogsResponse)
      ? blogsResponse
      : data?.blogs || [];

  const servicesList = Array.isArray(apiServices)
    ? apiServices
    : data?.services || [];

  const categories = servicesList.slice(0, 5).map((s) => s.title);

  if (isLoading) {
    return (
      <>
        <PageBanner title={t?.menu?.blogDetails || "Blog Details"} />
        <section className="bg-slate-50/70 py-14">
          <div className="container-x grid gap-10 lg:grid-cols-[1fr_350px]">
            <div className="animate-pulse space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <div className="h-[420px] w-full rounded-xl bg-slate-200" />
              <div className="flex gap-4">
                <div className="h-6 w-32 rounded-full bg-slate-200" />
                <div className="h-6 w-36 rounded-full bg-slate-200" />
              </div>
              <div className="h-10 w-3/4 rounded-lg bg-slate-200" />
              <div className="space-y-3">
                <div className="h-4 w-full rounded bg-slate-200" />
                <div className="h-4 w-full rounded bg-slate-200" />
                <div className="h-4 w-5/6 rounded bg-slate-200" />
              </div>
            </div>
            <div className="space-y-6">
              <div className="h-64 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm" />
              <div className="h-80 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm" />
            </div>
          </div>
        </section>
      </>
    );
  }

  if (error || !blog) {
    return (
      <>
        <PageBanner title={t?.menu?.blogDetails || "Blog Details"} />
        <section className="bg-slate-50/70 py-20">
          <div className="container-x">
            <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <FileText size={26} />
              </div>
              <h3 className="mb-2 text-xl font-bold text-navy">
                {error ? "Unable to load article" : "Blog post not found"}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-slate-600">
                {error
                  ? "Failed to load blog details. Please check your connection and try again."
                  : "The article you are looking for may have been moved or removed."}
              </p>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90"
              >
                <ArrowLeft size={16} />
                Back to Blogs
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const hasValidImage =
    typeof blog.image === "string" &&
    blog.image.trim() !== "" &&
    !blog.image.endsWith("/undefined");
  const embedUrl = getYoutubeEmbedUrl(blog.youtubeLink);

  return (
    <>
      <section className="bg-slate-50/70 py-8 sm:py-12">
        <div className="container-x">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-xs transition hover:border-primary/40 hover:text-primary"
            >
              <ArrowLeft size={16} />
              Back to Blogs
            </Link>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[1fr_350px]">
            <article className="space-y-8">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                <div className="relative overflow-hidden bg-slate-100">
                  {hasValidImage ? (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-[260px] w-full object-cover transition duration-500 hover:scale-[1.02] sm:h-[420px] lg:h-[460px]"
                    />
                  ) : (
                    <ImagePlaceholder
                      icon={FileText}
                      tone={blog.tone ?? 0}
                      className="h-[260px] w-full sm:h-[420px] lg:h-[460px]"
                    />
                  )}
                </div>

                <div className="p-6 sm:p-9 lg:p-10">
                  <div className="mb-5 flex flex-wrap items-center gap-3 border-b border-slate-100 pb-5 text-sm">
                    {blog.date && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3.5 py-1.5 font-medium text-slate-700">
                        <Calendar size={15} className="text-primary" />
                        {String(blog.date).slice(0, 10)}
                      </span>
                    )}
                    {blog.youtubeLink && (
                      <a
                        href={blog.youtubeLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3.5 py-1.5 font-semibold text-primary transition hover:bg-primary hover:text-white"
                      >
                        <Video size={15} />
                        Watch on YouTube
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>

                  <h1 className="mb-6 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
                    {blog.title}
                  </h1>

                  <div className="whitespace-pre-line text-base leading-8 text-slate-700 sm:text-[17px]">
                    {blog.description}
                  </div>

                  {embedUrl && (
                    <div className="mt-10 border-t border-slate-100 pt-8">
                      <div className="mb-4 flex items-center gap-2 text-lg font-bold text-navy">
                        <Video size={18} className="text-primary" />
                        <span>Video Overview</span>
                      </div>
                      <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-md">
                        <iframe
                          src={embedUrl}
                          title={blog.title}
                          className="h-full w-full"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                <ContactForm mode="comment" blogId={blog._id || blog.id} />
              </div>
            </article>

            <aside className="space-y-7 lg:sticky lg:top-24">
              {categories.length > 0 && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Sparkles size={18} className="text-primary" />
                    <h3 className="text-lg font-bold text-navy">
                      {t?.blog?.categories || "Categories"}
                    </h3>
                  </div>
                  <ul className="space-y-2.5">
                    {categories.map((c, idx) => (
                      <li key={`${c}-${idx}`}>
                        <Link
                          href="/blog"
                          className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-sm font-semibold text-navy transition hover:border-primary hover:bg-primary hover:text-white"
                        >
                          <span className="truncate">{c}</span>
                          <span className="text-xs opacity-70">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <h3 className="mb-4 border-b border-slate-100 pb-3 text-lg font-bold text-navy">
                  {t?.blog?.recent || "Recent Posts"}
                </h3>
                <ul className="space-y-4">
                  {recentBlogs.slice(0, 3).map((b, idx) => {
                    const itemId = b._id || b.id;
                    const hasThumb =
                      typeof b.image === "string" &&
                      b.image.trim() !== "" &&
                      !b.image.endsWith("/undefined");

                    return (
                      <li key={itemId || idx}>
                        <Link
                          href={
                            itemId
                              ? `/blog/${encodeURIComponent(itemId)}`
                              : "/blog"
                          }
                          className="group flex items-center gap-3.5 rounded-xl p-1.5 transition hover:bg-slate-50"
                        >
                          {hasThumb ? (
                            <img
                              src={b.image}
                              alt={b.title}
                              className="h-16 w-16 shrink-0 rounded-xl border border-slate-200/70 object-cover"
                            />
                          ) : (
                            <ImagePlaceholder
                              tone={b.tone ?? idx}
                              className="h-16 w-16 shrink-0 rounded-xl"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 text-sm font-semibold leading-snug text-navy transition group-hover:text-primary">
                              {b.title}
                            </p>
                            <p className="mt-1 text-xs font-medium text-slate-500">
                              {b.date ? String(b.date).slice(0, 10) : ""}
                            </p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetailsMain;
