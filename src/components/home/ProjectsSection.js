import SectionTitle from "@/shared/SectionTitle";
import ProjectCard from "@/components/common/ProjectCard";
import { projects } from "@/data/siteData";

const ProjectsSection = ({ limit = 3 }) => {
  return (
    <section className="py-20">
      <div className="container-x">
        <SectionTitle tag="Projects" title="Our Recent Latest" highlight="Projects" />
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
