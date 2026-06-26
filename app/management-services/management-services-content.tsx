"use client";

import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Calendar, MessageCircle, Wrench, TrendingUp, Shield, Clock, ChevronDown } from "lucide-react";

const services = [
  {
    icon: Calendar,
    title: "Booking Management",
    description:
      "Complete management of all bookings, check ins, and check outs with seamless coordination.",
  },
  {
    icon: MessageCircle,
    title: "24/7 Guest Support",
    description:
      "Round the clock communication with guests to ensure smooth stays and quick issue resolution.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Cleaning",
    description:
      "Professional cleaning after each stay and proactive maintenance to keep your property pristine.",
  },
  {
    icon: TrendingUp,
    title: "Strategic Pricing",
    description:
      "Dynamic pricing strategies to maximise occupancy and revenue throughout the year.",
  },
  {
    icon: Shield,
    title: "Property Protection",
    description:
      "Comprehensive contents insurance and guest checks for complete peace of mind.",
  },
  {
    icon: Clock,
    title: "Hands-Off Management",
    description:
      "Completely hassle free experience with detailed monthly reports and transparent accounting.",
  },
];

const benefits = [
  "Maximise your rental income with professional management",
  "No time commitment required from you",
  "Professional photography and optimised listings",
  "Access to our network of trusted cleaners and contractors",
  "Transparent monthly financial reporting",
  "Expert local knowledge and market insights",
];

export function ManagementServicesContent() {
  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="/images/management-hero-pool.jpg"
              alt="Property Management"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              Professional Services
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-medium mb-4">
              Property Management
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Full service short let management that maximises your returns while you relax
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-sm tracking-[0.3em] uppercase text-gold">
                  Why Choose Us
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground leading-tight">
                  Stress Free Property Management
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Managing a short let property shouldn&apos;t consume your time or cause stress. At SNV Homes, we handle every aspect of property management so you can enjoy the benefits of rental income without any of the hassle.
                  </p>
                  <p>
                    From guest communications and bookings to cleaning, maintenance, and strategic pricing, our comprehensive management service ensures your property performs at its best while maintaining the highest standards for guests.
                  </p>
                  <p>
                    With knowledge of luxury hospitality and property management, we understand what it takes to create exceptional guest experiences that generate positive reviews, repeat bookings, and maximum revenue.
                  </p>
                </div>
                <button
                  onClick={() => {
                    const nextSection = document.querySelector('#services-section');
                    nextSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-4 w-12 h-12 rounded-full border-2 border-gold flex items-center justify-center text-gold hover:bg-gold hover:text-background transition-colors group"
                  aria-label="Scroll down"
                >
                  <ChevronDown className="w-6 h-6 animate-bounce" />
                </button>
              </div>

              <div className="relative">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedrooms-ZuDJwcFOlXjRcxUHayJc9noxbSJ40o.jpeg"
                    alt="Professional Management"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-gold text-background p-6 rounded-2xl">
                  <p className="font-display text-4xl font-medium">Hands Off</p>
                  <p className="text-sm text-background/80">Complete Management</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services-section" className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-gold mb-3">
                What We Do
              </p>
              <h2 className="font-display text-4xl font-medium text-foreground">
                Our Management Services
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="bg-card p-8 rounded-2xl border border-white/10 hover:border-gold/30 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <h3 className="font-display text-xl text-foreground mb-3">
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

        {/* Benefits Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-01-23%20at%207.19.06%20PM-XTMOF0uGuIz7Gf4qXDZjDoqatdEDz5.jpeg"
                    alt="Property Benefits"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <p className="text-sm tracking-[0.3em] uppercase text-gold">
                  The Benefits
                </p>
                <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground leading-tight">
                  Why Property Owners Choose Us
                </h2>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-gold/15 flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-gold text-sm">✓</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">{benefit}</p>
                    </div>
                  ))}
                </div>
                <Button asChild className="rounded-full px-7 mt-6">
                  <Link href="/contact">Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-gold mb-3">
                How It Works
              </p>
              <h2 className="font-display text-4xl font-medium text-foreground">
                Our Simple Process
              </h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: "01",
                  title: "Initial Consultation",
                  description: "We assess your property and discuss your goals and expectations.",
                },
                {
                  step: "02",
                  title: "Property Setup",
                  description: "Professional photography, listing creation, and pricing strategy.",
                },
                {
                  step: "03",
                  title: "Go Live",
                  description: "Your property goes live across all major booking platforms.",
                },
                {
                  step: "04",
                  title: "Ongoing Management",
                  description: "We handle everything while you receive monthly reports and payments.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/15 text-gold flex items-center justify-center mx-auto mb-4 font-display text-xl">
                    {item.step}
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-card border-y border-white/10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
              Ready to Maximise Your Property&apos;s Potential?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Let us handle the details while you enjoy hassle free rental income. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link href="/contact">Get In Touch</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7 text-foreground">
                <Link href="/villas">View Our Properties</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
