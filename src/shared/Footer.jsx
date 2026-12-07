"use client";

import Link from "next/link";
import { ChevronRight, Share2, Globe, AtSign, Link2 } from "lucide-react";
import Logo from "./Logo";
import ImagePlaceholder from "./ImagePlaceholder";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { useLanguage } from "@/context/LanguageContext";

const quickLinks = [
  { key: "about", href: "/about" },
  { key: "team", href: "/team" },
  { key: "faq", href: "/faq" },
  { key: "projects", href: "/projects" },
  { key: "contact", href: "/contact" },
];

const heading = "mb-6 text-lg font-bold uppercase text-white";

const Footer = () => {
  const { t, data } = useLanguage();
  const { blogs } = data;

  return (
    <footer className="bg-navy text-slate-300">
      <div className="container-x flex flex-col items-center justify-between gap-6 border-b border-white/10 py-10 md:flex-row">
        <Logo light />
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white">{t.footer.newsTitle}</h3>
          <p className="text-sm">{t.footer.newsText}</p>
        </div>
        <NewsletterForm />
      </div>

      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className={heading}>{t.footer.aboutHeading}</h4>
          <p className="mb-5 text-sm leading-relaxed">{t.footer.aboutText}</p>
          <div className="flex gap-3">
            {[Share2, Globe, AtSign, Link2].map((Icon, i) => (
              <a key={i} href="#" aria-label="social link" className="grid h-9 w-9 place-items-center rounded-full border border-white/20 hover:border-primary hover:bg-primary">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className={heading}>{t.footer.quickLinks}</h4>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.key}>
                <Link href={l.href} className="flex items-center gap-2 hover:text-accent">
                  <ChevronRight size={14} />
                  {t.menu[l.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={heading}>{t.footer.itServices}</h4>
          <ul className="space-y-3 text-sm">
            {t.footer.itItems.map((s) => (
              <li key={s}>
                <Link href="/service-details" className="flex items-center gap-2 hover:text-accent">
                  <ChevronRight size={14} />
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={heading}>{t.footer.recentPosts}</h4>
          <ul className="space-y-4">
            {blogs.slice(0, 2).map((b) => (
              <li key={b.title} className="flex gap-3">
                <ImagePlaceholder tone={b.tone} className="h-16 w-16 shrink-0 rounded-md" />
                <div>
                  <Link href="/blog-details" className="text-sm font-semibold text-white hover:text-accent">
                    {b.title}
                  </Link>
                  <p className="mt-1 text-xs">{b.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm">
        {t.footer.copyright}
      </div>
    </footer>
  );
};

export default Footer;
