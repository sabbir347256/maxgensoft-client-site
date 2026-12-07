"use client";

import { Star, Monitor } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import QuantityBox from "./QuantityBox";
import { useLanguage } from "@/context/LanguageContext";

const ShopDetailsMain = () => {
  const { t, num, data } = useLanguage();
  const product = data.products[1];

  return (
    <>
      <PageBanner title={t.menu.shopDetails} />
      <section className="py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <ImagePlaceholder icon={Monitor} tone={1} className="h-96 rounded-xl" />
          <div>
            <div className="mb-2 flex gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <h2 className="mb-2 text-3xl font-bold text-navy">{product.name}</h2>
            <p className="mb-4 text-2xl font-bold text-primary">${num(product.price)}.{num("00")}</p>
            <p className="mb-6 leading-relaxed">{t.shop.details}</p>
            <QuantityBox />
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopDetailsMain;
