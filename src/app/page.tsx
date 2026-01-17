import Navigation from "@/components/sections/navigation";
import HeroSection from "@/components/sections/hero";
import DemoShowcase from "@/components/sections/demo-showcase";
import FeaturesShowcase from "@/components/sections/features-showcase";
import FAQSection from "@/components/sections/faq";
import CtaFinal from "@/components/sections/cta-final";
import Footer from "@/components/sections/footer";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <DemoShowcase />
        <FeaturesShowcase />
        <FAQSection />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
