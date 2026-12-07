"use client";

import SectionTitle from "@/shared/SectionTitle";
import ProjectCard from "@/components/common/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";

const ProjectsSection = ({ limit = 3 }) => {
  const { t, data } = useLanguage();
  const { projects } = data;

  return (
    <section className="py-20">
      <div className="container-x">
        <SectionTitle tag={t.projects.tag} title={t.projects.title} highlight={t.projects.highlight} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, limit).map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
