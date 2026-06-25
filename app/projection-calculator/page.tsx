import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProjectionCalculator } from "@/components/projection-calculator"

export const metadata: Metadata = {
  title: "Property Projection Calculator | SNV Homes",
  description:
    "See what your property could earn as a managed short-let holiday home with SNV Homes. Instant, tailored projection — no obligation.",
}

export default function ProjectionCalculatorPage() {
  return (
    <>
      <Header />
      <main className="bg-background">
        <section className="mx-auto max-w-[1400px] px-6 pb-20 pt-32 lg:px-12 lg:pt-40">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Founding Partner Programme
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-foreground md:text-5xl">
              Tailored Property Projection Calculator
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              See what your property could earn as a fully-managed short-let holiday home. Adjust the
              details for an instant projection — then we&apos;ll confirm the real numbers for you.
            </p>
          </div>

          <div className="mt-12">
            <ProjectionCalculator />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
