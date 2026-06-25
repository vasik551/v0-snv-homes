"use client";

import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Palette, Sofa, Camera, Sparkles, Home, Award, ChevronDown } from "lucide-react";

const services = [
  {
    icon: Palette,
    title: "Interior Design",
    description:
      "Expert design consultation to create cohesive, stylish spaces that appeal to your target market.",
  },
  {
    icon: Sofa,
    title: "Furniture Packages",
    description:
      "Curated furniture and decor selections tailored to your property's style and guest demographic.",
  },
  {
    icon: Camera,
    title: "Professional Photography",
    description:
      "High quality photography that showcases your property at its best and drives bookings.",
  },
  {
    icon: Sparkles,
    title: "Styling & Accessories",
    description:
      "Carefully selected accessories, artwork, and finishing touches that elevate the entire space.",
  },
  {
    icon: Home,
    title: "Complete Transformations",
    description:
      "Full property makeovers from empty spaces to Instagram-worthy accommodations.",
  },
  {
    icon: Award,
    title: "Proven Results",
    description:
      "Our staged properties consistently achieve higher occupancy rates and premium nightly rates.",
  },
];

const results = [
  {
    stat: "40%",
    label: "Average increase in nightly rates",
  },
  {
    stat: "65%",
    label: "Higher booking conversion rate",
  },
  {
    stat: "2x",
    label: "Faster to reach full occupancy",
  },
];

export function StagingServicesContent() {
  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="/images/amenities/fireplace-new.jpeg"
              alt="Property Staging"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              Professional Services
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-4">
              Property Staging
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Transform your property into a standout rental that commands premium rates
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a]">
                  Why Staging Matters
                </p>
                <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground leading-tight">
                  Design That Drives Revenue
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    In today&apos;s competitive short let market, presentation is everything. Professional staging isn&apos;t just about making a property look good, it&apos;s about creating an emotional connection with potential guests that drives bookings and justifies premium pricing.
                  </p>
                  <p>
                    Our staging service goes beyond basic furniture rental. We create thoughtfully designed spaces that tell a story, meet guest expectations, and photograph beautifully. From luxury countryside retreats to modern city homes, we tailor every detail to your property&apos;s unique character and target audience.
                  </p>
                  <p>
                    The result? Properties that stand out in search results, convert browsers into bookers, and consistently receive five star reviews for style and comfort.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const nextSection = document.querySelector('#services-section');
                    nextSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-4 w-12 h-12 rounded-full border-2 border-[#b8956a] flex items-center justify-center text-[#b8956a] hover:bg-[#b8956a] hover:text-white transition-colors group"
                  aria-label="Scroll down"
                >
                  <ChevronDown className="w-6 h-6 animate-bounce" />
                </button>
              </div>

              <div className="relative">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                  <Image
                    src="/images/amenities/minibar-new.jpeg"
                    alt="Professional Staging"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-[#b8956a] text-white p-6 rounded-lg">
                  <p className="font-serif text-4xl font-light">Premium</p>
                  <p className="text-sm text-white/80">Design & Staging</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services-section" className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a] mb-3">
                What We Offer
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground">
                Our Staging Services
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="bg-card p-8 rounded-lg border border-border hover:shadow-lg transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#b8956a]/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-[#b8956a]" />
                    </div>
                    <h3 className="font-serif text-xl text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-20 bg-[#b8956a] text-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-3">
                Proven Impact
              </p>
              <h2 className="font-serif text-4xl font-light">
                The Staging Difference
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {results.map((result) => (
                <div key={result.label} className="text-center">
                  <div className="font-serif text-5xl md:text-6xl font-light mb-2">
                    {result.stat}
                  </div>
                  <p className="text-white/80">{result.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Before & After Concept */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a] mb-3">
                Our Work
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground">
                Transform Your Space
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="/images/gallery/bedroom-1.jpeg"
                    alt="Styled Bedroom"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-2xl text-foreground">Bedroom Styling</h3>
                <p className="text-muted-foreground leading-relaxed">
                  From bland to boutique, our staging creates inviting spaces that guests love and photograph beautifully for listings.
                </p>
              </div>

              <div className="space-y-6">
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-06%20at%2011.17.58%20PM-LeLs01ypiZd1QeMvdKvJ8gqsu9OHQz.jpeg"
                    alt="Styled Living Area"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-2xl text-foreground">Living &amp; Entertainment Spaces</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Thoughtful furniture placement, lighting, and accessories create welcoming spaces that feel luxurious, livable and fun.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a] mb-3">
                How It Works
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground">
                Our Staging Process
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: "01",
                  title: "Consultation",
                  description: "We visit your property and discuss your vision, budget, and target market.",
                },
                {
                  step: "02",
                  title: "Design Plan",
                  description: "Receive a detailed design proposal with furniture selections and styling concepts.",
                },
                {
                  step: "03",
                  title: "Implementation",
                  description: "We coordinate delivery, setup, and styling of your entire space.",
                },
                {
                  step: "04",
                  title: "Photography",
                  description: "Professional photos capture your transformed property at its absolute best.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-[#b8956a] text-white flex items-center justify-center mx-auto mb-4 font-serif text-xl">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#b8956a] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-6">
              Ready to Transform Your Property?
            </h2>
            <p className="text-white/90 text-lg max-w-2xl mx-auto mb-8">
              Let's create a space that guests will love and you'll be proud to showcase. Contact us for a free staging consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-[#b8956a] hover:bg-white/90">
                <Link href="/contact">Get In Touch</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                <Link href="/villas">View Our Work</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
