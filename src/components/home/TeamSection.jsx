"use client";

import SectionTitle from "@/shared/SectionTitle";
import TeamCard from "@/components/common/TeamCard";
import { useLanguage } from "@/context/LanguageContext";

const TeamSection = ({ limit = 3 }) => {
  const { t, data } = useLanguage();
  const { team } = data;

  return (
    <section className="py-20">
      <div className="container-x">
        <SectionTitle tag={t.team.tag} title={t.team.title} highlight={t.team.highlight} />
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
