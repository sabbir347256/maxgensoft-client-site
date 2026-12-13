"use client";

import { useLanguage } from "@/context/LanguageContext";

const LanguageToggle = () => {
  const { lang, setLang, t } = useLanguage();
  const isBn = lang === "bn";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isBn}
      aria-label={t.common.language}
      onClick={() => setLang(isBn ? "en" : "bn")}
      className="relative grid h-10 w-[72px] shrink-0 grid-cols-2 items-center rounded-full bg-white p-1 text-xs font-bold shadow-sm ring-1 ring-primary/20 sm:w-[84px]"
    >
      <span
        className={`absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-primary shadow transition-transform duration-300 ease-in-out ${
          isBn ? "translate-x-full" : "translate-x-0"
        }`}
      />
      <span
        className={`relative z-10 text-center transition-colors duration-300 ${
          isBn ? "text-navy" : "text-white"
        }`}
      >
        ENG
      </span>
      <span
        className={`relative z-10 text-center transition-colors duration-300 ${
          isBn ? "text-white" : "text-navy"
        }`}
      >
        বাংলা
      </span>
    </button>
  );
};

export default LanguageToggle;
