"use client";

import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Heart, Leaf, Star, Shield, ChevronDown } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Passion for Hospitality",
    description:
      "Every detail is crafted with care to ensure your stay exceeds expectations.",
  },
  {
    icon: Leaf,
    title: "Nature First",
    description:
      "We believe in sustainable luxury that respects and celebrates the natural environment.",
  },
  {
    icon: Star,
    title: "Uncompromising Quality",
    description:
      "From linens to amenities, we select only the finest for our guests.",
  },
  {
    icon: Shield,
    title: "Privacy & Discretion",
    description:
      "Your retreat is your sanctuary. We ensure complete privacy and security.",
  },
];

const timeline = [
  {
    year: "2018",
    title: "The Vision",
    description:
      "The idea for Forest Lux was born from a dream to create a sanctuary where luxury meets nature in the heart of Bulgaria.",
  },
  {
    year: "2019",
    title: "Breaking Ground",
    description:
      "Construction began on our first two villas, designed by award-winning architects specializing in sustainable luxury.",
  },
  {
    year: "2020",
    title: "Grand Opening",
    description:
      "Forest Lux welcomed its first guests, receiving immediate acclaim for our unique approach to forest hospitality.",
  },
  {
    year: "2022",
    title: "Expansion",
    description:
      "Added three more villas, including the Romance Villa and Treehouse, and opened our wellness spa facilities.",
  },
  {
    year: "2024",
    title: "Recognition",
    description:
      "Named one of the top boutique retreats in Eastern Europe, with a growing international clientele.",
  },
];

export function AboutContent() {
  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="/images/rhodope-mountains.jpg"
              alt="Rhodope Mountains"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              Our expertise 
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-4">
              About SNV Homes  
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Providing exceptional property management, staging and accomodation services across the UK.                       
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a]">
                  A short introduction   
                </p>
                <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground leading-tight">
                  Who are SNV Homes?  
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    SNV Homes was founded on the belief that exceptional stays don't happen by chance, they're carefully designed and managed. We focus on creating serviced accommodation that feels considered and memorable, combining thoughtful gift baskets, elevated staging, and standout amenities to set each property apart in a competitive market.
                  </p>
                  <p>
                    {"Behind every stay is a hands on team that understands both sides of the journey. For property owners, we provide clarity, care, and confidence that their asset is being well looked after and managed properly. For guests, we offer distinctive spaces, from countryside retreats to love cottages, where attention to detail create a seamless, memorable and comfortable experience."}
                  </p>
                  
                </div>
                <button
                  onClick={() => {
                    const nextSection = document.querySelector('#values-section');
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
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/snvpillow-j7i8zTOFSr8JdnkrqTlI8Zuwv1upKn.jpg"
                    alt="Forest Lux Team"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-[#b8956a] text-white p-6 rounded-lg">
                  <p className="font-serif text-4xl font-light">Professional</p>
                  <p className="text-sm text-white/80">
                    Management &amp; Staging   
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Our Team */}
        <section id="values-section" className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a] mb-3">
                The People Behind SNV Homes
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground">
                Meet Our Team
              </h2>
              
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-06%20at%209.33.09%20PM-WXQBQ2mnkLkEAp7ZyELrNQTd6QaRfN.jpeg"
                    alt="Team Member"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-1">Spencer Brown </h3>
                <p className="text-[#b8956a] text-sm mb-2">Operations Lead</p>
                
              </div>
              
              <div className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-06%20at%209.33.09%20PM%20%281%29-7VotgfRlifBL6pVNE2L3qhPWOMhMtF.jpeg"
                    alt="Team Member"
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-1">Vasi Kazakov </h3>
                <p className="text-[#b8956a] text-sm mb-2">Property Manager </p>
                
              </div>
            </div>
          </div>
        </section>

        {/* What Our Clients Say */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/garden-exterior.jpg"
              alt="Clamp Farm Garden"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="relative z-10 container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-white/80 mb-3">
                Testimonials
              </p>
              <h2 className="font-serif text-4xl font-light text-white">
                What Our Clients Say
              </h2>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="bg-white/95 backdrop-blur-sm p-10 rounded-lg shadow-2xl">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-[#b8956a] text-[#b8956a]" />
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 leading-relaxed text-lg">
                  {"\"Last year, after struggling to rent out my property for several months, I decided to try SNV Homes\' bespoke staging and management service. Their attention to detail elevated the space to a true luxury accommodation standard, and the results speak for themselves. I now have complete peace of mind and wouldn’t hesitate to recommend SNV Homes to other landlords.\""}
                </p>
                <p className="font-medium text-foreground text-lg">Ken L.</p>
                <p className="text-sm text-muted-foreground">Clamp Farm Owner </p>
              </div>
            </div>
          </div>
        </section>

        {/* Management and Staging Services */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a] mb-3">
                Our Services
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground">
                Management &amp; Staging
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-card p-8 rounded-lg border border-border">
                <h3 className="font-serif text-2xl text-foreground mb-4">Property Management</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Full short-let management with strategic pricing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Guest communication and 24/7 support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Professional cleaning and maintenance</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Booking and guest check in and out management</span>
                  </li>
                </ul>
                <Button asChild className="bg-[#b8956a] hover:bg-[#a17f54] text-white">
                  <Link href="/management-services">Learn More</Link>
                </Button>
              </div>
              <div className="bg-card p-8 rounded-lg border border-border">
                <h3 className="font-serif text-2xl text-foreground mb-4">Staging Services</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Professional interior design and styling</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Curated furniture and decor packages</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Professional photography and listings</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#b8956a] mt-2 flex-shrink-0" />
                    <span>Specifc staging, proven to increase occupancy and nightly rates         </span>
                  </li>
                </ul>
                <Button asChild className="bg-[#b8956a] hover:bg-[#a17f54] text-white">
                  <Link href="/staging-services">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Our Accommodations */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a] mb-3">
                Where to Stay
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground">
                Our Accommodations
              </h2>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="relative group overflow-hidden rounded-lg">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/amenities/pool-new.jpeg"
                    alt="Clamp Farm Pool Barn"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="font-serif text-2xl mb-2">Clamp Farm Pool Barn</h3>
                    <p className="text-white/80 mb-4">Luxury countryside retreat with indoor heated pool</p>
                    <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-foreground bg-transparent">
                      <Link href="/villas">View Details</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
