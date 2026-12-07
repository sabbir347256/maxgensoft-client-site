"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const PageBanner = ({ title }) => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-[#1b1458] to-primary py-20 text-center text-white">
      <span className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
      <span className="absolute -bottom-20 right-10 h-64 w-64 rounded-full bg-white/10" />
      <div className="container-x relative">
        <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-4 flex items-center justify-center gap-2 text-sm font-medium">
          <Link href="/" className="hover:text-accent">{t.common.home}</Link>
          <ChevronRight size={14} />
          <span className="text-accent">{title}</span>
        </p>
      </div>
    </section>
  );
};

export default PageBanner;
