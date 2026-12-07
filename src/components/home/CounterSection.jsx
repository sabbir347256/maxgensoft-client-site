"use client";

import { useLanguage } from "@/context/LanguageContext";

const CounterSection = () => {
  const { data } = useLanguage();
  const { counters } = data;

  return (
    <section className="bg-primary py-12">
      <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {counters.map(({ number, label, icon: Icon }) => (
          <div key={label} className="flex items-center justify-center gap-4 text-white">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-primary">
              <Icon size={30} />
            </span>
            <div>
              <p className="text-3xl font-bold">{number}</p>
              <p className="text-sm">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CounterSection;
