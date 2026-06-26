"use client";

import React from "react"

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Phone, Mail, MapPin, CheckCircle, Instagram } from "lucide-react";
import { TbBrandTiktok } from "react-icons/tb";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    villa: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    occasion: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format the booking details for WhatsApp
    const message = `
🏡 *NEW BOOKING REQUEST*
━━━━━━━━━━━━━━━━━━━━

👤 *Guest Information*
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}

🏠 *Booking Details*
Property: ${formData.villa || "Not selected"}
Check-in: ${formData.checkIn}
Check-out: ${formData.checkOut}
Guests: ${formData.guests || "Not specified"}
Occasion: ${formData.occasion || "None"}

💬 *Additional Requests*
${formData.message || "No additional requests"}

━━━━━━━━━━━━━━━━━━━━
📅 Booking submitted on ${new Date().toLocaleDateString()}
    `.trim();

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Open WhatsApp with the pre-filled message to the specific number
    window.open(`https://wa.me/447505731009?text=${encodedMessage}`, "_blank");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="/images/villa-interior.jpg"
              alt="Contact Forest Lux"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">
              Get in Touch
            </p>
            <h1 className="font-display text-5xl md:text-6xl font-medium mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Submit Your Booking Request Below     
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="font-display text-3xl font-medium text-foreground mb-6">
                    Contact Information
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Have questions about our retreats or need help planning your stay? Our team is ready to assist you.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <a href="tel:+447956669634" className="text-muted-foreground hover:text-foreground transition-colors block">
                        07956 669634
                      </a>
                      <a href="tel:+447505731009" className="text-muted-foreground hover:text-foreground transition-colors block">
                        07505 731009
                      </a>
                    </div>
                  </div>

                  <a
                    href="mailto:info@snvhomes.co.uk"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">
                        snvhomes1@gmail.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-muted-foreground">
                        Wenlock Road
                        <br />
                        London, United Kingdom
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    
                    <div>
                      
                      
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <h3 className="font-display text-xl font-medium text-foreground mb-4">
                    Follow Us
                  </h3>
                  <div className="flex gap-4">
                    <a
                      href="https://www.instagram.com/snv.homes?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold transition-colors"
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a
                      href="https://www.tiktok.com/@snv.homes?is_from_webapp=1&sender_device=pc"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="TikTok"
                      className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold transition-colors"
                    >
                      <TbBrandTiktok className="w-6 h-6" />
                    </a>
                  </div>
                  <p className="text-muted-foreground text-sm mt-3">
                    Share your stay with #SNVHomes
                  </p>
                </div>
              </div>

              {/* Booking Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-8 border border-white/10">
                  <h2 className="font-display text-3xl font-medium text-foreground mb-2">
                    Book Your Stay
                  </h2>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and we&apos;ll get back to you within 24
                    hours.
                  </p>

                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-gold" />
                      </div>
                      <h3 className="font-display text-2xl text-foreground mb-2">
                        Thank You!
                      </h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        Your booking request has been received. Our team will
                        contact you shortly to confirm your reservation.
                      </p>
                      <Button
                        onClick={() => setIsSubmitted(false)}
                        variant="outline"
                        className="mt-6 rounded-full px-7"
                      >
                        Send Another Request
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            required
                            placeholder="John"
                            value={formData.firstName}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            required
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+44"
                            value={formData.phone}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="villa">Preferred Villa</Label>
                        <Select
                          value={formData.villa}
                          onValueChange={(value) => handleSelectChange("villa", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select a villa" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Clamp Farm Pool Barn">
                              Clamp Farm Pool Barn
                            </SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="checkIn">Check-in Date *</Label>
                          <Input
                            id="checkIn"
                            type="date"
                            required
                            className="[color-scheme:dark]"
                            value={formData.checkIn}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="checkOut">Check-out Date *</Label>
                          <Input
                            id="checkOut"
                            type="date"
                            required
                            className="[color-scheme:dark]"
                            value={formData.checkOut}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="guests">Number of Guests *</Label>
                          <Select
                            value={formData.guests}
                            onValueChange={(value) => handleSelectChange("guests", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select guests" />
                            </SelectTrigger>
                            <SelectContent>
                              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                                <SelectItem key={num} value={num.toString()}>
                                  {num} {num === 1 ? "Guest" : "Guests"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="occasion">Special Occasion</Label>
                          <Select
                            value={formData.occasion}
                            onValueChange={(value) => handleSelectChange("occasion", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select occasion" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="None">None</SelectItem>
                              <SelectItem value="Anniversary">
                                Anniversary
                              </SelectItem>
                              <SelectItem value="Birthday">Birthday</SelectItem>
                              <SelectItem value="Honeymoon">Honeymoon</SelectItem>
                              <SelectItem value="Proposal">Proposal</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Additional Requests</Label>
                        <Textarea
                          id="message"
                          rows={4}
                          placeholder="Tell us about any special requirements, dietary needs, or requests..."
                          value={formData.message}
                          onChange={handleInputChange}
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full rounded-full"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Sending..." : "Send Booking Request"}
                      </Button>

                      <p className="text-xs text-muted-foreground text-center">
                        By submitting this form, you agree to our privacy policy.
                        We&apos;ll respond within 24 hours.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        
      </main>
      <Footer />
    </>
  );
}
