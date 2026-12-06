import { Headphones, Phone } from "lucide-react";
import Button from "@/shared/Button";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const ConsultationSection = () => {
  return (
    <section className="py-20">
      <div className="container-x">
        <div className="grid items-center overflow-hidden rounded-2xl bg-soft md:grid-cols-2">
          <ImagePlaceholder icon={Headphones} tone={1} className="h-72 md:h-full md:min-h-72" />
          <div className="relative p-8 md:p-12">
            <span className="text-xs font-semibold uppercase text-primary">Let&apos;s Consultation</span>
            <h2 className="mb-6 mt-2 text-3xl font-bold text-navy">Let&apos;s Talk About Business Solutions With Us</h2>
            <Button href="/contact">Contact Us</Button>
            <Phone size={90} className="absolute bottom-4 right-6 text-primary/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationSection;
