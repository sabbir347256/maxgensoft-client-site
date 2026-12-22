"use client";

import PageBanner from "@/shared/PageBanner";
import SectionTitle from "@/shared/SectionTitle";
import ServiceCard from "@/components/common/ServiceCard";
import ProcessSection from "@/components/home/ProcessSection";
import ConsultationSection from "@/components/home/ConsultationSection";
import { useLanguage } from "@/context/LanguageContext";

const ServicesMain = () => {
  const { t, data } = useLanguage();
  const { services } = data;
  const s = t.services;

  return (
    <>
      <PageBanner title={t.menu.services} />
      <section className="py-20">
        <div className="container-x">
          <SectionTitle
            tag={s.pageTag}
            title={s.title}
            highlight={s.highlight}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((item) => (
              <ServiceCard key={item.title} service={item} />
            ))}
          </div>
        </div>
      </section>
      <ProcessSection />
      <ConsultationSection />
    </>
  );
};

export default ServicesMain;
