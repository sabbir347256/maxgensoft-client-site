"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { useLanguage } from "@/context/LanguageContext";
import { menu } from "@/data/menu";

const MobileItem = ({ item, onClose }) => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  if (!item.children) {
    return (
      <Link
        href={item.href}
        onClick={onClose}
        className="block border-b border-slate-100 py-3 font-semibold uppercase text-navy hover:text-primary"
      >
        {t.menu[item.key]}
      </Link>
    );
  }

  return (
    <div className="border-b border-slate-100">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-3 font-semibold uppercase text-navy hover:text-primary"
      >
        {t.menu[item.key]}
        <ChevronDown size={18} className={`transition-transform duration-500 ${open ? "rotate-180" : ""}`} />
      </button>

      <div className={`grid transition-all duration-500 ease-in-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden pl-4">
          {item.children.map((child) => (
            <MobileItem key={child.key} item={child} onClose={onClose} />
          ))}
        </div>
      </div>
    </div>
  );
};

const MobileMenu = ({ open, onClose }) => {
  const { t } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className={`fixed inset-0 z-50 lg:hidden ${open ? "visible" : "invisible delay-700"}`}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy/60 transition-opacity duration-700 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        className={`absolute right-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-white p-6 shadow-2xl transition-transform duration-700 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <Logo />
          <button onClick={onClose} aria-label={t.common.closeMenu} className="grid h-9 w-9 place-items-center rounded-full bg-soft text-navy hover:bg-primary hover:text-white">
            <X size={18} />
          </button>
        </div>

        <nav>
          {menu.map((item) => (
            <MobileItem key={item.key} item={item} onClose={onClose} />
          ))}
        </nav>
      </aside>
    </div>
  );
};

export default MobileMenu;
