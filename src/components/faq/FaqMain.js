import PageBanner from "@/shared/PageBanner";
import SectionTitle from "@/shared/SectionTitle";
import FaqAccordion from "./FaqAccordion";
import { faqs } from "@/data/siteData";

const FaqMain = () => {
  return (
    <>
      <PageBanner title="Faq" />
      <section className="bg-soft py-20">
        <div className="container-x max-w-3xl">
          <SectionTitle tag="Faq" title="Frequently Asked" highlight="Questions" />
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
};

export default FaqMain;
