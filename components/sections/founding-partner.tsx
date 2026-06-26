import Link from "next/link"
import { Tag, Percent, ShieldCheck, Users, Home, KeyRound, Star, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlassPanel } from "@/components/ui/glass-panel"

const pillars = [
  {
    icon: Tag,
    title: "2 Months Management Free",
    body: "We manage your property completely free for the first 2 months – listings, pricing, guests, cleaning, the lot.",
  },
  {
    icon: Percent,
    title: "15% of Booking Revenue",
    body: "After that it's 15% of booking revenue, or you walk away owing nothing. No tie-in, ever.",
  },
  {
    icon: ShieldCheck,
    title: "Our Guarantee",
    body: "We handle all compliance, insurance and any damage. If we haven't beaten your current net income within 6 months, you pay nothing and we hand the property back spotless.",
  },
  {
    icon: Users,
    title: "Founders, Not Agency",
    body: "We're a young company. That's exactly why we only take a handful of properties and go further than the big agencies. You'll have the founders' direct numbers.",
  },
]

const features = [
  { icon: Home, title: "Handpicked Homes", body: "Carefully selected for quality and comfort." },
  { icon: KeyRound, title: "Seamless Stays", body: "Hassle-free bookings and personalised service." },
  { icon: Star, title: "Exceptional Facilities", body: "Luxury amenities for the perfect escape." },
  { icon: Heart, title: "Memories That Last", body: "Beautiful spaces for unforgettable moments." },
]

export function FoundingPartnerSection() {
  return (
    <section className="relative z-20 -mt-24 pb-16 md:-mt-32 md:pb-24">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <GlassPanel className="p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr] lg:gap-14">
            {/* Pitch column */}
            <div>
              <h2 className="font-display text-2xl font-semibold uppercase leading-tight tracking-[0.04em] md:text-[1.75rem]">
                The SNV Founding
                <br />
                Partner Programme
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                We&apos;re taking on only 4 founding properties in Windsor and Hertfordshire – each one
                gets our full, hands-on attention.
              </p>
              <div className="mt-8">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full px-7 text-[15px] font-medium"
                >
                  <Link href="/projection-calculator">Tailored Property Projection Calculator</Link>
                </Button>
                <p className="mt-3 text-sm text-muted-foreground">No obligation. Just potential.</p>
              </div>
            </div>

            {/* Pillars */}
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
              {pillars.map(({ icon: Icon, title, body }) => (
                <div key={title} className="lg:px-5 lg:first:pl-0 lg:last:pr-0">
                  <Icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.04em] text-foreground">
                    {title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </GlassPanel>

        {/* Secondary feature strip */}
        <GlassPanel className="mt-6 bg-white/[0.03] p-6 md:p-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex items-start gap-4">
                <Icon className="mt-0.5 h-7 w-7 shrink-0 text-gold" strokeWidth={1.25} />
                <div>
                  <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </section>
  )
}
