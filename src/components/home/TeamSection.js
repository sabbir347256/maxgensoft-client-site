import SectionTitle from "@/shared/SectionTitle";
import TeamCard from "@/components/common/TeamCard";
import { team } from "@/data/siteData";

const TeamSection = ({ limit = 3 }) => {
  return (
    <section className="py-20">
      <div className="container-x">
        <SectionTitle tag="Great Team" title="See Our Skilled Expert" highlight="Team" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {team.slice(0, limit).map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
