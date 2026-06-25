"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  ChevronRight,
  Home,
  Users,
  Wrench,
  Sparkles,
  TrendingUp,
  Shield,
  Star,
} from "lucide-react";

const managementBenefits = [
  "Income maximising staging plan & professional photography included",
  "Dynamic daily pricing to maximise nightly rate and occupancy",
  "Guest check in and check out management",
  "Booking request management and guest communication 24/7",
  "Personalised cash projection specific to your property",
  "Hotel standard services: fresh linen, quality cleaning, locally sourced gift baskets",
  "Contents insurance and maintenance",
];

const serviceCards = [
  {
    number: "01",
    icon: Users,
    title: "Guest Screening & Communication",
    desc: "We manage all guest communications from initial enquiry to check out, ensuring a seamless and positive experience. Our team is available 24/7 to handle any questions or issues promptly.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Cleaning & Linen",
    desc: "We provide professional cleaning and hotel standard linen services to ensure your property is spotless and welcoming for every guest. Our team handles deep cleaning and linen changes after every stay.",
  },
  {
    number: "03",
    icon: Wrench,
    title: "Contents Insurance & Maintenance",
    desc: "Our dedicated maintenance team is on hand to handle any repairs or issues that arise. We work with trusted insurance providers and contractors to deliver quick, efficient solutions so your property is always in excellent condition.",
  },
];

const faqs = [
  {
    q: "How much income could I make?",
    a: "By switching to professionally managed short term letting, property owners typically achieve up to 40% higher returns compared to traditional long term tenancies. Our team will provide you with a bespoke income projection based on your property's location, size, and condition — all on your free evaluation call.",
  },
  {
    q: "Who stays in my property?",
    a: "Our guests include working professionals, families visiting the area, contractors on short-term projects, and people relocating for work. Every guest is fully vetted before their stay. We collect valid ID, take a security deposit, and ensure all guests comply with our extensive damage waver, protecting your property and giving you complete peace of mind.",
  },
];

const testimonials = [
  {
    name: "Ken L.",
    role: "Clamp Farm Owner",
    text: "Last year, after struggling to rent out my property for several months, I decided to try SNV Homes' bespoke staging and management service. Their attention to detail elevated the space to a true luxury accommodation standard, and the results speak for themselves. I now have complete peace of mind and wouldn't hesitate to recommend SNV Homes to other landlords.",
    stars: 5,
  },
];

