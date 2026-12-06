"use client";

import { useState } from "react";
import { User } from "lucide-react";
import Button from "@/shared/Button";
import ImagePlaceholder from "@/shared/ImagePlaceholder";

const tabs = [
  { name: "Award Winning", title: "An Award-Winning Company.", text: "Monotonectally evolve extensible applications and go forward systems. Synergistically extend client-based manufactured." },
  { name: "Technology Index", title: "A Trusted Technology Partner.", text: "Quickly pursue next-generation technology and cross-media growth strategies for every kind of business." },
];

const AboutTabs = () => {
  const [active, setActive] = useState(0);

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-xl">
      <div className="grid grid-cols-2 text-center text-xs font-semibold uppercase">
        {tabs.map((tab, i) => (
          <button
            key={tab.name}
            onClick={() => setActive(i)}
            className={`py-3 transition-colors ${active === i ? "bg-primary text-white" : "bg-navy text-white/80"}`}
          >
            {tab.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-4 p-5 sm:flex-row">
        <ImagePlaceholder icon={User} tone={1} className="h-28 w-full shrink-0 rounded-md sm:w-28" />
        <div>
          <h4 className="mb-1 text-lg font-bold text-navy">{tabs[active].title}</h4>
          <p className="mb-3 text-sm">{tabs[active].text}</p>
          <Button href="/about" className="!px-4 !py-2 text-xs">About More</Button>
        </div>
      </div>
    </div>
  );
};

export default AboutTabs;
