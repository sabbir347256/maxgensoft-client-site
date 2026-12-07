"use client";

import Link from "next/link";
import { Calendar, MessageSquare, User, FileText } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import ContactForm from "@/components/forms/ContactForm";
import { useLanguage } from "@/context/LanguageContext";

const BlogDetailsMain = () => {
  const { t, num, data } = useLanguage();
  const { blogs, services } = data;
  const categories = services.slice(0, 5).map((s) => s.title);

  return (
    <>
      <PageBanner title={t.menu.blogDetails} />
      <section className="py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_340px]">
          <article>
            <ImagePlaceholder
              icon={FileText}
              tone={0}
              className="mb-6 h-96 rounded-xl"
            />
            <div className="mb-4 flex flex-wrap gap-5 text-sm">
              <span className="flex items-center gap-1">
                <Calendar size={15} />
                {blogs[0].date}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare size={15} />
                {num(blogs[0].comments)} {t.common.comments}
              </span>
              <span className="flex items-center gap-1">
                <User size={15} />
                {t.common.by}
              </span>
            </div>
            <h2 className="mb-4 text-3xl font-bold text-navy">
              {blogs[0].title}
            </h2>
            <p className="mb-4 leading-relaxed">{t.blog.detailsP1}</p>
            <p className="mb-10 leading-relaxed">{t.blog.detailsP2}</p>
            <ContactForm mode="comment" />
          </article>

          <aside className="space-y-6">
            <div className="rounded-xl bg-soft p-5">
              <h3 className="mb-4 text-xl font-bold text-navy">{t.blog.categories}</h3>
              <ul className="space-y-2">
                {categories.map((c) => (
                  <li key={c}>
                    <Link
                      href="/blog"
                      className="block rounded-md bg-white px-4 py-3 text-sm font-semibold text-navy hover:bg-primary hover:text-white"
                    >
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-soft p-5">
              <h3 className="mb-4 text-xl font-bold text-navy">{t.blog.recent}</h3>
              <ul className="space-y-4">
                {blogs.slice(0, 3).map((b) => (
                  <li key={b.title} className="flex gap-3">
                    <ImagePlaceholder
                      tone={b.tone}
                      className="h-16 w-16 shrink-0 rounded-md"
                    />
                    <div>
                      <Link
                        href="/blog-details"
                        className="text-sm font-semibold text-navy hover:text-primary"
                      >
                        {b.title}
                      </Link>
                      <p className="text-xs">{b.date}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default BlogDetailsMain;
