"use client";

import { Image as ImageIcon, Plus } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { useLanguage } from "@/context/LanguageContext";

const GalleryMain = () => {
  const { t } = useLanguage();

  return (
    <>
      <PageBanner title={t.menu.gallery} />
      <section className="py-20">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl">
              <ImagePlaceholder icon={ImageIcon} tone={i} className="h-64" />
              <div className="absolute inset-0 grid place-items-center bg-navy/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-white"><Plus size={22} /></span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default GalleryMain;
