"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import ProjectCard from "@/components/common/ProjectCard";
import { useLanguage } from "@/context/LanguageContext";

const ProjectsSection = ({ limit = 3 }) => {
  const { t, data } = useLanguage();
  const { projects } = data;
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = Math.min(limit, projects.length);
  const canSlide = projects.length > visibleCount;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % projects.length);
  };

  const displayedProjects = Array.from({ length: visibleCount }, (_, idx) => {
    return projects[(startIndex + idx) % projects.length];
  });

  return (
    <section className="relative bg-[#F5F7FA] py-20 lg:py-24">
      <div className="container-x relative">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 select-none text-5xl font-extrabold uppercase tracking-wider text-[#684DF4]/[0.06] sm:text-6xl md:text-7xl"
          >
            PROJECTS
          </span>

          <SectionTitle
            tag={t.projects.tag}
            title={t.projects.title}
            highlight={t.projects.highlight}
          />
        </div>

        <div className="relative">
          {canSlide && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous projects"
              className="absolute -left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#684DF4] text-white shadow-lg shadow-[#684DF4]/35 transition-all duration-300 hover:scale-110 hover:bg-[#563ad8] lg:-left-14"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {displayedProjects.map((p, idx) => (
              <ProjectCard
                key={`${p.title}-${startIndex}-${idx}`}
                project={p}
              />
            ))}
          </div>

          {canSlide && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next projects"
              className="absolute -right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#684DF4] text-white shadow-lg shadow-[#684DF4]/35 transition-all duration-300 hover:scale-110 hover:bg-[#563ad8] lg:-right-14"
            >
              <ChevronRight size={20} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
