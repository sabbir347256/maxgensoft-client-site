"use client";

import PageBanner from "@/shared/PageBanner";
import AboutSection from "@/components/home/AboutSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import CounterSection from "@/components/home/CounterSection";
import TeamSection from "@/components/home/TeamSection";
import BrandsSection from "@/components/home/BrandsSection";
import { useLanguage } from "@/context/LanguageContext";

const AboutMain = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner title={t.menu.about} />
      <AboutSection />
      <WhyChooseSection />
      <CounterSection />
      <TeamSection />
      <BrandsSection />
    </>
  );
};

export default AboutMain;
