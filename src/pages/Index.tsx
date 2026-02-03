import { HeroSection } from "@/components/HeroSection";
import { StorySection } from "@/components/StorySection";
import { IntegrationsSection } from "@/components/IntegrationsSection";
import { ProductShowcase } from "@/components/ProductShowcase";
import { DocsSection } from "@/components/DocsSection";
import { TimelineSection } from "@/components/TimelineSection";
import { CTASection } from "@/components/CTASection";
import { CustomCursor } from "@/components/CustomCursor";
import { FloatingParticles } from "@/components/FloatingParticles";

const Index = () => {
  return (
    <main className="relative cursor-none">
      {/* Global floating particles */}
      <FloatingParticles count={60} />
      
      <CustomCursor />
      <HeroSection />
      <StorySection />
      <IntegrationsSection />
      <ProductShowcase />
      <DocsSection />
      <TimelineSection />
      <CTASection />
    </main>
  );
};

export default Index;
