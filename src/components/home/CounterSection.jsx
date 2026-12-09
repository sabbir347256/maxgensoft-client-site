"use client";

import { useLanguage } from "@/context/LanguageContext";

const CounterSection = () => {
  const { data } = useLanguage();
  const { counters } = data;

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#5838EB] via-[#684DF4] to-[#7459F7] py-14 text-white">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 22 }, (_, i) => {
          const offset = i * 9;
          return (
            <path
              key={i}
              d={`M -60 ${155 + offset * 0.4} C 260 ${40 + offset * 0.85}, 560 ${195 - offset * 0.55}, 920 ${65 + offset * 0.65} S 1320 ${130 - offset * 0.35}, 1500 ${20 + offset * 0.5}`}
              stroke="#FFFFFF"
              strokeWidth="0.9"
              strokeOpacity={0.12 + (i % 4) * 0.04}
            />
          );
        })}
      </svg>

      <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#3B1FD1]/40 blur-3xl" />

      <div className="container-x relative z-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {counters.map(({ number, label, icon: Icon }) => (
          <div
            key={label}
            className="group flex items-center justify-center gap-4 text-white lg:justify-start"
          >
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full translate-x-[-3px] translate-y-[2px] text-[#0B0F29] transition-transform duration-300 group-hover:scale-105"
                fill="currentColor"
              >
                <path d="M51 7C66 7 82 14 88 28C94 42 93 61 83 74C73 87 54 93 38 90C22 87 10 75 8 59C6 43 13 24 25 14C33 8 42 7 51 7Z" />
              </svg>

              <svg
                viewBox="0 0 100 100"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full text-white shadow-md transition-transform duration-300 group-hover:scale-105"
                fill="currentColor"
              >
                <path d="M51 7C66 7 82 14 88 28C94 42 93 61 83 74C73 87 54 93 38 90C22 87 10 75 8 59C6 43 13 24 25 14C33 8 42 7 51 7Z" />
              </svg>

              <span className="relative z-10 grid place-items-center text-[#684DF4] transition-transform duration-300 group-hover:scale-110">
                {Icon && <Icon size={30} strokeWidth={1.9} />}
              </span>
            </div>

            <div className="text-left">
              <p className="text-3xl font-extrabold leading-tight tracking-tight text-white md:text-[34px]">
                {number}
              </p>
              <p className="mt-0.5 text-sm font-medium text-white/90">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CounterSection;
