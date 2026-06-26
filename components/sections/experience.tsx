import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ExperienceSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-6">
            <p className="text-sm tracking-[0.3em] uppercase text-gold">
              Hands-off property management &amp; staging
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-medium leading-tight text-foreground">
              UK's premier provider of luxury holiday homes W/ pools, hot tubs, pool tables & mini bars
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                At SNV Homes, we manage exceptional serviced accommodation that performs as beautifully as it looks. We partner with landlords and property investors to unlock the full potential of their homes through expert short let management, dynamic pricing, and a truly hands-off experience. 
              </p>
              <p>
                Our approach goes beyond management. Through professional staging and photography, we transform properties into high-impact spaces that command attention, maximise occupancy and keep guests returning. Most of our SAs include; hot tubs, saunas, game rooms, mini bars and swimming pools.                                
              </p>
              <p>
                For guests, SNV Homes represents a collection of thoughtfully managed stays, including our flagship Clamp Farm Barn, a luxury countryside getaway designed for unforgettable family gatherings. 
              </p>
            </div>
            <div className="pt-4">
              <Button asChild size="lg" className="rounded-full px-7 font-medium">
                <Link href="/free-evaluation">Explore Management Services</Link>
              </Button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="flex flex-col gap-6">
            <div className="relative h-[240px] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11431833-y6qyulWUI1fYXcirwE1AGuUqk0uOa0.jpg"
                alt="Luxury Sauna & Spa"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="relative h-[220px] rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-02-06%20at%2011.20.05%20PM-Z8HV41rYLd7CQLWbbnVHozSEVc1Imd.jpeg"
                  alt="Mini Bar & Dartboard"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[220px] rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gamesroom-0LH19cRMM9eNEm2ynzqOoMkJsE018R.jpeg"
                  alt="Professional Pool Table"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
