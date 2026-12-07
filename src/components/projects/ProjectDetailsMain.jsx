"use client";

import { Search, User, Calendar, Tag, Globe } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";

const ProjectDetailsMain = () => {
  const { t, data } = useLanguage();
  const d = t.projectDetails;
  const title = data.projects[0].title;

  const info = [
    { icon: User, label: d.client, value: d.clientValue },
    { icon: Tag, label: d.category, value: title },
    { icon: Calendar, label: d.date, value: d.dateValue },
    { icon: Globe, label: d.website, value: d.websiteValue },
  ];

  return (
    <>
      <PageBanner title={t.menu.projectDetails} />
      <section className="py-20">
        <div className="container-x">
          <ImagePlaceholder icon={Search} tone={0} className="mb-10 h-96 rounded-xl" />
          <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-navy">{title}</h2>
              <p className="mb-4 leading-relaxed">{d.p1}</p>
              <p className="leading-relaxed">{d.p2}</p>
            </div>
            <ul className="space-y-4 rounded-xl bg-soft p-6">
              {info.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-white"><Icon size={18} /></span>
                  <div>
                    <p className="text-xs">{label}</p>
                    <p className="font-semibold text-navy">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetailsMain;
