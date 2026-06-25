import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { villas, getVillaById, getAllVillaIds } from "@/lib/villas-data";
import {
  Users,
  Maximize,
  Bed,
  Bath,
  Check,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";

interface VillaPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllVillaIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: VillaPageProps): Promise<Metadata> {
  const { id } = await params;
  const villa = getVillaById(id);

  if (!villa) {
    return { title: "Villa Not Found" };
  }

  return {
    title: `${villa.name} | Forest Lux Boutique Villas`,
    description: villa.description,
  };
}

export default async function VillaPage({ params }: VillaPageProps) {
  const { id } = await params;
  const villa = getVillaById(id);

  if (!villa) {
    notFound();
  }

  // Get adjacent villas for navigation
  const currentIndex = villas.findIndex((v) => v.id === id);
  const prevVilla = currentIndex > 0 ? villas[currentIndex - 1] : null;
  const nextVilla =
    currentIndex < villas.length - 1 ? villas[currentIndex + 1] : null;

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[60vh] min-h-[500px] flex items-end">
          <div className="absolute inset-0">
            <Image
              src={villa.heroImage || "/placeholder.svg"}
              alt={villa.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          </div>
          <div className="relative z-10 container mx-auto px-4 pb-12">
            <Link
              href="/villas"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all villas</span>
            </Link>
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-2">
              {villa.tagline}
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light text-white mb-4">
              {villa.name}
            </h1>
            <div className="flex flex-wrap gap-6 text-white/90">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>
                  {villa.capacity.min === villa.capacity.max
                    ? `${villa.capacity.min} guests`
                    : `${villa.capacity.min}-${villa.capacity.max} guests`}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Maximize className="w-5 h-5" />
                <span>{villa.size}m²</span>
              </div>
              <div className="flex items-center gap-2">
                <Bed className="w-5 h-5" />
                <span>
                  {villa.bedrooms}{" "}
                  {villa.bedrooms === 1 ? "bedroom" : "bedrooms"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Bath className="w-5 h-5" />
                <span>
                  {villa.bathrooms}{" "}
                  {villa.bathrooms === 1 ? "bathroom" : "bathrooms"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Description */}
                <div>
                  <h2 className="font-serif text-3xl font-light text-foreground mb-6">
                    About This Villa
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {villa.longDescription}
                  </p>
                </div>

                {/* Image Gallery */}
                <div>
                  <h3 className="font-serif text-2xl font-light text-foreground mb-6">
                    Gallery
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {villa.images.map((image, index) => (
                      <div
                        key={index}
                        className={`relative rounded-lg overflow-hidden ${
                          index === 0 ? "col-span-2 aspect-[2/1]" : "aspect-[4/3]"
                        }`}
                      >
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`${villa.name} - Image ${index + 1}`}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="font-serif text-2xl font-light text-foreground mb-6">
                    Villa Features
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {villa.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 p-4 bg-secondary rounded-lg"
                      >
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-serif text-2xl font-light text-foreground mb-6">
                    Amenities
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {villa.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar - Booking Card */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-card rounded-xl shadow-lg p-8 border border-border">
                  <div className="mb-6">
                    <p className="text-sm text-muted-foreground mb-1">
                      Starting from
                    </p>
                    <p className="font-serif text-4xl text-foreground">
                      €{villa.pricePerNight.low}
                      <span className="text-lg text-muted-foreground">
                        {" "}
                        / night
                      </span>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Peak season: €{villa.pricePerNight.high} / night
                    </p>
                  </div>

                  <div className="space-y-4 mb-6 pb-6 border-b border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Capacity</span>
                      <span className="text-foreground">
                        {villa.capacity.min === villa.capacity.max
                          ? `${villa.capacity.min} guests`
                          : `Up to ${villa.capacity.max} guests`}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Size</span>
                      <span className="text-foreground">{villa.size}m²</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Bedrooms</span>
                      <span className="text-foreground">{villa.bedrooms}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Bathrooms</span>
                      <span className="text-foreground">{villa.bathrooms}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button asChild className="w-full" size="lg">
                      <Link href="/contact">Book This Villa</Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <Link href="/prices">View All Prices</Link>
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Free cancellation up to 7 days before check-in
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Villa Navigation */}
        <section className="py-12 bg-secondary border-t border-border">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center">
              {prevVilla ? (
                <Link
                  href={`/villas/${prevVilla.id}`}
                  className="group flex items-center gap-3 text-foreground hover:text-primary transition-colors"
                >
                  <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      Previous
                    </p>
                    <p className="font-serif text-lg">{prevVilla.name}</p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextVilla ? (
                <Link
                  href={`/villas/${nextVilla.id}`}
                  className="group flex items-center gap-3 text-foreground hover:text-primary transition-colors text-right"
                >
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      Next
                    </p>
                    <p className="font-serif text-lg">{nextVilla.name}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
