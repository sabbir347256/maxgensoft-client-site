import { Quote, Star, User } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import { testimonials } from "@/data/siteData";

const TestimonialSection = () => {
  return (
    <section className="bg-navy py-20">
      <div className="container-x">
        <SectionTitle light tag="Customer Feedback" title="What Happy Clients Says" highlight="About Us?" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-xl bg-white p-6 shadow-xl">
              <div className="mb-4 flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-white">
                  <User size={26} />
                </span>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
              </div>
              <Quote size={22} className="mb-2 text-primary" />
              <p className="mb-5 text-sm leading-relaxed">
                Objectively visualize error-free technology for B2B alignment. Monotonectally harness an expanded array of models via effective collaboration.
              </p>
              <h4 className="font-bold text-navy">{t.name}</h4>
              <p className="text-xs">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
