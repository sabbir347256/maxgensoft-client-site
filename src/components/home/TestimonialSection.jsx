"use client";

import { Quote, Star, User } from "lucide-react";
import SectionTitle from "@/shared/SectionTitle";
import { useLanguage } from "@/context/LanguageContext";

const TestimonialSection = () => {
  const { t, data } = useLanguage();
  const { testimonials } = data;
  const ts = t.testimonials;

  return (
    <section className="bg-navy py-20">
      <div className="container-x">
        <SectionTitle light tag={ts.tag} title={ts.title} highlight={ts.highlight} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-xl bg-white p-6 shadow-xl">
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
              <p className="mb-5 text-sm leading-relaxed">{ts.text}</p>
              <h4 className="font-bold text-navy">{item.name}</h4>
              <p className="text-xs">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
