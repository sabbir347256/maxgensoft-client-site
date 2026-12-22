"use client";

import Button from "@/shared/Button";
import { useLanguage } from "@/context/LanguageContext";

const ServiceCard = ({ service }) => {
  const { t } = useLanguage();
  const Icon = service.icon;

  return (
    <div className="group relative mt-10 flex flex-col items-center rounded-2xl bg-white px-6 pb-8 pt-14 text-center shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(104,77,244,0.15)]">
      <div className="absolute -top-10 flex h-20 w-20 items-center justify-center rounded-full bg-[#684DF4]/20 p-2.5 transition-transform duration-300 group-hover:scale-110">
        <div className="flex h-full w-full items-center justify-center rounded-full bg-[#684DF4] text-white shadow-lg shadow-[#684DF4]/40">
          {Icon && <Icon size={30} />}
        </div>
      </div>

      <h3 className="mb-3 text-xl font-bold text-navy">{service.title}</h3>
      <p className="mb-6 text-sm leading-relaxed text-slate-500">
        {service.text}
      </p>

      <div className="mt-auto">
        <Button
          href="/service-details"
          className="!bg-[#684DF4] !px-5 !py-2.5 text-xs uppercase tracking-wider !text-white hover:!bg-[#563ad8]"
        >
          {t.common.readMore}
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;
