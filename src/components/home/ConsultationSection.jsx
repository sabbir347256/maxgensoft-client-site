"use client";

import { Headphones, Phone } from "lucide-react";
import Button from "@/shared/Button";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";

const ConsultationSection = () => {
  const { t } = useLanguage();
  const c = t.consultation;

  return (
    <section className="py-20">
      <div className="container-x">
        <div className="grid items-center overflow-hidden rounded-2xl bg-soft md:grid-cols-2">
          <ImagePlaceholder icon={Headphones} tone={1} className="h-72 md:h-full md:min-h-72" />
          <div className="relative p-8 md:p-12">
            <span className="text-xs font-semibold uppercase text-primary">{c.tag}</span>
            <h2 className="mb-6 mt-2 text-3xl font-bold text-navy">{c.title}</h2>
            <Button href="/contact">{c.button}</Button>
            <Phone size={90} className="absolute bottom-4 right-6 text-primary/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;
