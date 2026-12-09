"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";

const defaultImages = [
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
];

const ProjectCard = ({ project, index = 0 }) => {
  const { t } = useLanguage();
  const cardImage =
    project.image || defaultImages[index % defaultImages.length];

  return (
    <div className="group overflow-hidden rounded-xl bg-white shadow-[0_12px_35px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(104,77,244,0.14)]">
      <div className="relative h-60 w-full overflow-hidden">
        <ImagePlaceholder
          icon={project.icon}
          tone={project.tone}
          image={cardImage}
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-110"
        />

        <div className="pointer-events-none absolute inset-0 bg-[#070B1E]/0 transition-all duration-500 ease-out group-hover:bg-[#070B1E]/60" />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 ease-out group-hover:opacity-100">
          <Link
            href="/project-details"
            aria-label={project.title}
            className="pointer-events-auto flex h-16 w-16 scale-75 items-center justify-center rounded-full bg-[#684DF4]/35 p-2 text-white backdrop-blur-[2px] transition-all duration-500 ease-out group-hover:scale-100"
          >
            <span className="flex h-full w-full items-center justify-center rounded-full bg-[#684DF4] shadow-lg shadow-[#684DF4]/50 transition-transform duration-300 hover:scale-105">
              <Plus size={24} strokeWidth={2.4} />
            </span>
          </Link>
        </div>
      </div>

      <div className="p-6 text-left">
        <h3 className="mb-2.5 text-lg font-bold text-[#0F172A] transition-colors duration-300 group-hover:text-[#684DF4]">
          <Link href="/project-details">{project.title}</Link>
        </h3>
        <p className="text-sm leading-relaxed text-slate-500">
          {project.description || t.projects.text}
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
