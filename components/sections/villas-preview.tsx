import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, Maximize, Bed } from "lucide-react";

const villas = [
  {
    id: "forest-lux",
    name: "Forest Lux Villas",
    description:
      "Our signature villas featuring 6-meter panoramic glass corner windows, bringing the forest indoors. Perfect for families or groups seeking the ultimate luxury retreat.",
    image: "/images/villa-interior.jpg",
    capacity: "4-6 guests",
    size: "120m²",
    bedrooms: "2 bedrooms",
    features: ["Panoramic Windows", "Private Terrace", "Fireplace", "Kitchen"],
  },
  {
    id: "romance",
    name: "Romance Villa",
    description:
      "An intimate sanctuary designed for couples. Features a private jacuzzi, romantic lighting, and secluded forest views for an unforgettable romantic escape.",
    image: "/images/romance-villa.jpg",
    capacity: "2 guests",
    size: "80m²",
    bedrooms: "1 bedroom",
    features: ["Private Jacuzzi", "King Bed", "Champagne Bar", "Spa Bathroom"],
  },
  {
    id: "fairytale",
    name: "Fairytale Villa",
    description:
      "A magical retreat that feels like stepping into a storybook. Whimsical architecture and enchanting details create an unforgettable family experience.",
    image: "/images/fairytale-villa.jpg",
    capacity: "4-5 guests",
    size: "100m²",
    bedrooms: "2 bedrooms",
    features: [
      "Unique Architecture",
      "Kids Play Area",
      "Garden Access",
      "Cozy Nooks",
    ],
  },
];

export function VillasPreviewSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">
            Our Collection
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6">
            Boutique Villas
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Each villa is a unique masterpiece, thoughtfully designed to provide
            an exceptional forest living experience with all the comforts of a
            luxury retreat.
          </p>
        </div>

        {/* Villas Grid */}
        <div className="space-y-16">
          {villas.map((villa, index) => (
            <div
              key={villa.id}
              className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div
                className={`relative aspect-[4/3] rounded-lg overflow-hidden ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={villa.image || "/placeholder.svg"}
                  alt={villa.name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div
                className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <h3 className="font-serif text-3xl md:text-4xl font-light text-foreground">
                  {villa.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {villa.description}
                </p>

                {/* Villa Stats */}
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2 text-foreground">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-sm">{villa.capacity}</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Maximize className="w-5 h-5 text-primary" />
                    <span className="text-sm">{villa.size}</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground">
                    <Bed className="w-5 h-5 text-primary" />
                    <span className="text-sm">{villa.bedrooms}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {villa.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-secondary text-sm text-foreground rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Button asChild>
                  <Link href={`/villas/${villa.id}`}>View Details</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-16">
          <Button asChild variant="outline" size="lg" className="px-8 bg-transparent">
            <Link href="/villas">View All Villas</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
