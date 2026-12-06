import Link from "next/link";
import { Check, Phone, Code } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import ImagePlaceholder from "@/shared/ImagePlaceholder";
import Button from "@/shared/Button";
import { services, contactInfo } from "@/data/siteData";

const points = ["Modern and clean design", "Fast and secure development", "SEO friendly structure", "Free support after launch"];

const ServiceDetailsMain = () => {
  return (
    <>
      <PageBanner title="Service Details" />
      <section className="py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[320px_1fr]">
          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-xl bg-soft p-5">
              <h3 className="mb-4 text-xl font-bold text-navy">All Services</h3>
              <ul className="space-y-2">
                {services.slice(0, 6).map((s) => (
                  <li key={s.title}>
                    <Link href="/service-details" className="flex items-center justify-between rounded-md bg-white px-4 py-3 text-sm font-semibold text-navy hover:bg-primary hover:text-white">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-navy p-6 text-center text-white">
              <Phone size={36} className="mx-auto mb-3 text-accent" />
              <h4 className="mb-1 text-lg font-bold">Need Help? Call Us</h4>
              <p className="mb-4 text-accent">{contactInfo.phone}</p>
              <Button href="/contact" variant="light">Contact Us</Button>
            </div>
          </aside>

          {/* Content */}
          <div>
            <ImagePlaceholder icon={Code} tone={2} className="mb-8 h-80 rounded-xl" />
            <h2 className="mb-4 text-3xl font-bold text-navy">Web Development</h2>
            <p className="mb-4 leading-relaxed">
              Continually engage customized information and quality growth strategies. Appropriately fashion client-based
              solutions and synergistically extend resources for long term business success.
            </p>
            <p className="mb-6 leading-relaxed">
              Collaboratively evisculate user friendly supply chains and cost effective imperatives for your growing business.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2 font-semibold text-navy">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-primary text-white"><Check size={14} /></span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetailsMain;
