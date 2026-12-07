import {
  Code, PenTool, Megaphone, TrendingUp, Cloud, ShieldCheck, Headphones, Search,
  Award, Users, Briefcase, Smile, FileText, Lightbulb, Rocket, Target, Cpu, Layers, Globe, Orbit, Puzzle,
} from "lucide-react";

const serviceIcons = [Code, PenTool, Megaphone, TrendingUp, Cloud, ShieldCheck, Headphones, Search];

const projectMeta = [
  { icon: Search, tone: 0 },
  { icon: Headphones, tone: 1 },
  { icon: Code, tone: 2 },
  { icon: PenTool, tone: 3 },
  { icon: Cloud, tone: 4 },
  { icon: Megaphone, tone: 5 },
];

const counterIcons = [Briefcase, Smile, Users, Award];

const stepIcons = [FileText, Lightbulb, Target, Rocket];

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

export const brands = [
  { name: "GOTECH", icon: Cpu },
  { name: "TechCube", icon: Layers },
  { name: "DIGITECH", icon: Globe },
  { name: "TECHLIFE", icon: Orbit },
  { name: "SUNTECH", icon: Puzzle },
];

export const skillValues = [90, 80, 85];

export const buildSiteData = (t) => ({
  services: t.services.items.map((title, i) => ({
    title,
    text: t.services.itemText,
    icon: serviceIcons[i],
  })),
  projects: t.projects.items.map((title, i) => ({ title, ...projectMeta[i] })),
  counters: t.counters.map((item, i) => ({ ...item, icon: counterIcons[i] })),
  steps: t.process.steps.map((title, i) => ({ title, icon: stepIcons[i] })),
  brands,
  team: t.team.members.map((member, i) => ({ ...member, tone: i })),
  testimonials: t.testimonials.items,
  blogs: t.blog.items.map((item, i) => ({ ...item, ...blogMeta[i] })),
  faqs: t.faq.items,
  plans: t.pricing.plans.map((plan, i) => ({ ...plan, ...planMeta[i] })),
  products: t.shop.products.map((name, i) => ({ name, ...productMeta[i] })),
  contactInfo: t.contactInfo,
});
