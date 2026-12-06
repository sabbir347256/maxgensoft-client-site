import { User, Phone, Mail } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { contactInfo } from "@/data/siteData";

const skills = [
  { name: "Project Management", value: 90 },
  { name: "Web Development", value: 80 },
  { name: "Business Strategy", value: 85 },
];

const TeamDetailsMain = () => {
  return (
    <>
      <PageBanner title="Team Details" />
      <section className="py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[380px_1fr]">
          <ImagePlaceholder icon={User} tone={0} className="h-[420px] rounded-xl" />
          <div>
            <h2 className="text-3xl font-bold text-navy">Henry Joshep</h2>
            <p className="mb-4 font-semibold text-primary">Project Manager</p>
            <p className="mb-6 leading-relaxed">
              Henry leads our delivery team with more than 10 years of experience. He helps clients plan, build and launch
              digital products on time.
            </p>
            <ul className="mb-8 space-y-2 text-sm">
              <li className="flex items-center gap-2"><Phone size={16} className="text-primary" />{contactInfo.phone}</li>
              <li className="flex items-center gap-2"><Mail size={16} className="text-primary" />{contactInfo.email}</li>
            </ul>
            <div className="space-y-4">
              {skills.map((s) => (
                <div key={s.name}>
                  <div className="mb-1 flex justify-between text-sm font-semibold text-navy">
                    <span>{s.name}</span><span>{s.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-soft">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${s.value}%` }} />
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
