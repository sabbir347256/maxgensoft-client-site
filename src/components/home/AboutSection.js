import { Play, Users } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import AboutTabs from "./AboutTabs";

const AboutSection = () => {
  return (
    <section className="py-20">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="relative mx-auto w-full max-w-lg">
          <ImagePlaceholder icon={Users} tone={0} className="h-96 rounded-[45%_55%_50%_50%/55%_45%_55%_45%]" />
          <button aria-label="Play video" className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-primary shadow-xl">
            <Play size={24} fill="currentColor" />
          </button>
        </div>
        <div>
          <SectionTitle center={false} tag="About Traxa IT Solutions" title="We Are Increasing Business Success With" highlight="Technology" />
          <p className="-mt-6 mb-6 leading-relaxed">
            Synergistically incentivize effective imperatives through fully researched intellectual capital.
            Appropriately fashion client-based.
          </p>
          <AboutTabs />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
