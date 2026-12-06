import { brands } from "@/data/siteData";

const BrandsSection = () => {
  return (
    <section className="py-12">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 rounded-2xl bg-navy px-6 py-8">
          {brands.map(({ name, icon: Icon }) => (
            <div key={name} className="flex items-center gap-2 text-white">
              <Icon size={26} className="text-accent" />
              <span className="text-xl font-bold">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
