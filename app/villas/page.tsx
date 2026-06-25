"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { VillaGallery } from "@/components/villa-gallery";
import { LocalAttractionsMap } from "@/components/local-attractions-map";
import { BookingModal } from "@/components/booking-modal";
import { QuickBookingWidget } from "@/components/quick-booking-widget";
import { Users, Bed, Gamepad2, Star } from "lucide-react";

const villas = [
  {
    id: 1,
    name: "Clamp Farm Pool Barn",
    tagline: "Luxury Countryside Retreat",
    description: "Welcome to Clamp Farm Pool Barn, our flagship property that sets the standard for luxury countryside accommodation. This beautifully converted barn combines rustic charm with contemporary luxury, offering an unforgettable retreat for families and groups.",
    capacity: { min: 12, max: 12 },
    size: 300,
    bedrooms: 5,
    bathrooms: 3,
    features: [
      "Indoor Heated Pool",
      "Professional Games Room",
      "Mini Bar & Lounge",
      "Hot Tub",
      "Private Gardens",
      "Modern Kitchen",
    ],
    pricePerNight: { low: 200 },
    heroImage: "/images/amenities/pool-new.jpeg",
  },
  // Add more villas here if needed
];

export default function VillasPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingData, setBookingData] = useState<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    pricing?: { price: number; label: string; description: string } | null;
  }>({});

  const handleBookingClick = (data: { checkIn: string; checkOut: string; guests: string; pricing?: { price: number; label: string; description: string } | null }) => {
    setBookingData(data);
    setIsBookingOpen(true);
  };

  const villa = villas[0];
  const villaJsonLd = {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: villa.name,
    description: villa.description,
    image: `https://www.snvhomes.co.uk${villa.heroImage}`,
    address: { "@type": "PostalAddress", addressRegion: "Suffolk", addressCountry: "GB" },
    numberOfRooms: villa.bedrooms,
    occupancy: { "@type": "QuantitativeValue", maxValue: villa.capacity.max },
    amenityFeature: villa.features.map((f) => ({
      "@type": "LocationFeatureSpecification",
      name: f,
      value: true,
    })),
    petsAllowed: false,
    priceRange: "££££",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(villaJsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[60vh] md:h-[50vh] min-h-[500px] md:min-h-[400px] flex items-center justify-center pb-24 md:pb-0">
          <div className="absolute inset-0">
            <Image
              src="/images/amenities/pool-new.jpeg"
              alt="Clamp Farm Pool Barn"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
          </div>
          <div className="relative z-10 text-center text-white px-4 -mt-24 md:mt-0">
            <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">
              Our Luxury Accommodation
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-medium mb-2">
              Clamp Farm Pool Barn
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              {"Stowmarket, Suffolk, IP14"}
            </p>
          </div>

          {/* Quick Booking Widget */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-4xl px-4 z-20">
            <QuickBookingWidget onBookingClick={handleBookingClick} />
          </div>
        </section>

        {/* Property Details */}
        <section className="pt-48 md:pt-32 pb-20 bg-background">
          <div className="container mx-auto px-4 max-w-6xl">
            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16 p-8 bg-card rounded-2xl border border-white/10">
              <div className="text-center">
                <Users className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="font-display text-2xl text-foreground">12 Guests</p>
                <p className="text-sm text-muted-foreground">Maximum Capacity</p>
              </div>
              <div className="text-center">
                <Bed className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="font-display text-2xl text-foreground"> 6 Bedrooms</p>
                <p className="text-sm text-muted-foreground">Spacious Accommodation</p>
              </div>
              <div className="text-center col-span-2 md:col-span-1">
                <Gamepad2 className="w-8 h-8 text-gold mx-auto mb-2" />
                <p className="font-display text-2xl text-foreground">Pool Table &amp; Mini Bar Darts</p>
                <p className="text-sm text-muted-foreground">Modern Entertainment For The Whole Family</p>
              </div>
            </div>

            {/* Photo Gallery */}
            <VillaGallery />

            {/* Description */}
            <div className="mb-16 text-center max-w-3xl mx-auto">
              <h2 className="font-display text-3xl font-medium text-foreground mb-6">
                About Clamp Farm Pool Barn
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                Welcome to Clamp Farm Pool Barn, our flagship property that sets the standard for luxury countryside accommodation. This beautifully converted barn combines rustic charm with contemporary luxury, offering an unforgettable retreat for families and groups.
              </p>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Perfect for celebrations, reunions, or simply escaping the everyday, the barn features an indoor heated pool, professional games room, mini bar and expansive private garden, all designed to create lasting memories in the heart of the Suffolk countryside.
              </p>
            </div>

            {/* Standout Features */}
            <div className="mb-16">
              <h3 className="font-display text-2xl font-medium text-foreground mb-8 text-center">
                Standout Features
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Indoor Heated Pool", description: "Year-round swimming in comfort" },
                  { title: "Professional Games Room", description: "Pool table, games room lighting & lounge" },
                  { title: "Mini Bar & Darts", description: "Stylish space for evening relaxation and fun by the pool" },
                  { title: "Log Fireplace", description: "Imagine cozy movie nights with the whole family" },
                  { title: "Private Gardens", description: "Expansive outdoor space for all" },
                  { title: "Country Kitchen", description: "Fully equipped for group dining" },
                ].map((feature) => (
                  <div key={feature.title} className="bg-card p-6 rounded-2xl border border-white/10">
                    <div className="flex items-start gap-3">
                      <Star className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-medium text-foreground mb-1">{feature.title}</h4>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Local Food & Attractions */}
            <LocalAttractionsMap />

            {/* CTA */}
            <div className="text-center bg-card text-foreground p-12 rounded-2xl border border-white/10">
              <h3 className="font-display text-3xl font-medium mb-4">
                Ready to Book Your Stay?
              </h3>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Contact us today to check availability and make Clamp Farm Pool Barn your next unforgettable getaway.
              </p>
              <Button
                onClick={() => setIsBookingOpen(true)}
                size="lg"
                className="rounded-full px-7"
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Booking Modal */}
      <BookingModal 
        open={isBookingOpen} 
        onOpenChange={setIsBookingOpen}
        initialData={bookingData}
        pricing={bookingData.pricing}
      />
      
      <Footer />
    </>
  );
}
