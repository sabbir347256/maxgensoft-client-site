import { Play, Monitor, Code, TrendingUp, ShieldCheck, Cloud } from "lucide-react";
import Button from "@/shared/Button";

const floaters = [
  { icon: Code, label: "Development", pos: "left-0 top-6", delay: "0s" },
  { icon: TrendingUp, label: "Growth", pos: "right-0 top-16", delay: "1s" },
  { icon: ShieldCheck, label: "Security", pos: "left-4 bottom-10", delay: "2s" },
  { icon: Cloud, label: "Cloud", pos: "right-2 bottom-4", delay: "3s" },
];

const HeroSection = () => {
  return (
    <section className="overflow-hidden bg-soft py-16 lg:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-4 inline-block rounded-full bg-white px-4 py-1 text-xs font-semibold uppercase text-primary">
            Best Marketing Service
          </span>
          <h1 className="text-4xl font-bold leading-tight text-navy md:text-6xl">
            Make The Easiest Solution For You
          </h1>
          <p className="mt-5 max-w-md leading-relaxed">
            Energistically harness ubiquitous imperatives without state of the art collaboration and idea-sharing.
            Monotonectally parallel task cross-unit client.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button href="/about">About Us</Button>
            <button className="flex items-center gap-3 text-left">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white">
                <Play size={18} fill="currentColor" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-navy">Watch Our Story</span>
                <span className="block text-xs">Subscribe Now</span>
              </span>
            </button>
          </div>
        </div>

        {/* Hero graphic */}
        <div className="relative mx-auto h-[380px] w-full max-w-[480px]">
          <div className="absolute inset-6 rounded-[40%_60%_55%_45%/50%_40%_60%_50%] bg-gradient-to-br from-primary to-fuchsia-500" />
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid h-40 w-40 place-items-center rounded-3xl bg-white shadow-2xl">
              <Monitor size={80} className="text-primary" />
            </div>
          </div>
          {floaters.map(({ icon: Icon, label, pos, delay }) => (
            <div
              key={label}
              style={{ animationDelay: delay }}
              className={`float-slow absolute ${pos} flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-xl`}
            >
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-soft text-primary">
                <Icon size={18} />
              </span>
              <span className="text-sm font-semibold text-navy">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
