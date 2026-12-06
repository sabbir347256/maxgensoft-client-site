import PageBanner from "@/shared/PageBanner";
import TeamSection from "@/components/home/TeamSection";

const TeamMain = () => {
  return (
    <>
      <PageBanner title="Team" />
      <TeamSection limit={6} />
    </>
  );
};

export default TeamMain;
