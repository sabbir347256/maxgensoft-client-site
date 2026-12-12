"use client";

import { MapPin, Phone, Mail, Share2, Globe, AtSign, Link2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const Topbar = () => {
  const { t, data } = useLanguage();
  const { contactInfo } = data;

  return (
    <div className="hidden bg-[#684DF4] text-white lg:block py-3 text-[15px]">
      <div className="container-x flex items-center justify-between py-2.5">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2"><MapPin size={14} />{contactInfo.address}</span>
          <span className="flex items-center gap-2"><Phone size={14} />{contactInfo.phone}</span>
          <span className="flex items-center gap-2"><Mail size={14} />{contactInfo.email}</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{t.topbar.follow}</span>
          {[Share2, Globe, AtSign, Link2].map((Icon, i) => (
            <a key={i} href="#" aria-label="social link" className="hover:text-navy">
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Topbar;
