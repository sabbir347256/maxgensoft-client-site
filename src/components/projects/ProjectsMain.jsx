"use client";

import PageBanner from "@/shared/PageBanner";
import ProjectsSection from "@/components/home/ProjectsSection";
import { useLanguage } from "@/context/LanguageContext";

const ProjectsMain = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner title={t.menu.projects} />
      <ProjectsSection limit={6} />
    </>
  );
};

export default ProjectsMain;
