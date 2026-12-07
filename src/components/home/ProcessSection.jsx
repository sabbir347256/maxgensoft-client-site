"use client";

import SectionTitle from "@/shared/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";

const ProcessSection = () => {
  const { t, num, data } = useLanguage();
  const { steps } = data;

  return (
    <section className="bg-soft py-20">
      <div className="container-x">
        <SectionTitle tag={t.process.tag} title={t.process.title} />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, icon: Icon }, i) => (
            <div key={title} className="relative text-center">
              <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-white text-lg font-bold text-primary shadow-lg">
                {num(String(i + 1).padStart(2, "0"))}
              </span>
              <div className="mx-auto mb-3 grid h-16 w-16 place-items-center rounded-2xl bg-white text-primary shadow">
                <Icon size={30} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-navy">{title}</h3>
              <p className="text-sm">{t.process.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
