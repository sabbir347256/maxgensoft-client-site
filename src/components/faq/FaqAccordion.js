"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FaqAccordion = ({ items }) => {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="overflow-hidden rounded-lg bg-white shadow">
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold ${isOpen ? "bg-primary text-white" : "text-navy"}`}
            >
              {item.q}
              {isOpen ? <Minus size={18} /> : <Plus size={18} />}
            </button>
            <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="px-5 py-4 text-sm leading-relaxed">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FaqAccordion;
