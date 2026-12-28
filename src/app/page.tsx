import { JsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { DashboardShowcase } from "@/components/sections/DashboardShowcase";
import { AboutSection } from "@/components/sections/AboutSection";
import { TickerStrip } from "@/components/sections/TickerStrip";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessSlider } from "@/components/sections/ProcessSlider";
import { PricingSection } from "@/components/sections/PricingSection";
import { EarlyAccessSection } from "@/components/sections/EarlyAccessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <HeroSection />
      <DashboardShowcase />
      <AboutSection />
      <TickerStrip />
      <RoadmapSection />
      <ServicesSection />
      <MissionSection />
      <IndustriesSection />
      <ProcessSlider />
      <PricingSection />
      <EarlyAccessSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
