"use client";

import PageBanner from "@/shared/PageBanner";
import TeamSection from "@/components/home/TeamSection";
import { useLanguage } from "@/context/LanguageContext";

const TeamMain = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* <PageBanner title={t.menu.team} /> */}
      <TeamSection limit={6} />
    </>
  );
};

export default TeamMain;
