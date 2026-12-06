import { Search, User, Calendar, Tag, Globe } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const info = [
  { icon: User, label: "Client", value: "Rimaru Ltd" },
  { icon: Tag, label: "Category", value: "SEO Optimization" },
  { icon: Calendar, label: "Date", value: "13 Feb, 2025" },
  { icon: Globe, label: "Website", value: "www.maxgensoft.com" },
];

const ProjectDetailsMain = () => {
  return (
    <>
      <PageBanner title="Project Details" />
      <section className="py-20">
        <div className="container-x">
          <ImagePlaceholder icon={Search} tone={0} className="mb-10 h-96 rounded-xl" />
          <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-navy">SEO Optimization</h2>
              <p className="mb-4 leading-relaxed">
                Distinctively enable premium expertise for multifunctional action items. Energistically benchmark worldwide
                communities and deliver measurable growth for your business.
              </p>
              <p className="leading-relaxed">
                Our team researched the market, improved page speed, rebuilt the content structure and increased organic
                traffic within three months.
              </p>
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
