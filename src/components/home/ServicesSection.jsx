"use client";

import SectionTitle from "@/shared/SectionTitle";
import Button from "@/shared/Button";
import ServiceCard from "@/components/common/ServiceCard";
import { useLanguage } from "@/context/LanguageContext";

const ServicesSection = () => {
  const { t, data } = useLanguage();
  const { services } = data;
  const s = t.services;

  return (
    <section className="py-12">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-[#070B1E] px-6 pb-40 pt-16 md:px-14">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-25 mix-blend-luminosity md:w-3/5"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              maskImage: "linear-gradient(to right, transparent, black 40%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 40%)",
            }}
          />

          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#684DF4]/20 blur-[100px]" />
          <div className="pointer-events-none absolute right-10 top-10 h-80 w-80 rounded-full bg-blue-600/15 blur-[110px]" />

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 1200 450"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M 480 -20 C 620 120, 670 300, 630 470"
              stroke="#2563EB"
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
            <path
              d="M 505 -20 C 645 120, 695 300, 655 470"
              stroke="#3B82F6"
              strokeWidth="1.5"
              strokeOpacity="0.4"
            />
            <path
              d="M -20 340 C 120 340, 140 430, 220 460"
              stroke="#2563EB"
              strokeWidth="1.5"
              strokeOpacity="0.5"
            />
            <path
              d="M 880 -20 C 780 140, 750 320, 820 470"
              stroke="#684DF4"
              strokeWidth="1.2"
              strokeOpacity="0.35"
            />
          </svg>

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-0 select-none text-5xl font-extrabold tracking-tight text-white/[0.06] md:-top-11 md:text-7xl"
              >
                Services
              </span>

              <SectionTitle
                center={false}
                light
                tag={s.tag}
                title={s.title}
                highlight={s.highlight}
              />
            </div>

            <div className="md:mb-4">
              <Button href="/services">{s.viewAll}</Button>
            </div>
          </div>
        </div>

        <div className="relative z-20 -mt-28 grid gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {services.slice(0, 4).map((item) => (
            <ServiceCard key={item.title} service={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
