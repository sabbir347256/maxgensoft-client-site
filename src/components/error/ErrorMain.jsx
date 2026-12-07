"use client";

import { Home, SearchX } from "lucide-react";
import Link from "next/link";
import PageBanner from "@/shared/PageBanner";
import { useLanguage } from "@/context/LanguageContext";

const ErrorMain = () => {
  const { t } = useLanguage();
  const e = t.error;

  return (
    <>
      <PageBanner title={t.menu.errorPage} />
      <section className="py-24 text-center">
        <div className="container-x">
          <div className="float-slow mx-auto mb-6 grid h-28 w-28 place-items-center rounded-full bg-soft text-primary">
            <SearchX size={54} />
          </div>
          <h2 className="text-8xl font-bold text-primary">{e.code}</h2>
          <h3 className="mb-3 mt-2 text-3xl font-bold text-navy">{e.heading}</h3>
          <p className="mx-auto mb-8 max-w-md">{e.text}</p>
          <Link href="/" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold uppercase text-white hover:bg-navy">
            <Home size={16} /> {e.back}
          </Link>
        </div>
      </section>
    </>
  );
};

export default ErrorMain;
