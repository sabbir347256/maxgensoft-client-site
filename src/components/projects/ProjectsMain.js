import PageBanner from "@/shared/PageBanner";
import ProjectsSection from "@/components/home/ProjectsSection";

const ProjectsMain = () => {
  return (
    <>
      <PageBanner title="Projects" />
      <ProjectsSection limit={6} />
    </>
  );
};

export default ProjectsMain;
