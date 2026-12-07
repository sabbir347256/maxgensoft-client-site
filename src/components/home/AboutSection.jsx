"use client";

import { useState } from "react";
import { Play, Network, ArrowRight } from "lucide-react";
import Image from "next/image";
import Button from "@/shared/Button";
import aboutTeamImg from "@/images/about-team.png";
import awardWinnerImg from "@/images/award-winner.jpg";
import { useLanguage } from "@/context/LanguageContext";

const tabMeta = {
  award: { image: awardWinnerImg, href: "/about" },
  tech: { image: aboutTeamImg, href: "/about" },
};

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState("award");
  const { t } = useLanguage();
  const a = t.about;
  const currentTab = { ...a.tabs[activeTab], ...tabMeta[activeTab] };

  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
        <div className="relative mx-auto w-full  lg:col-span-6">
          <div className="pointer-events-none absolute -right-4 -top-6 h-44 w-48 rounded-[60%_40%_55%_45%/50%_60%_40%_50%] bg-primary/15" />

          <div className="pointer-events-none absolute -top-2 right-8 z-20 h-12 w-24 rotate-[-22deg] rounded-[70%_30%_60%_40%/60%_40%_60%_40%] bg-primary" />

          <div className="pointer-events-none absolute -bottom-5 left-10 z-20 h-16 w-10 rotate-[25deg] rounded-[60%_40%_40%_60%/50%_60%_40%_50%] bg-primary" />

          <div className="pointer-events-none absolute -bottom-7 left-28 z-20 h-11 w-14 rotate-[15deg] rounded-[50%_50%_60%_40%/40%_60%_40%_60%] bg-primary" />

          <div className="pointer-events-none absolute right-2 top-1/2 z-20 h-5 w-5 -translate-y-1/2 rounded-full border-2 border-primary/50" />

          <div className="relative z-10 h-[360px] w-full overflow-hidden rounded-[46%_54%_52%_48%/48%_44%_56%_52%] bg-slate-100 sm:h-[400px]">
            <Image
              src={aboutTeamImg}
              alt={a.alt}
              fill
              className="object-cover"
            />
            <button
              type="button"
              aria-label={a.play}
              className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-primary shadow-lg"
            >
              <Play size={18} fill="currentColor" className="ml-0.5" />
            </button>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="pointer-events-none select-none font-extrabold leading-none text-slate-100">
            <span className="block text-5xl sm:text-6xl">{a.ghost}</span>
          </div>

          <div className="-mt-6 mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
            <span className="grid h-6 w-6 place-items-center rounded border border-primary/30 bg-primary/5">
              <Network size={13} />
            </span>
            <span>{a.eyebrow}</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-tight text-navy sm:text-4xl lg:text-[42px]">
            {a.title}{" "}
            <span className="text-primary">{a.highlight}</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-500">
            {a.text}
          </p>

          <div className="mt-7 max-w-xl bg-white shadow-[0_14px_40px_rgba(15,23,42,0.07)]">
            <div className="grid grid-cols-2">
              {Object.keys(tabMeta).map((key) => {
                const isActive = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveTab(key)}
                    className={`relative py-3.5 text-center text-xs font-bold uppercase tracking-wider ${
                      isActive
                        ? "bg-primary text-white"
                        : "bg-[#191638] text-white/90"
                    }`}
                  >
                    {a.tabs[key].label}
                    {isActive && (
                      <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-primary" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="grid items-center gap-5 p-6 sm:grid-cols-12">
              <div className="relative h-36 w-full overflow-hidden rounded sm:col-span-5">
                <Image
                  src={currentTab.image}
                  alt={currentTab.heading}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-7">
                <h3 className="text-lg font-bold leading-snug text-navy">
                  {currentTab.heading}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {currentTab.description}
                </p>
                <div className="mt-4">
                  <Button
                    href={currentTab.href}
                    className="inline-flex items-center gap-2 rounded bg-primary px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white"
                  >
                    {currentTab.cta}
                    <ArrowRight size={13} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
