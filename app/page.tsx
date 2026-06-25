import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/sections/hero";
import { FoundingPartnerSection } from "@/components/sections/founding-partner";
import { AmenitiesSection } from "@/components/sections/amenities";
import { ExperienceSection } from "@/components/sections/experience";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { CTASection } from "@/components/sections/cta";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FoundingPartnerSection />
        <Reveal>
          <ExperienceSection />
        </Reveal>
        <Reveal>
          <AmenitiesSection />
        </Reveal>
        <Reveal>
          <TestimonialsSection />
        </Reveal>
        <Reveal>
          <CTASection />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
