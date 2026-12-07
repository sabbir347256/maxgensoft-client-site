"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "@/data/translations/en";
import bn from "@/data/translations/bn";
import { buildSiteData } from "@/data/siteData";

const dictionaries = { en, bn };
const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "bn") setLang("bn");
    } catch {
      setLang("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = dictionaries[lang];
  const data = useMemo(() => buildSiteData(t), [t]);

  const changeLang = (value) => {
    setLang(value);
    try {
      localStorage.setItem("lang", value);
    } catch {
      return;
    }
  };

  const num = (value) =>
    lang === "bn" ? String(value).replace(/\d/g, (d) => bnDigits[d]) : String(value);

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t, num, data }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
