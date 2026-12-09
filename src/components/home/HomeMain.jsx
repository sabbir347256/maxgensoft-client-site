import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import WhyChooseSection from "./WhyChooseSection";
import ProjectsSection from "./ProjectsSection";
import CounterSection from "./CounterSection";
import ProcessSection from "./ProcessSection";
import BrandsSection from "./BrandsSection";
import TeamSection from "./TeamSection";
import TestimonialSection from "./TestimonialSection";
import ConsultationSection from "./ConsultationSection";
import BlogSection from "./BlogSection";

const HomeMain = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseSection />
      <ProjectsSection />
      <CounterSection />
      <ProcessSection />
      <BrandsSection />
      <TeamSection />
      <TestimonialSection />
      {/* <ConsultationSection /> */}
      <BlogSection />
    </>
  );
};

export default HomeMain;
