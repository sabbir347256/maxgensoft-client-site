"use client";

import { Users } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import Button from "@/shared/Button";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import ProgressCircle from "@/components/common/ProgressCircle";
import { useLanguage } from "@/context/LanguageContext";

const values = [90, 95];

const WhyChooseSection = () => {
  const { t } = useLanguage();
  const w = t.whyChoose;

  return (
    <section className="py-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle center={false} tag={w.tag} title={w.title} highlight={w.highlight} />
          <p className="-mt-6 mb-8 leading-relaxed">{w.text}</p>
          <div className="mb-8 grid gap-6 sm:grid-cols-2">
            {w.circles.map((c, i) => (
              <ProgressCircle key={c.label} value={values[i]} label={c.label} text={c.text} />
            ))}
          </div>
          <Button href="/about">{w.button}</Button>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <ImagePlaceholder icon={Users} tone={2} className="h-96 rounded-[50%_50%_45%_55%/45%_55%_45%_55%]" />
          <div className="float-slow absolute -top-2 right-4 rounded-full bg-primary px-6 py-4 text-center text-white shadow-xl">
            <p className="text-2xl font-bold">{w.clientsNumber}</p>
            <p className="text-xs">{w.clients}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
