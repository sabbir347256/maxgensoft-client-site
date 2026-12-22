"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "@/data/translations/en";
import bn from "@/data/translations/bn";
import { buildSiteData } from "@/data/siteData";
import { useSiteData } from "@/lib/hooks/useSiteData";

const dictionaries = { en, bn };
const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

const LanguageContext = createContext(null);

// Helper to map API data to the format expected by buildSiteData
function mapApiDataToSiteData(apiData, t) {
  const serviceIconsMap = {
    code: "Code",
    palette: "PenTool",
    megaphone: "Megaphone",
    chart: "TrendingUp",
    cloud: "Cloud",
    briefcase: "Briefcase",
    shield: "ShieldCheck",
  };

  const projectMeta = [
    { icon: "Search", tone: 0 },
    { icon: "Headphones", tone: 1 },
    { icon: "Code", tone: 2 },
    { icon: "PenTool", tone: 3 },
    { icon: "Cloud", tone: 4 },
    { icon: "Megaphone", tone: 5 },
  ];

  const counterIcons = ["Briefcase", "Smile", "Users", "Award"];
  const stepIcons = ["FileText", "Lightbulb", "Target", "Rocket"];

  const blogMeta = [
    { tone: 0, comments: 5 },
    { tone: 1, comments: 3 },
    { tone: 2, comments: 2 },
    { tone: 3, comments: 8 },
    { tone: 4, comments: 4 },
    { tone: 5, comments: 6 },
  ];

  const planMeta = [
    { price: 29, popular: false },
    { price: 59, popular: true },
    { price: 99, popular: false },
  ];

  const productMeta = [
    { price: 79, tone: 0 },
    { price: 129, tone: 1 },
    { price: 99, tone: 2 },
    { price: 49, tone: 3 },
    { price: 39, tone: 4 },
    { price: 69, tone: 5 },
    { price: 109, tone: 0 },
    { price: 35, tone: 1 },
  ];

  const brands = [
    { name: "GOTECH", icon: "Cpu" },
    { name: "TechCube", icon: "Layers" },
    { name: "DIGITECH", icon: "Globe" },
    { name: "TECHLIFE", icon: "Orbit" },
    { name: "SUNTECH", icon: "Puzzle" },
  ];

  const skillValues = [90, 80, 85];

  return {
    services: apiData.services?.map((item, i) => ({
      title: item.title,
      text: t.services.itemText,
      icon: serviceIconsMap[item.icon] || "Code",
      image: item.image,
      description: item.description,
      details: item.details,
    })) || [],
    projects: apiData.projects?.map((item, i) => ({
      title: item.title,
      icon: projectMeta[i]?.icon || "Search",
      tone: projectMeta[i]?.tone || 0,
      image: item.image,
      description: item.description,
      client: item.client,
      category: item.category,
      date: item.date,
      website: item.website,
    })) || [],
    counters: apiData.counters?.map((item, i) => ({
      number: item.number,
      label: item.label,
      icon: counterIcons[i] || "Briefcase",
    })) || [],
    steps: apiData.process?.map((item, i) => ({
      title: item.title,
      icon: stepIcons[i] || "FileText",
    })) || [],
    brands,
    team: apiData.team?.map((member, i) => ({
      name: member.name,
      role: member.role,
      image: member.image,
      bio: member.bio,
      skills: member.skills,
      socialLinks: member.socialLinks,
      tone: i,
    })) || [],
    testimonials: apiData.testimonials?.map((item) => ({
      name: item.name,
      role: item.role,
      company: item.company,
      image: item.image,
      content: item.content,
      rating: item.rating,
    })) || [],
    blogs: apiData.blogs?.map((item, i) => ({
      title: item.title,
      excerpt: item.excerpt,
      content: item.content,
      image: item.image,
      category: item.category,
      author: item.author,
      date: item.date,
      comments: blogMeta[i]?.comments || 0,
    })) || [],
    faqs: apiData.faqs?.map((item) => ({
      q: item.question,
      a: item.answer,
    })) || [],
    plans: apiData.pricing?.map((plan, i) => ({
      name: plan.name,
      price: plan.price,
      popular: plan.popular,
      features: plan.features,
      ...planMeta[i],
    })) || [],
    products: apiData.products?.map((item, i) => ({
      name: item.name,
      price: item.price,
      image: item.image,
      description: item.description,
      category: item.category,
      ...productMeta[i],
    })) || [],
    contactInfo: apiData.contactInfo || t.contactInfo,
    about: apiData.about ? {
      ghost: apiData.about.ghost,
      eyebrow: apiData.about.eyebrow,
      title: apiData.about.title,
      highlight: apiData.about.highlight,
      text: apiData.about.text,
      tabs: apiData.about.tabs,
      aboutTabs: apiData.about.aboutTabs,
    } : null,
    hero: apiData.hero ? {
      tag: apiData.hero.tag,
      title: apiData.hero.title,
      text: apiData.hero.text,
      aboutBtn: apiData.hero.aboutBtn,
      watch: apiData.hero.watch,
      subscribe: apiData.hero.subscribe,
      alt: apiData.hero.alt,
    } : null,
    serviceDetails: apiData.serviceDetails ? {
      all: apiData.serviceDetails.all,
      helpTitle: apiData.serviceDetails.helpTitle,
      button: apiData.serviceDetails.button,
      p1: apiData.serviceDetails.p1,
      p2: apiData.serviceDetails.p2,
      points: apiData.serviceDetails.points,
    } : null,
    consultation: apiData.consultation ? {
      tag: apiData.consultation.tag,
      title: apiData.consultation.title,
      button: apiData.consultation.button,
    } : null,
    whyChoose: apiData.whyChoose ? {
      tag: apiData.whyChoose.tag,
      title: apiData.whyChoose.title,
      highlight: apiData.whyChoose.highlight,
      text: apiData.whyChoose.text,
      circles: apiData.whyChoose.circles,
      button: apiData.whyChoose.button,
      clientsNumber: apiData.whyChoose.clientsNumber,
      clients: apiData.whyChoose.clients,
    } : null,
    footer: apiData.footer ? {
      newsTitle: apiData.footer.newsTitle,
      newsText: apiData.footer.newsText,
      aboutHeading: apiData.footer.aboutHeading,
      aboutText: apiData.footer.aboutText,
      quickLinks: apiData.footer.quickLinks,
      itServices: apiData.footer.itServices,
      itItems: apiData.footer.itItems,
      recentPosts: apiData.footer.recentPosts,
      copyright: apiData.footer.copyright,
    } : null,
  };
}

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState("en");
  const { data: apiData, isLoading, error } = useSiteData();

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

  // Build data from API or fallback to static translations
  const data = useMemo(() => {
    if (apiData && !isLoading) {
      return mapApiDataToSiteData(apiData, t);
    }
    // Fallback to static data from translations
    return buildSiteData(t);
  }, [t, apiData, isLoading]);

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
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t, num, data, isLoading, error }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);