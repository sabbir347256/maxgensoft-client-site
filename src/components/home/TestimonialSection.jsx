"use client";

import { Star, User } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";

const defaultAvatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
];

const TestimonialSection = () => {
  const { t, data } = useLanguage();
  const { testimonials } = data;
  const ts = t.testimonials;

  return (
    <section className="py-12">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-[#070B1E] px-6 pb-36 pt-16 md:px-14">
          <svg
            aria-hidden="true"
            className="pointer-events-none inset-0 h-full w-full opacity-[0.14] absolute"
            viewBox="0 0 1200 420"
            fill="none"
          >
            {Array.from({ length: 14 }, (_, row) =>
              Array.from({ length: 42 }, (_, col) => {
                const x = 45 + col * 27;
                const y = 35 + row * 25;
                const inContinent =
                  (col > 4 && col < 13 && row > 2 && row < 9) ||
                  (col > 8 && col < 14 && row >= 8 && row < 13) ||
                  (col > 18 && col < 38 && row > 1 && row < 10) ||
                  (col > 18 && col < 26 && row >= 6 && row < 12) ||
                  (col > 31 && col < 38 && row >= 9 && row < 13);
                if (!inContinent) return null;
                return (
                  <circle
                    key={`${row}-${col}`}
                    cx={x}
                    cy={y}
                    r="1.6"
                    fill="#94A3B8"
                  />
                );
              }),
            )}
          </svg>

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 left-4 h-32 w-32 opacity-30"
            viewBox="0 0 120 120"
            fill="none"
          >
            {Array.from({ length: 8 }, (_, idx) => (
              <line
                key={idx}
                x1={10 + idx * 11}
                y1="110"
                x2={65 + idx * 11}
                y2="45"
                stroke="#E2E8F0"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            ))}
          </svg>

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-8 h-28 w-16 opacity-85"
            viewBox="0 0 60 110"
            fill="none"
          >
            <path
              d="M 16 10 C 38 18, 8 34, 30 44 C 52 54, 12 72, 34 84 C 46 90, 38 100, 28 102"
              stroke="#684DF4"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 text-center">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 select-none text-5xl font-extrabold uppercase tracking-wider text-white/[0.06] sm:text-6xl md:-top-10 md:text-7xl"
            >
              TESTIMONIALS
            </span>

            <SectionTitle
              light
              tag={ts.tag}
              title={ts.title}
              highlight={ts.highlight}
            />
          </div>
        </div>

        <div className="relative z-20 -mt-24 grid gap-7 px-4 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {testimonials.slice(0, 3).map((item, idx) => {
            const avatar =
              item.image || defaultAvatars[idx % defaultAvatars.length];

            return (
              <div
                key={item.name}
                className="group relative flex flex-col justify-between rounded-2xl bg-white p-7 pt-8 shadow-[0_14px_40px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(104,77,244,0.16)]"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div className="relative -mt-14 shrink-0">
                      <div className="h-20 w-20 overflow-hidden rounded-xl border-[3px] border-white bg-slate-100 shadow-md">
                        {avatar ? (
                          <img
                            src={avatar}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="grid h-full w-full place-items-center bg-[#684DF4] text-white">
                            <User size={30} />
                          </span>
                        )}
                      </div>

                      <span className="absolute -bottom-2.5 left-1/2 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full bg-[#684DF4] text-xs font-extrabold tracking-tighter text-white shadow-md ring-2 ring-white">
                        66
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-[#684DF4]">
                      {[...Array(5)].map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          size={15}
                          fill="currentColor"
                          strokeWidth={1.8}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mb-6 text-sm leading-relaxed text-slate-500">
                    {item.text || ts.text}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4 text-left">
                  <h4 className="text-base font-bold text-[#0F172A]">
                    {item.name}
                  </h4>
                  <p className="mt-0.5 text-xs font-medium text-slate-400">
                    {item.role}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
