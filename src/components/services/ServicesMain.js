import PageBanner from "@/shared/PageBanner";
import SectionTitle from "@/shared/SectionTitle";
import ServiceCard from "@/components/common/ServiceCard";
import ProcessSection from "@/components/home/ProcessSection";
import ConsultationSection from "@/components/home/ConsultationSection";
import { services } from "@/data/siteData";

const ServicesMain = () => {
  return (
    <>
      <PageBanner title="Services" />
      <section className="py-20">
        <div className="container-x">
          <SectionTitle tag="Our Services" title="We Provide Exclusive Service For" highlight="Your Business" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <ServiceCard key={s.title} service={s} />
            ))}
          </div>
        </div>
      </section>
      <ProcessSection />
      <ConsultationSection />
    </>
  );
};

export default ServicesMain;
