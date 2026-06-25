import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { villas } from "@/lib/villas-data";
import { Check, Info, Users, Bed } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prices | Forest Lux Boutique Villas",
  description:
    "View our villa prices and seasonal rates. Luxury forest accommodation starting from €280 per night.",
};

const seasons = [
  { name: "Low Season", months: "Nov - Mar (excl. holidays)", discount: "Best rates" },
  { name: "Mid Season", months: "Apr, May, Oct", discount: "Standard rates" },
  { name: "High Season", months: "Jun - Sep, Holidays", discount: "Peak rates" },
];

const included = [
  "Daily housekeeping",
  "Welcome amenities",
  "High-speed WiFi",
  "Parking",
  "Access to spa facilities",
  "Concierge service",
  "Breakfast options available",
  "24/7 support",
];

export default function PricesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="/images/bedroom.jpg"
              alt="Forest Lux Prices"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              Transparent Pricing
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-4">
              Rates & Packages
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Find the perfect villa for your budget with our seasonal pricing.
            </p>
          </div>
        </section>

        {/* Season Info */}
        <section className="py-12 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-6">
              {seasons.map((season) => (
                <div
                  key={season.name}
                  className="bg-card p-6 rounded-lg text-center"
                >
                  <h3 className="font-serif text-xl text-foreground mb-2">
                    {season.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-2">
                    {season.months}
                  </p>
                  <p className="text-primary text-sm font-medium">
                    {season.discount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-serif text-4xl font-light text-foreground mb-4">
                Villa Rates
              </h2>
              <p className="text-muted-foreground">
                All prices are per night and include access to our wellness
                facilities. Minimum stay of 2 nights required.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {villas.map((villa) => (
                <div
                  key={villa.id}
                  className="bg-card rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow"
                >
                  {/* Image */}
                  <div className="relative h-48">
                    <Image
                      src={villa.heroImage || "/placeholder.svg"}
                      alt={villa.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-2xl text-foreground mb-2">
                      {villa.name}
                    </h3>
                    
                    <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {villa.capacity.max} guests
                      </span>
                      <span className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        {villa.bedrooms} bed
                      </span>
                    </div>

                    {/* Pricing */}
                    <div className="space-y-3 py-4 border-t border-border">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Low Season</span>
                        <span className="font-serif text-xl text-foreground">
                          €{villa.pricePerNight.low}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">High Season</span>
                        <span className="font-serif text-xl text-foreground">
                          €{villa.pricePerNight.high}
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 space-y-3">
                      <Button asChild className="w-full">
                        <Link href="/contact">Book Now</Link>
                      </Button>
                      <Button asChild variant="outline" className="w-full bg-transparent">
                        <Link href={`/villas/${villa.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm tracking-[0.3em] uppercase text-primary mb-3">
                  Value Included
                </p>
                <h2 className="font-serif text-4xl font-light text-foreground mb-6">
                  What&apos;s Included in Your Stay
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Every reservation at Forest Lux includes premium amenities and
                  services to ensure your comfort and relaxation.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  {included.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/images/spa-sauna.jpg"
                  alt="Included amenities"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="flex items-start gap-4 p-6 bg-secondary rounded-lg">
                <Info className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-lg text-foreground mb-2">
                    Booking Information
                  </h3>
                  <ul className="text-muted-foreground space-y-2 text-sm">
                    <li>• Minimum stay: 2 nights (3 nights during peak season)</li>
                    <li>• Check-in: 3:00 PM / Check-out: 11:00 AM</li>
                    <li>• 50% deposit required to confirm booking</li>
                    <li>• Free cancellation up to 7 days before arrival</li>
                    <li>• Extra beds available for some villas (€50/night)</li>
                    <li>• Pets allowed in select villas (€30/night, advance notice required)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-4">
              Ready to Book Your Forest Retreat?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Contact us today to check availability and secure your dates.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-background text-foreground hover:bg-background/90"
            >
              <Link href="/contact">Make a Reservation</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
