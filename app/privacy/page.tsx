import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Privacy Policy | SNV Homes",
  description:
    "Learn about how SNV Homes collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d]">
          <div className="absolute inset-0 bg-[url('/images/amenities/outside.jpg')] bg-cover bg-center opacity-20" />
          <div className="relative z-10 text-center px-4">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Your privacy is important to us
            </p>
          </div>
        </section>

        {/* Privacy Content */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground mb-8">
                Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>

              <div className="space-y-8">
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    1. Information We Collect
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We may collect personal information you provide directly when you:
                  </p>
                  <ul className="space-y-2 text-muted-foreground mb-4">
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Make a booking or reservation</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Contact us via forms or email</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Subscribe to newsletters or updates</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Use any interactive features</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Types of information we may collect include:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Contact details: Name, email address, phone number</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Booking details: Property booked, dates, payment information</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Technical data: IP address, browser type, device information, pages visited</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Cookies and similar technologies to personalize your experience and track usage</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    2. How We Use Your Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use personal data to:
                  </p>
                  <ul className="space-y-2 text-muted-foreground mb-4">
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Provide and improve our services</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Process bookings and payments</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Communicate with you about your bookings or inquiries</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Send promotional or newsletter emails (if consented)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Monitor and analyse usage to improve the Website</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Comply with legal obligations</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    We may also share data with trusted third parties such as reservation systems, payment providers, or partners when necessary to complete your requests or services.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    3. Third-Party Services
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We may share your data with trusted third parties who support our services, such as:
                  </p>
                  <ul className="space-y-2 text-muted-foreground mb-4">
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Reservation platforms</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Payment processors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Analytics providers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Hosting and security partners</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    These third parties may collect, store, or use your information according to their own privacy practices. We recommend reviewing their privacy policies before interacting with their services.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    4. Cookies & Tracking
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use cookies and similar technologies to:
                  </p>
                  <ul className="space-y-2 text-muted-foreground mb-4">
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Recognize you as a returning visitor</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Improve user experience</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Analyse site performance and traffic patterns</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    You can choose to disable cookies through your browser settings, but this may affect some functionality of the Website.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    5. Data Security
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement reasonable safeguards to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of internet data transmission is completely secure.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    6. Retention of Data
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We will retain your personal information only as long as necessary to fulfil the purposes outlined in this policy or as required by applicable laws. Data related to bookings or financial transactions may be retained for legal, tax, or audit purposes.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    7. Your Rights
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Depending on your location, you may have the right to:
                  </p>
                  <ul className="space-y-2 text-muted-foreground mb-4">
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Access the personal data we hold about you</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Request correction or deletion of your data</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Restrict or object to processing</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Withdraw consent where previously given</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[#b8956a] mt-1">•</span>
                      <span>Request portability of your data</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    To exercise these rights, please contact us using the information below.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    8. Children's Privacy
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our services are not directed to children under the age of 13, and we do not knowingly collect personal information from children. If we learn that personal data has been collected from a child under 13, we will take steps to remove that information.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    9. Changes to This Policy
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-foreground mb-4">
                    10. Contact Us
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    If you have questions about this Privacy Policy or wish to exercise your rights, you can contact us:
                  </p>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <p className="text-foreground font-medium mb-2">SNV Homes</p>
                    <p className="text-muted-foreground">Email: snvhomes1@gmail.com </p>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
