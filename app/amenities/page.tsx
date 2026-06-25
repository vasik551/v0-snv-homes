import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Waves,
  Flame,
  Dumbbell,
  UtensilsCrossed,
  Sparkles,
  Bath,
  TreePine,
  Mountain,
  Car,
  Wifi,
  Coffee,
  Utensils,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amenities & Spa | Forest Lux Boutique Villas",
  description:
    "Discover our world-class wellness facilities including Finnish sauna, salt room, jacuzzi, and more at Forest Lux.",
};

const spaAmenities = [
  {
    icon: Sparkles,
    title: "Seven Spacious Bedrooms",
    description:
      "Comfortable, well-proportioned bedrooms with ample suitcase storage, ideal for longer stays and larger family groups.",
    image: "/images/spa-sauna.jpg",
  },
  {
    icon: Flame,
    title: "Finnish Sauna",
    description:
      "Experience authentic Finnish sauna tradition with temperatures reaching 85°C. Our cedar-lined sauna features panoramic forest views, creating an unparalleled sauna experience.",
    image: "/images/spa-sauna.jpg",
  },
  {
    icon: Waves,
    title: "Outdoor Jacuzzi",
    description:
      "Relax under the stars in our outdoor jacuzzi, surrounded by the sounds of the forest. Available year-round with heated water maintained at the perfect temperature.",
    image: "/images/pool-area.jpg",
  },
  {
    icon: Bath,
    title: "Steam Bath",
    description:
      "Our aromatic steam room uses essential oils from local herbs and plants, offering a rejuvenating experience that cleanses both body and mind.",
    image: "/images/spa-sauna.jpg",
  },
];

const resortAmenities = [
  {
    icon: Dumbbell,
    title: "Fitness Center",
    description:
      "Fully equipped modern gym with cardio equipment, free weights, and yoga mats. Personal training available upon request.",
  },
  {
    icon: UtensilsCrossed,
    title: "BBQ Areas",
    description:
      "Professional outdoor grilling stations with covered dining areas. Premium charcoal and utensils provided.",
  },
  {
    icon: TreePine,
    title: "Private Gardens",
    description:
      "2,100m² of beautifully landscaped grounds with walking paths, seating areas, and forest access.",
  },
  {
    icon: Mountain,
    title: "Panoramic Views",
    description:
      "Our signature 6-meter glass corner windows offer unobstructed views of the surrounding forest.",
  },
  {
    icon: Car,
    title: "Secure Parking",
    description:
      "Free private parking for all guests with 24/7 security monitoring.",
  },
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description:
      "Complimentary fiber-optic internet throughout the property for seamless connectivity.",
  },
  {
    icon: Coffee,
    title: "Premium Amenities",
    description:
      "Nespresso machines, curated minibars, and premium toiletries in every villa.",
  },
  {
    icon: Utensils,
    title: "Dining Options",
    description:
      "In-villa breakfast service available, plus partnerships with local restaurants.",
  },
];

export default function AmenitiesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="/images/spa-sauna.jpg"
              alt="Forest Lux Spa & Wellness"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              Wellness & Comfort
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-4">
              Amenities & Spa
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Indulge in world-class facilities designed for your complete
              relaxation and rejuvenation.
            </p>
          </div>
        </section>

        {/* Spa Introduction */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">
                The Forest Lux Spa
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6">
                Wellness in Nature
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                Our spa facilities are designed to harness the healing power of
                nature. From our therapeutic salt room to the forest-view sauna,
                every element works in harmony to restore your well-being.
              </p>
            </div>
          </div>
        </section>

        {/* Spa Amenities */}
        <section className="py-8 bg-background">
          <div className="container mx-auto px-4">
            <div className="space-y-20">
              {spaAmenities.map((amenity, index) => (
                <div
                  key={amenity.title}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                    <Image
                      src={amenity.image || "/placeholder.svg"}
                      alt={amenity.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="space-y-6">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <amenity.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-serif text-3xl text-foreground">
                      {amenity.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Resort Amenities */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">
                Resort Facilities
              </p>
              <h2 className="font-serif text-4xl font-light text-foreground mb-6">
                Everything You Need
              </h2>
              <p className="text-muted-foreground">
                Beyond our spa, Forest Lux offers a comprehensive range of
                amenities to ensure your comfort throughout your stay.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {resortAmenities.map((amenity) => (
                <div
                  key={amenity.title}
                  className="bg-card p-6 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <amenity.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-lg text-foreground mb-2">
                    {amenity.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {amenity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Spa Booking CTA */}
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/pool-area.jpg"
              alt="Book spa treatments"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="relative z-10 container mx-auto px-4 text-center text-white">
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              Enhance Your Stay
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-6">
              Book a Spa Experience
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
              All spa facilities are complimentary for villa guests. Additional
              treatments and packages available upon request.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-white text-foreground hover:bg-white/90"
              >
                <Link href="/contact">Book Your Stay</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                <Link href="/prices">View Packages</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
