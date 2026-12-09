"use client";

import SectionTitle from "@/shared/SectionTitle";
import Button from "@/shared/Button";
import ProgressCircle from "@/components/common/ProgressCircle";
import { useLanguage } from "@/context/LanguageContext";

const values = [90, 95];

const WhyChooseSection = () => {
  const { t } = useLanguage();
  const w = t.whyChoose;

  return (
    <section className="relative overflow-hidden bg-[#F5F7FA] py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.9) 0px, rgba(255,255,255,0.9) 55px, rgba(226,232,240,0.45) 55px, rgba(226,232,240,0.45) 115px)",
        }}
      />

      <div className="pointer-events-none absolute -left-3 top-1/2 -translate-y-1/2">
        <div className="h-5 w-5 rounded-full border border-[#684DF4]/70" />
        <div className="mt-3 h-1.5 w-1.5 rounded-full bg-[#684DF4]/40" />
      </div>

      <div className="container-x relative z-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-9 left-0 select-none text-5xl font-extrabold uppercase tracking-tight text-[#684DF4]/[0.05] md:-top-11 md:text-7xl"
          >
            CHOOSE US
          </span>

          <SectionTitle
            center={false}
            tag={w.tag}
            title={w.title}
            highlight={w.highlight}
          />

          <p className="-mt-4 mb-8 text-sm leading-relaxed text-slate-500 md:text-base">
            {w.text}
          </p>

          <div className="mb-10 grid gap-6 sm:grid-cols-2">
            {w.circles.map((c, i) => (
              <ProgressCircle
                key={c.label}
                value={values[i]}
                label={c.label}
                text={c.text}
              />
            ))}
          </div>

          <Button
            href="/about"
            className="!rounded-md !bg-[#684DF4] !px-7 !py-3.5 text-xs font-semibold uppercase tracking-wider !text-white shadow-lg shadow-[#684DF4]/30 hover:!bg-[#563ad8]"
          >
            {w.button}
          </Button>
        </div>

        <div className="relative mx-auto flex w-full max-w-[520px] items-center justify-center">
          <svg
            viewBox="0 0 600 600"
            className="pointer-events-none absolute -inset-6 h-[112%] w-[112%] text-[#684DF4]/[0.12]"
            fill="currentColor"
          >
            <path d="M498,376Q454,452,377,502Q300,552,208,520Q116,488,71,394Q26,300,74,209Q122,118,211,71Q300,24,392,66Q484,108,513,204Q542,300,498,376Z" />
          </svg>

          <div className="relative z-10 h-[360px] w-[360px] overflow-hidden rounded-[58%_42%_48%_52%/56%_46%_54%_44%] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] sm:h-[430px] sm:w-[430px]">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
              alt={w.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="float-slow absolute right-6 top-0 z-20 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#684DF4] text-center text-white ring-[8px] ring-[#684DF4]/20 shadow-[0_15px_35px_rgba(104,77,244,0.4)] sm:right-12 sm:top-2 sm:h-32 sm:w-32">
            <p className="text-2xl font-extrabold leading-none sm:text-3xl">
              {w.clientsNumber}
            </p>
            <p className="mt-1.5 text-[11px] font-medium leading-tight text-white/95 sm:text-xs">
              {w.clients}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
