"use client";

import SectionTitle from "@/shared/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";

const ProcessSection = () => {
  const { t, num, data } = useLanguage();
  const { steps } = data;

  return (
    <section className="relative overflow-hidden bg-[#F5F7FA] py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.9) 0px, rgba(255,255,255,0.9) 55px, rgba(226,232,240,0.45) 55px, rgba(226,232,240,0.45) 115px)",
        }}
      />

      <div className="container-x relative z-10">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 select-none text-5xl font-extrabold uppercase tracking-wider text-[#684DF4]/[0.06] sm:text-6xl md:text-7xl"
          >
            PROCESS
          </span>

          <SectionTitle
            tag={t.process.tag}
            title={t.process.title}
            highlight={t.process.highlight}
          />
        </div>

        <div className="relative mt-6">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-28 w-full -translate-y-1/2 lg:block"
            viewBox="0 0 1200 120"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M 180 65 Q 300 18 420 65"
              stroke="#684DF4"
              strokeWidth="1.8"
              strokeOpacity="0.65"
            />
            <path
              d="M 480 65 Q 600 18 720 65"
              stroke="#684DF4"
              strokeWidth="1.8"
              strokeOpacity="0.65"
            />
            <path
              d="M 780 65 Q 900 18 1020 65"
              stroke="#684DF4"
              strokeWidth="1.8"
              strokeOpacity="0.65"
            />
          </svg>

          <div className="relative z-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, icon: Icon }, i) => (
              <div
                key={title}
                className="group relative mt-8 flex flex-col items-center rounded-2xl bg-white px-6 pb-9 pt-14 text-center shadow-[0_12px_35px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(104,77,244,0.14)]"
              >
                <div className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#684DF4]/15 p-1.5 transition-transform duration-300 group-hover:scale-110">
                  <span className="grid h-full w-full place-items-center rounded-full bg-[#684DF4] text-base font-extrabold text-white shadow-md shadow-[#684DF4]/40">
                    {num(String(i + 1).padStart(2, "0"))}
                  </span>
                </div>

                <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-[#684DF4]/[0.07] text-[#684DF4] transition-colors duration-300 group-hover:bg-[#684DF4] group-hover:text-white">
                  {Icon && <Icon size={32} strokeWidth={1.8} />}
                </div>

                <h3 className="mb-2.5 text-lg font-bold text-[#0F172A]">
                  {title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-500">
                  {t.process.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
