"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/booking-modal";

export function CTASection() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/pool-cta-bg.jpeg"
          alt="Book your stay at SNV Homes"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">
          Start Your Journey
        </p>
        <h2 className="font-display text-4xl md:text-5xl font-medium mb-6 max-w-3xl mx-auto lg:text-5xl">
          Your Private Pool Retreat Awaits
        </h2>
        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
          Escape the ordinary and immerse yourself in the extraordinary. Book your stay at Clamp Farm Barn and create memories that will last a lifetime.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => setIsBookingOpen(true)}
            size="lg"
            className="rounded-full px-10 py-6 text-base"
          >
            Book Now
          </Button>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal open={isBookingOpen} onOpenChange={setIsBookingOpen} />
    </section>
  );
}
