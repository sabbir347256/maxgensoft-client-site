"use client";

import { User, Phone, Mail } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";
import { skillValues } from "@/data/siteData";

const TeamDetailsMain = () => {
  const { t, num, data } = useLanguage();
  const { team, contactInfo } = data;
  const member = team[0];

  return (
    <>
      <PageBanner title={t.menu.teamDetails} />
      <section className="py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[380px_1fr]">
          <ImagePlaceholder icon={User} tone={0} className="h-[420px] rounded-xl" />
          <div>
            <h2 className="text-3xl font-bold text-navy">{member.name}</h2>
            <p className="mb-4 font-semibold text-primary">{member.role}</p>
            <p className="mb-6 leading-relaxed">{t.teamDetails.bio}</p>
            <ul className="mb-8 space-y-2 text-sm">
              <li className="flex items-center gap-2"><Phone size={16} className="text-primary" />{contactInfo.phone}</li>
              <li className="flex items-center gap-2"><Mail size={16} className="text-primary" />{contactInfo.email}</li>
            </ul>
            <div className="space-y-4">
              {t.teamDetails.skills.map((name, i) => (
                <div key={name}>
                  <div className="mb-1 flex justify-between text-sm font-semibold text-navy">
                    <span>{name}</span><span>{num(skillValues[i])}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-soft">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${skillValues[i]}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TeamDetailsMain;
