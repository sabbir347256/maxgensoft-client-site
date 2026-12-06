import { Check } from "lucide-react";
import PageBanner from "@/shared/PageBanner";
import SectionTitle from "@/shared/SectionTitle";
import Button from "@/shared/Button";
import { plans } from "@/data/siteData";

const PricingMain = () => {
  return (
    <>
      <PageBanner title="Pricing" />
      <section className="py-20">
        <div className="container-x">
          <SectionTitle tag="Pricing Plan" title="Choose Your Best" highlight="Plan" />
          <div className="grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 text-center shadow-lg ${plan.popular ? "bg-navy text-white" : "bg-white"}`}
              >
                {plan.popular && (
                  <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase text-white">Popular</span>
                )}
                <h3 className={`text-xl font-bold ${plan.popular ? "text-white" : "text-navy"}`}>{plan.name}</h3>
                <p className={`my-4 text-5xl font-bold ${plan.popular ? "text-accent" : "text-primary"}`}>
                  ${plan.price}<span className="text-base font-medium">/mo</span>
                </p>
                <ul className="mb-6 space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center justify-center gap-2">
                      <Check size={16} className="text-primary" /> {f}
                    </li>
                  ))}
                </ul>
                <Button href="/contact" variant={plan.popular ? "light" : "primary"}>Choose Plan</Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PricingMain;
