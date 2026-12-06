import Link from "next/link";
import { ShoppingCart, Star, Monitor } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import { products } from "@/data/siteData";

const ShopMain = () => {
  return (
    <>
      <PageBanner title="Shop" />
      <section className="py-20">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <div key={p.name} className="overflow-hidden rounded-xl bg-white shadow-lg">
                <ImagePlaceholder icon={Monitor} tone={p.tone} className="h-52" />
                <div className="p-4 text-center">
                  <div className="mb-1 flex justify-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                  </div>
                  <h3 className="font-bold text-navy">
                    <Link href="/shop-details" className="hover:text-primary">{p.name}</Link>
                  </h3>
                  <p className="my-2 text-lg font-bold text-primary">${p.price}.00</p>
                  <Link href="/shop-details" className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2 text-xs font-semibold uppercase text-white hover:bg-primary">
                    <ShoppingCart size={14} /> Add To Cart
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopMain;
