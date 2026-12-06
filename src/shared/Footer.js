import Link from "next/link";
import { ChevronRight, Share2, Globe, AtSign, Link2 } from "lucide-react";
import Logo from "./Logo";
import ImagePlaceholder from "./ImagePlaceholder";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { blogs } from "@/data/siteData";

const quickLinks = [
  { title: "About Us", href: "/about" },
  { title: "Team", href: "/team" },
  { title: "Faq", href: "/faq" },
  { title: "Projects", href: "/projects" },
  { title: "Contact Us", href: "/contact" },
];

const itServices = [
  "Web Development",
  "Business Management",
  "Product Management",
  "UI/UX Design",
  "Cloud Services",
];

const heading = "mb-6 text-lg font-bold uppercase text-white";

const Footer = () => {
  return (
    <footer className="bg-navy text-slate-300">
      {/* Newsletter */}
      <div className="container-x flex flex-col items-center justify-between gap-6 border-b border-white/10 py-10 md:flex-row">
        <Logo light />
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white">News Subscription</h3>
          <p className="text-sm">Get Latest Deals from Maker&apos;s Inbox &amp; Subscribe Now</p>
        </div>
        <NewsletterForm />
      </div>

      {/* Columns */}
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h4 className={heading}>About Company</h4>
          <p className="mb-5 text-sm leading-relaxed">
            Professionally re-engineer transparent ROI through low-risk high-yield imperatives. Efficiently
            reinvent cost effective users via team driven.
          </p>
          <div className="flex gap-3">
            {[Share2, Globe, AtSign, Link2].map((Icon, i) => (
              <a key={i} href="#" aria-label="social link" className="grid h-9 w-9 place-items-center rounded-full border border-white/20 hover:border-primary hover:bg-primary">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className={heading}>Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.title}>
                <Link href={l.href} className="flex items-center gap-2 hover:text-accent">
                  <ChevronRight size={14} />
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={heading}>IT Services</h4>
          <ul className="space-y-3 text-sm">
            {itServices.map((s) => (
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
          <h4 className={heading}>Recent Posts</h4>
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
        Copyright © 2025 Themeholy. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
