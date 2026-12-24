"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Check, Phone, Code, ArrowLeft } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import Button from "@/shared/Button";
import { useLanguage } from "@/context/LanguageContext";
import { useServices } from "@/lib/hooks/useApi";

const ServiceDetailsMain = () => {
  const { t, data } = useLanguage();
  const { contactInfo } = data;
  const d = t.serviceDetails;
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("id");

  const { data: apiResponse, isLoading } = useServices({ limit: 50 });
  const apiServices = Array.isArray(apiResponse?.data)
    ? apiResponse.data
    : Array.isArray(apiResponse)
      ? apiResponse
      : [];

  const services = apiServices.length > 0 ? apiServices : data?.services || [];
  const activeService =
    services.find((item) => (item._id || item.id) === selectedId) ||
    services[0] ||
    null;

  const activeSubject = activeService?.subject || activeService?.title || d.all;
  const activeDetails =
    activeService?.details || activeService?.description || d.p1;
  const hasValidImage =
    typeof activeService?.image === "string" &&
    activeService.image.trim() !== "" &&
    !activeService.image.endsWith("/undefined");

  return (
    <>
      <section className="py-10 min-h-screen">
        <div className="container-x grid gap-10 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-6">
            <div className="rounded-xl bg-soft p-5">
              <h3 className="mb-4 text-xl font-bold text-navy">{d.all}</h3>
              <ul className="space-y-2">
                {services.slice(0, 8).map((s, idx) => {
                  const id = s._id || s.id;
                  const label = s.subject || s.title;
                  const isActive =
                    activeService &&
                    (s._id || s.id) === (activeService._id || activeService.id);

                  return (
                    <li key={id || label || idx}>
                      <Link
                        href={
                          id
                            ? `/service-details?id=${encodeURIComponent(id)}`
                            : "/service-details"
                        }
                        className={`flex items-center justify-between rounded-md px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? "bg-primary text-white"
                            : "bg-white text-navy hover:bg-primary hover:text-white"
                        }`}
                      >
                        <span>{label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-xl bg-navy p-6 text-center text-white">
              <Phone size={36} className="mx-auto mb-3 text-accent" />
              <h4 className="mb-1 text-lg font-bold">{d.helpTitle}</h4>
              <p className="mb-4 text-accent">{contactInfo.phone}</p>
              <Button href="/contact" variant="light">
                {d.button}
              </Button>
            </div>
          </aside>

          <div>
            <div className="mb-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-primary"
              >
                <ArrowLeft size={16} />
                Back to Services
              </Link>
            </div>

            {isLoading && !activeService ? (
              <div className="h-80 animate-pulse rounded-xl bg-slate-200" />
            ) : activeService ? (
              <>
                {hasValidImage ? (
                  <img
                    src={activeService.image}
                    alt={activeSubject}
                    className="mb-8 h-80 w-full rounded-xl object-cover"
                  />
                ) : (
                  <ImagePlaceholder
                    icon={Code}
                    tone={2}
                    className="mb-8 h-80 rounded-xl"
                  />
                )}

                <h2 className="mb-4 text-3xl font-bold text-navy">
                  {activeSubject}
                </h2>
                <p className="mb-6 whitespace-pre-line leading-relaxed text-slate-700">
                  {activeDetails}
                </p>

                {Array.isArray(d.points) && d.points.length > 0 && (
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {d.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2 font-semibold text-navy"
                      >
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-white">
                          <Check size={14} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </>
            ) : (
              <p className="text-slate-600">No service details available.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetailsMain;
