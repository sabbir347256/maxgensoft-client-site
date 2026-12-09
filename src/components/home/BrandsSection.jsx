import { brands } from "@/data/siteData";

const BrandsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F5F7FA] py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, rgba(255,255,255,0.9) 0px, rgba(255,255,255,0.9) 55px, rgba(226,232,240,0.45) 55px, rgba(226,232,240,0.45) 115px)",
        }}
      />

      <svg
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-32 w-80 text-slate-300/60"
        viewBox="0 0 320 128"
        fill="none"
      >
        <path
          d="M 80 128 L 145 63 H 250 L 285 28 H 320"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M 155 128 L 195 88 H 285 L 312 61 H 320"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="80"
          cy="128"
          r="4"
          fill="#F5F7FA"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="155"
          cy="128"
          r="4"
          fill="#F5F7FA"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M 225 46 L 233 54 L 225 62 M 237 46 L 245 54 L 237 62 M 249 46 L 257 54 L 249 62"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="container-x relative z-10">
        <div className="relative flex flex-wrap items-center justify-center gap-x-10 gap-y-6 bg-[#0B0F29] px-12 py-8 text-white shadow-[0_18px_40px_rgba(11,15,41,0.18)] md:justify-between md:px-20 lg:gap-x-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-8 top-1/2 h-16 w-16 -translate-y-1/2 rotate-45 rounded-md bg-[#F5F7FA]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-1/2 h-16 w-16 -translate-y-1/2 rotate-45 rounded-md bg-[#F5F7FA]"
          />

          {brands.map(({ name, tagline, highlight, icon: Icon }) => (
            <div
              key={name}
              className="group relative z-10 flex items-center gap-3 text-left transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#684DF4]/15 text-[#684DF4] transition-all duration-300 group-hover:bg-[#684DF4] group-hover:text-white">
                {Icon && <Icon size={24} strokeWidth={2.2} />}
              </span>

              <div className="leading-none">
                <p className="text-lg font-extrabold tracking-tight text-white md:text-xl">
                  {highlight ? (
                    <>
                      {name}
                      <span className="text-[#684DF4]">{highlight}</span>
                    </>
                  ) : (
                    name
                  )}
                </p>
                <p className="mt-1 text-[11px] font-normal tracking-wide text-slate-300">
                  {tagline || "tagline here"}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-3 h-5 w-5 rounded-full border border-[#684DF4]/60 bg-white/70" />
      </div>
    </section>
  );
};

export default BrandsSection;
