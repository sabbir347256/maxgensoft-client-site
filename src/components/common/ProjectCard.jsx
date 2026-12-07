"use client";

import Link from "next/link";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";

const ProjectCard = ({ project }) => {
  const { t } = useLanguage();

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-lg">
      <ImagePlaceholder icon={project.icon} tone={project.tone} className="h-56" />
      <div className="p-5">
        <h3 className="mb-2 text-lg font-bold text-navy">
          <Link href="/project-details" className="hover:text-primary">{project.title}</Link>
        </h3>
        <p className="text-sm leading-relaxed">{t.projects.text}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
