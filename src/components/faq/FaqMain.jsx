"use client";

import PageBanner from "@/shared/PageBanner";
import SectionTitle from "@/shared/SectionTitle";
import FaqAccordion from "./FaqAccordion";
import { useLanguage } from "@/context/LanguageContext";

const FaqMain = () => {
  const { t, data } = useLanguage();
  const { faqs } = data;

  return (
    <>
      <PageBanner title={t.menu.faq} />
      <section className="bg-soft py-20">
        <div className="container-x max-w-3xl">
          <SectionTitle tag={t.faq.tag} title={t.faq.title} highlight={t.faq.highlight} />
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
};

export default FaqMain;