export default function FreeEvaluationPage() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    propertyAddress: "",
    propertyType: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "FREE EVALUATION CALL REQUEST",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "Contact Details",
      `Name: ${formData.firstName} ${formData.lastName}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      "",
      "Property Details",
      `Address: ${formData.propertyAddress}`,
      `Property Type: ${formData.propertyType || "Not specified"}`,
      "",
      "Additional Information",
      formData.message || "None provided",
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      `Submitted on ${new Date().toLocaleDateString()}`,
    ].join("\n");

    window.open(`https://wa.me/447505731009?text=${encodeURIComponent(msg)}`, "_blank");
    setIsSubmitted(true);
  };

  const scrollToForm = () => {
    document.getElementById("evaluation-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <main className="pt-20">

        {/* Hero + Form */}
        <section className="relative min-h-[600px] flex items-center">
          <div className="absolute inset-0">
            <Image
              src="/images/amenities/livingroom.jpeg"
              alt="Luxury property interior"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/65" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              <p className="text-sm tracking-[0.3em] uppercase text-[#b8956a] mb-4">
                SNV Homes | Luxury Property Management &amp; Staging
              </p>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-white mb-5 text-balance">
                Luxury Property Management across The UK
              </h1>
              <p className="text-white/70 text-base md:text-lg mb-7 leading-relaxed">
                Struggling to rent or sell your property? Our fully managed short term letting service offers the ideal hands-off solution — we handle everything so you don&apos;t have to.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {[
                  "Full Booking, Maintenance & Revenue Management",
                  "Free Personalised Cash Projection For Your Property",
                  "Professional Staging Plan & Photography Included",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#b8956a] shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </div>
                ))}
              </div>
              <div className="inline-block">
                <Image
                  src="/images/trustpilot-badge.png"
                  alt="4.3/5 on Trustpilot"
                  width={280}
                  height={72}
                  className="rounded-xl"
                />
              </div>
            </div>

            {/* Right — Form card */}
            <div id="evaluation-form" className="bg-white rounded-2xl shadow-2xl p-5 sm:p-8">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#b8956a] flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#2a2520] mb-2">Request Sent!</h3>
                  <p className="text-gray-500 mb-6">
                    We will be in touch within 24 hours to arrange your free evaluation call.
                  </p>
                  <Button
                    onClick={() => { setIsSubmitted(false); setStep(1); }}
                    className="bg-[#b8956a] hover:bg-[#a07d54] text-white"
                  >
                    Submit Another Request
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-xl sm:text-2xl text-[#2a2520] mb-1">
                    Get Your Free Property Evaluation
                  </h2>
                  <p className="text-gray-500 text-sm mb-5">
                    No obligation — we will get back to you within 24 hours.
                  </p>

                  {/* Step indicator */}
                  <div className="flex items-center gap-2 mb-6">
                    {[1, 2].map((s) => (
                      <div key={s} className="flex items-center gap-2">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors ${
                            step >= s
                              ? "bg-[#b8956a] border-[#b8956a] text-white"
                              : "border-gray-200 text-gray-400"
                          }`}
                        >
                          {s}
                        </div>
                        {s < 2 && (
                          <div
                            className={`h-0.5 w-16 sm:w-24 ${step > s ? "bg-[#b8956a]" : "bg-gray-200"}`}
                          />
                        )}
                      </div>
                    ))}
                    <span className="ml-2 text-xs text-gray-400">Step {step} of 2</span>
                  </div>

                  <form onSubmit={handleSubmit}>
                    {step === 1 && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <Label htmlFor="firstName" className="text-[#2a2520] text-sm">
                              First Name *
                            </Label>
                            <Input
                              id="firstName"
                              required
                              value={formData.firstName}
                              onChange={handleChange}
                              placeholder="John"
                              className="border-gray-200 focus:border-[#b8956a]"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <Label htmlFor="lastName" className="text-[#2a2520] text-sm">
                              Last Name *
                            </Label>
                            <Input
                              id="lastName"
                              required
                              value={formData.lastName}
                              onChange={handleChange}
                              placeholder="Doe"
                              className="border-gray-200 focus:border-[#b8956a]"
                            />
                          </div>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="email" className="text-[#2a2520] text-sm">
                            Email *
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className="border-gray-200 focus:border-[#b8956a]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="phone" className="text-[#2a2520] text-sm">
                            Phone Number *
                          </Label>
                          <Input
                            id="phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+44 7700 000000"
                            className="border-gray-200 focus:border-[#b8956a]"
                          />
                        </div>
                        <Button
                          type="button"
                          onClick={() => {
                            if (formData.firstName && formData.lastName && formData.email && formData.phone) {
                              setStep(2);
                            }
                          }}
                          className="w-full bg-[#b8956a] hover:bg-[#a07d54] text-white font-semibold mt-2"
                        >
                          Next <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="propertyAddress" className="text-[#2a2520] text-sm">
                            Property Address *
                          </Label>
                          <Input
                            id="propertyAddress"
                            required
                            value={formData.propertyAddress}
                            onChange={handleChange}
                            placeholder="123 Example Street, Town, Postcode"
                            className="border-gray-200 focus:border-[#b8956a]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="propertyType" className="text-[#2a2520] text-sm">
                            Property Type
                          </Label>
                          <Input
                            id="propertyType"
                            value={formData.propertyType}
                            onChange={handleChange}
                            placeholder="e.g. Detached house, Barn, Cottage..."
                            className="border-gray-200 focus:border-[#b8956a]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="message" className="text-[#2a2520] text-sm">
                            Anything else we should know?
                          </Label>
                          <Textarea
                            id="message"
                            rows={3}
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your property or any questions you have..."
                            className="border-gray-200 focus:border-[#b8956a]"
                          />
                        </div>
                        <div className="flex gap-3 mt-2">
                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setStep(1)}
                            className="flex-1 border-[#b8956a] text-[#b8956a] hover:bg-[#b8956a]/5"
                          >
                            Back
                          </Button>
                          <Button
                            type="submit"
                            className="flex-1 bg-[#b8956a] hover:bg-[#a07d54] text-white font-semibold"
                          >
                            Request Free Call
                          </Button>
                        </div>
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        {/* What Is Luxury Property Management */}
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative h-64 sm:h-80 lg:h-[450px] rounded-2xl overflow-hidden">
              <Image
                src="/images/gallery/living-area.jpeg"
                alt="Luxury managed property interior"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#b8956a]" />
                <span className="text-[#b8956a] text-sm tracking-widest uppercase">SNV Homes</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-6 text-balance">
                What Is Luxury Property Management?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                At SNV Homes, we provide a full service luxury short term letting solution for property owners
                across the UK. From creating standout listings and professional photography to managing bookings,
                guest communications, check ins, cleaning, and maintenance, we handle it all.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                As experienced hosts ourselves, we know what it takes to deliver a five star guest experience
                while maximising your rental income. Our hands-on, family run approach means your property is
                always in safe, professional hands, so you can enjoy the rewards without the day to day hassle.
              </p>
              <Button asChild className="bg-[#b8956a] hover:bg-[#a07d54] text-white font-semibold px-8">
                <Link href="/management-services">
                  Explore Management Services <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits checklist + CTA */}
        <section className="py-16 md:py-20 bg-[#f8f5f0]">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <div className="h-px w-12 bg-[#b8956a] mb-6" />
              <h2 className="font-serif text-3xl md:text-4xl font-light text-[#2a2520] mb-6 text-balance">
                Everything Included. Nothing To Worry About.
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our fully managed service covers every aspect of running your short term rental, giving you
                complete peace of mind.
              </p>
              <Button
                size="lg"
                className="bg-[#2a2520] hover:bg-[#b8956a] text-white font-semibold uppercase tracking-wider px-8"
                onClick={scrollToForm}
              >
                Book Your Free Evaluation
              </Button>
            </div>
            <div className="bg-white rounded-2xl border border-[#b8956a]/20 shadow-lg p-8">
              <ul className="space-y-4">
                {managementBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-[#b8956a] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-3 h-3 text-[#b8956a]" />
                    </div>
                    <span className="text-[#2a2520] leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Service Cards */}
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10 md:mb-14">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-8 bg-[#b8956a]" />
                <span className="text-[#b8956a] text-sm tracking-widest uppercase">Our Services</span>
                <div className="h-px w-8 bg-[#b8956a]" />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground">
                How We Manage Your Property
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {serviceCards.map(({ number, icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-[#f8f5f0] rounded-2xl p-8 border border-[#b8956a]/10 hover:border-[#b8956a]/40 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-serif text-3xl text-[#b8956a]/30 font-bold">{number}</span>
                    <div className="w-10 h-10 rounded-full bg-[#b8956a]/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#b8956a]" />
                    </div>
                  </div>
                  <h3 className="font-serif text-xl text-[#2a2520] mb-3">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 md:py-20 bg-[#f8f5f0]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10 md:mb-14">
              <h2 className="font-serif text-3xl md:text-4xl font-light text-[#2a2520]">
                Questions Property Owners Ask Us
              </h2>
            </div>
            <div className="space-y-8">
              {faqs.map(({ q, a }) => (
                <div key={q} className="grid lg:grid-cols-2 gap-5 lg:gap-8 items-start">
                  <div>
                    <div className="h-px w-10 bg-[#b8956a] mb-4" />
                    <h3 className="font-serif text-2xl text-[#2a2520]">{q}</h3>
                  </div>
                  <div className="bg-white rounded-xl border border-[#b8956a]/20 p-7 shadow-sm">
                    <p className="text-muted-foreground leading-relaxed">{a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Staging CTA */}
        <section className="py-16 md:py-20 bg-[#2a2520]">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#b8956a]" />
                <span className="text-[#b8956a] text-sm tracking-widest uppercase">Staging Services</span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-white mb-6 text-balance">
                Transform Your Property Into a High Performing Rental
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                If your property needs a refresh before listing, our professional staging service transforms
                spaces into stylish, guest-ready short term rentals in an affordable and hassle-free way. We
                handle furniture sourcing, interior styling, and photography to ensure your property stands out
                and commands premium rates.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-[#b8956a] hover:bg-[#a07d54] text-white font-semibold px-8">
                  <Link href="/staging-services">
                    Explore Staging Services <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-[#b8956a] text-[#b8956a] hover:bg-[#b8956a]/10 px-8"
                >
                  <Link href="/management-services">Management Services</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 sm:h-80 lg:h-[420px] rounded-2xl overflow-hidden">
              <Image
                src="/images/gallery/fireplace-lounge.jpeg"
                alt="Professionally staged luxury property"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-5 py-4 flex items-center gap-4">
                  <TrendingUp className="w-6 h-6 text-[#b8956a] shrink-0" />
                  <div>
                    <p className="text-white font-semibold text-sm">Higher nightly rates</p>
                    <p className="text-white/60 text-xs">
                      Professionally staged properties achieve more bookings at premium prices
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-10 md:mb-14">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="h-px w-8 bg-[#b8956a]" />
                <span className="text-[#b8956a] text-sm tracking-widest uppercase">Testimonials</span>
                <div className="h-px w-8 bg-[#b8956a]" />
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4">
                Hear From Our Property Owners
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                As property managers ourselves, we understand that trusting us with your property is a big
                decision. Here is what our clients say.
              </p>
            </div>
            <div className="max-w-2xl mx-auto">
              {testimonials.map(({ name, role, text, stars }) => (
                <div
                  key={name}
                  className="bg-[#f8f5f0] border border-[#b8956a]/20 rounded-2xl p-8 md:p-10"
                >
                  <div className="flex gap-1.5 mb-5">
                    {[...Array(stars)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#b8956a] text-[#b8956a]" />
                    ))}
                  </div>
                  <p className="text-[#2a2520] text-base md:text-lg leading-relaxed mb-8 italic">
                    &ldquo;{text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#b8956a] flex items-center justify-center shrink-0">
                      <Home className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#2a2520]">{name}</p>
                      <p className="text-muted-foreground text-sm">{role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-20 bg-[#b8956a]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <Shield className="w-12 h-12 text-white/80 mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-light text-white mb-4 text-balance">
              Ready to Unlock Your Property&apos;s Potential?
            </h2>
            <p className="text-white/80 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
              Book your free, no-obligation evaluation call today. Our team will walk you through exactly how
              much your property could earn and how we can make it happen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-[#2a2520] hover:bg-white/90 font-semibold px-10 uppercase tracking-wider"
                onClick={scrollToForm}
              >
                Get My Free Evaluation
              </Button>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
