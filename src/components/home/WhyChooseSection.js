import { Users } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import Button from "@/shared/Button";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import ProgressCircle from "@/components/common/ProgressCircle";

const WhyChooseSection = () => {
  return (
    <section className="py-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionTitle center={false} tag="Why Choose Us" title="More Than 24+ Years Experience We Provide" highlight="IT Services" />
          <p className="-mt-6 mb-8 leading-relaxed">
            Collaboratively evisculate user friendly supply chains and cost effective imperatives.
            Authoritatively fabricate competitive resource and holistic.
          </p>
          <div className="mb-8 grid gap-6 sm:grid-cols-2">
            <ProgressCircle value={90} label="Business Grow" text="Efficiently transition top-line ideas." />
            <ProgressCircle value={95} label="Quality Products" text="Efficiently transition top-line ideas." />
          </div>
          <Button href="/about">Learn More</Button>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <ImagePlaceholder icon={Users} tone={2} className="h-96 rounded-[50%_50%_45%_55%/45%_55%_45%_55%]" />
          <div className="float-slow absolute -top-2 right-4 rounded-full bg-primary px-6 py-4 text-center text-white shadow-xl">
            <p className="text-2xl font-bold">10k+</p>
            <p className="text-xs">Active Clients</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
