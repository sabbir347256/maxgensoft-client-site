"use client";

import Link from "next/link";
import { Check, Phone, Code } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import Button from "@/shared/Button";
import { useLanguage } from "@/context/LanguageContext";

const ServiceDetailsMain = () => {
  const { t, data } = useLanguage();
  const { services, contactInfo } = data;
  const d = t.serviceDetails;

  return (
    <>
      <PageBanner title={t.menu.serviceDetails} />
      <section className="py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-6">
            <div className="rounded-xl bg-soft p-5">
              <h3 className="mb-4 text-xl font-bold text-navy">{d.all}</h3>
              <ul className="space-y-2">
                {services.slice(0, 6).map((s) => (
                  <li key={s.title}>
                    <Link href="/service-details" className="flex items-center justify-between rounded-md bg-white px-4 py-3 text-sm font-semibold text-navy hover:bg-primary hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-navy p-6 text-center text-white">
              <Phone size={36} className="mx-auto mb-3 text-accent" />
              <h4 className="mb-1 text-lg font-bold">{d.helpTitle}</h4>
              <p className="mb-4 text-accent">{contactInfo.phone}</p>
              <Button href="/contact" variant="light">{d.button}</Button>
            </div>
          </aside>

          <div>
            <ImagePlaceholder icon={Code} tone={2} className="mb-8 h-80 rounded-xl" />
            <h2 className="mb-4 text-3xl font-bold text-navy">{services[0].title}</h2>
            <p className="mb-4 leading-relaxed">{d.p1}</p>
            <p className="mb-6 leading-relaxed">{d.p2}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {d.points.map((p) => (
                <li key={p} className="flex items-center gap-2 font-semibold text-navy">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-white"><Check size={14} /></span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetailsMain;
