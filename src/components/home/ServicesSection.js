import SectionTitle from "@/shared/SectionTitle";
import Button from "@/shared/Button";
import ServiceCard from "@/components/common/ServiceCard";
import { services } from "@/data/siteData";

const ServicesSection = () => {
  return (
    <section className="py-10">
      <div className="container-x">
        <div className="rounded-2xl bg-navy px-6 pb-36 pt-12 md:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionTitle center={false} light tag="Latest Project" title="We Provide Exclusive Service For" highlight="Your Business" />
            <div className="mb-12">
              <Button href="/services">View All Services</Button>
            </div>
          </div>
        </div>
        <div className="relative -mt-28 grid gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {services.slice(0, 4).map((s) => (
            <ServiceCard key={s.title} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
