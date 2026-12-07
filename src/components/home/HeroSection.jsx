"use client";

import { Play, ArrowRight } from "lucide-react";
import Button from "@/shared/Button";
import heroimage from "@/images/hero-team-puzzle.png";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

const HeroSection = () => {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section className="relative overflow-hidden bg-[#F0F4FF] py-20 lg:py-28">
      <div className="pointer-events-none absolute -top-24 left-1/3 h-96 w-96 rounded-full bg-white/40" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
        <div className="order-2 relative lg:order-1 lg:col-span-6">
          <div className="hero-float-gentle pointer-events-none absolute -left-20 -top-20 flex h-64 w-64 items-center justify-center">
            <span className="hero-ring-spin absolute h-64 w-64 rounded-full border border-dashed border-primary/15" />
            <span className="hero-ring-spin-reverse absolute h-48 w-48 rounded-full border border-dotted border-primary/20" />
            <span className="hero-ring-pulse absolute h-32 w-32 rounded-full border border-primary/20" />
            <span className="hero-ring-pulse-delayed absolute h-16 w-16 rounded-full bg-primary/10" />
          </div>

          <span className="relative mb-3 block text-xs font-bold uppercase tracking-wider text-primary">
            {h.tag}
          </span>

          <h1 className="relative text-4xl font-extrabold leading-[1.15] text-navy md:text-5xl lg:text-[54px]">
            {h.title}
          </h1>

          <p className="relative mt-5 max-w-lg text-sm leading-relaxed text-slate-500 md:text-base">
            {h.text}
          </p>

          <div className="relative mt-9 flex flex-wrap items-center gap-7">
            <Button
              href="/about"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-primary/25"
            >
              {h.aboutBtn}
              <ArrowRight size={15} />
            </Button>

            <button
              type="button"
              className="group flex items-center gap-3.5 text-left"
            >
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-primary/20">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-white shadow-sm">
                  <Play size={14} fill="currentColor" className="ml-0.5" />
                </span>
              </span>
              <span>
                <span className="block text-sm font-bold text-navy">
                  {h.watch}
                </span>
                <span className="block text-xs text-slate-500">
                  {h.subscribe}
                </span>
              </span>
            </button>
          </div>
        </div>

        <div className="order-1 relative flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full border border-white/80" />
          <Image
            src={heroimage}
            alt={h.alt}
            className=""
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
