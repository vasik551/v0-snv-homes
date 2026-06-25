"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/booking-modal";
import { ChevronDown } from "lucide-react";

export function HeroSection() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-pool.jpeg"
          alt="Clamp Farm Pool Barn - Private Indoor Heated Pool"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto pt-20 md:pt-0">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light mb-8">
          Clamp Farm Pool Barn    
        </h1>
        <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          {"Escape to a unique 6 bedroom Private Pool Retreat with a Games Room and Mini Bar Darts, set in the picturesque Suffolk countryside, a stone’s throw away from Ipswich. Designed for families and groups, this beautifully restored barn is the perfect setting to 𝑈𝑛𝑤𝑖𝑛𝑑, 𝑅𝑒𝑐𝑜𝑛𝑛𝑒𝑐𝑡, and 𝑀𝑎𝑘𝑒 𝐿𝑎𝑠𝑡𝑖𝑛𝑔 𝑀𝑒𝑚𝑜𝑟𝑖𝑒𝑠."}   
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-10 mb-12">
          {[
            { value: "Mini Bar & Pool Table", label: "Perfect For Families" },
            { value: "12", label: "Guests Capacity" },
            { value: "Peaceful", label: "Countryside Location" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-semibold">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm tracking-wider uppercase text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setIsBookingOpen(true)}
            size="lg"
            className="bg-white text-foreground hover:bg-white/90 px-8 py-6 text-base"
          >
            Book Your Stay
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 px-8 py-6 text-base bg-transparent"
          >
            <Link href="/villas">Explore More</Link>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 animate-bounce">
        <ChevronDown className="w-8 h-8" />
      </div>

      {/* Booking Modal */}
      <BookingModal open={isBookingOpen} onOpenChange={setIsBookingOpen} />
    </section>
  );
}
