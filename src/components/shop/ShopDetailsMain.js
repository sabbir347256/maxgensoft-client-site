import { Star, Monitor } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import QuantityBox from "./QuantityBox";

const ShopDetailsMain = () => {
  return (
    <>
      <PageBanner title="Shop Details" />
      <section className="py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <ImagePlaceholder icon={Monitor} tone={1} className="h-96 rounded-xl" />
          <div>
            <div className="mb-2 flex gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <h2 className="mb-2 text-3xl font-bold text-navy">Smart Watch</h2>
            <p className="mb-4 text-2xl font-bold text-primary">$129.00</p>
            <p className="mb-6 leading-relaxed">
              Authoritatively fabricate competitive resources and holistic solutions. Compellingly build high-quality
              technology for everyday use.
            </p>
            <QuantityBox />
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopDetailsMain;
