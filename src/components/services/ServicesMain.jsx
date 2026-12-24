"use client";

import Link from "next/link";
import { ArrowUpRight, Code } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import SectionTitle from "@/shared/SectionTitle";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import ProcessSection from "@/components/home/ProcessSection";
import ConsultationSection from "@/components/home/ConsultationSection";
import { useLanguage } from "@/context/LanguageContext";
import { useServices } from "@/lib/hooks/useApi";

const ServicesMain = () => {
  const { t, data } = useLanguage();
  const { data: apiResponse, isLoading } = useServices({ limit: 50 });
  const s = t.services;

  const apiServices = Array.isArray(apiResponse?.data)
    ? apiResponse.data
    : Array.isArray(apiResponse)
      ? apiResponse
      : [];

  const services = apiServices.length > 0 ? apiServices : data?.services || [];

  return (
    <>
      <section className="py-10 min-h-screen">
        <div className="container-x">
          <SectionTitle
            tag={s.pageTag}
            title={s.title}
            highlight={s.highlight}
          />

          {isLoading && apiServices.length === 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-slate-100"
                />
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((item, idx) => {
                const id = item._id || item.id;
                const heading = item.subject || item.title;
                const body = item.details || item.description || "";
                const detailsHref = id
                  ? `/service-details/${encodeURIComponent(id)}`
                  : "/service-details";
                const hasValidImage =
                  typeof item.image === "string" &&
                  item.image.trim() !== "" &&
                  !item.image.endsWith("/undefined");

                return (
                  <div
                    key={id || heading || idx}
                    className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <Link
                      href={detailsHref}
                      className="block h-44 overflow-hidden bg-slate-100"
                    >
                      {hasValidImage ? (
                        <img
                          src={item.image}
                          alt={heading}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <ImagePlaceholder
                          icon={Code}
                          tone={item.tone ?? idx}
                          className="h-full w-full"
                        />
                      )}
                    </Link>
                    <div className="p-5">
                      <h3 className="mb-2 text-lg font-bold text-navy">
                        <Link
                          href={detailsHref}
                          className="transition hover:text-primary"
                        >
                          {heading}
                        </Link>
                      </h3>
                      <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {body}
                      </p>
                      <Link
                        href={detailsHref}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                      >
                        <span>Details</span>
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
      <ProcessSection />
      <ConsultationSection />
    </>
  );
};

export default ServicesMain;
