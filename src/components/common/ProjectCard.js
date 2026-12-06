import Link from "next/link";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const ProjectCard = ({ project }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-lg">
      <ImagePlaceholder icon={project.icon} tone={project.tone} className="h-56" />
      <div className="p-5">
        <h3 className="mb-2 text-lg font-bold text-navy">
          <Link href="/project-details" className="hover:text-primary">{project.title}</Link>
        </h3>
        <p className="text-sm leading-relaxed">
          Distinctively enable premium expertise for multifunctional action items. Energistically benchmark worldwide communities.
        </p>
      </div>
    </div>
  );
};

export default ProjectCard;
