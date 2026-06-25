import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-[88vh] md:min-h-screen overflow-hidden">
      {/* Full-bleed photographic hero */}
      <Image
        src="/images/hero-pool.jpeg"
        alt="Guests enjoying the private indoor heated pool at an SNV holiday home"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        quality={75}
        className="object-cover"
      />

      {/* Legibility scrims: bottom + left gradients, plus a soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/15 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,transparent,rgba(0,0,0,0.45))]" />

      {/* Content — lower-left */}
      <div className="hero-enter relative z-10 mx-auto flex min-h-[88vh] md:min-h-screen max-w-[1400px] flex-col justify-center px-6 pt-24 pb-32 lg:px-12">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
          Luxury Holiday Homes
        </p>
        <h1
          className="max-w-3xl font-display font-semibold text-white text-[clamp(2.75rem,6vw+1rem,5.5rem)] leading-[1.04] tracking-[-0.02em]"
          style={{ animationDelay: "90ms" }}
        >
          Relax, Unwind,
          <br />
          Make Memories
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80" style={{ animationDelay: "200ms" }}>
          Premium holiday homes with exceptional facilities for unforgettable getaways.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "320ms" }}>
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full px-7 text-[15px] font-medium"
          >
            <Link href="/villas">Explore Properties</Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="h-12 rounded-full px-5 text-[15px] font-medium text-white hover:bg-white/10 hover:text-white"
          >
            <Link href="/about">
              Learn More <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
