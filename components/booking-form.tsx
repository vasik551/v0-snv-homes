"use client";

import React from "react"

import { useState } from "react";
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
import { CheckCircle } from "lucide-react";
import { CalendarDatePicker } from "@/components/calendar-date-picker";
import { isDateUnavailable, hasUnavailableDatesInRange } from "@/lib/unavailable-dates";
import { calculatePrice } from "@/lib/pricing";

interface BookingFormProps {
  initialData?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  };
  pricing?: { price: number; label: string; description: string } | null;
}

export function BookingForm({ initialData, pricing }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    villa: "Clamp Farm Pool Barn",
    checkIn: initialData?.checkIn || "",
    checkOut: initialData?.checkOut || "",
    guests: initialData?.guests || "",
    occasion: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    
    // If check-in date is being changed, calculate minimum check-out date (2 nights later)
    if (id === "checkIn" && value) {
      // Check if check-in date is unavailable
      if (isDateUnavailable(value)) {
        alert("This check-in date is unavailable. Please select another date.");
        return;
      }

      const checkInDate = new Date(value);
      const minCheckOutDate = new Date(checkInDate);
      minCheckOutDate.setDate(minCheckOutDate.getDate() + 2);
      
      // Format the date as YYYY-MM-DD for the input
      const minCheckOutStr = minCheckOutDate.toISOString().split('T')[0];
      
      // If current checkout is before minimum, reset it to the minimum
      if (formData.checkOut && formData.checkOut < minCheckOutStr) {
        setFormData((prev) => ({ ...prev, [id]: value, checkOut: minCheckOutStr }));
        return;
      }
    }
    
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleDateChange = (field: string, value: string) => {
    if (field === "checkIn" && value) {
      // Check if check-in date is unavailable
      if (isDateUnavailable(value)) {
        alert("This check-in date is unavailable. Please select another date.");
        return;
      }

      const checkInDate = new Date(value);
      const minCheckOutDate = new Date(checkInDate);
      minCheckOutDate.setDate(minCheckOutDate.getDate() + 2);
      const minCheckOutStr = minCheckOutDate.toISOString().split('T')[0];
      
      if (formData.checkOut && formData.checkOut < minCheckOutStr) {
        setFormData((prev) => ({ ...prev, checkIn: value, checkOut: minCheckOutStr }));
        return;
      }
    }

    if (field === "checkOut" && value && formData.checkIn) {
      // Check if checkout date is unavailable
      if (isDateUnavailable(value)) {
        alert("This check-out date is unavailable. Please select another date.");
        return;
      }

      // Check if any date in the range is unavailable
      if (hasUnavailableDatesInRange(formData.checkIn, value)) {
        alert("Your selected dates include unavailable dates. Please choose different dates.");
        return;
      }
    }
    
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Compute live pricing from current form dates, fallback to prop if no dates yet
  const livePricing = formData.checkIn && formData.checkOut
    ? calculatePrice(formData.checkIn, formData.checkOut)
    : pricing ?? null;

  // Calculate minimum checkout date (check-in + 2 nights)
  const getMinCheckOutDate = () => {
    if (!formData.checkIn) return "";
    const checkInDate = new Date(formData.checkIn);
    const minCheckOutDate = new Date(checkInDate);
    minCheckOutDate.setDate(minCheckOutDate.getDate() + 2);
    return minCheckOutDate.toISOString().split('T')[0];
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Build price line for WhatsApp message
    const priceSection = livePricing
      ? `\n💰 *Estimated Price*\n${livePricing.label} (${livePricing.description}): £${livePricing.price.toLocaleString()}`
      : "";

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
Occasion: ${formData.occasion || "None"}${priceSection}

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

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
          <CheckCircle className="w-8 h-8 text-gold" />
        </div>
        <h3 className="font-display text-2xl text-foreground mb-2">
          Thank You!
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Your booking request has been received. Our team will contact you
          shortly to confirm your reservation.
        </p>
        <Button
          onClick={() => setIsSubmitted(false)}
          className="mt-6 rounded-full px-7"
        >
          Send Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Estimated Price Banner */}
      {formData.checkIn && formData.checkOut && (
        <div className="flex items-center justify-between border border-gold/40 rounded-2xl px-5 py-4 bg-gold/10">
          {livePricing ? (
            <>
              <div>
                <p className="text-gold text-xs font-semibold uppercase tracking-[0.18em] mb-0.5">
                  Estimated Price
                </p>
                <p className="text-foreground font-medium">{livePricing.label}</p>
                <p className="text-muted-foreground text-xs">{livePricing.description}</p>
              </div>
              <div className="text-right">
                <p className="text-gold font-display text-4xl font-medium leading-none">
                  £{livePricing.price.toLocaleString()}
                </p>
                <p className="text-muted-foreground text-xs mt-1">total stay</p>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground text-sm">
              Please enquire for pricing on your selected dates.
            </p>
          )}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="firstName" className="text-foreground">First Name *</Label>
          <Input
            id="firstName"
            required
            placeholder="John"
            value={formData.firstName}
            onChange={handleInputChange}
            className="bg-input text-foreground border border-white/10 focus:border-gold focus:ring-gold"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName" className="text-foreground">Last Name *</Label>
          <Input
            id="lastName"
            required
            placeholder="Doe"
            value={formData.lastName}
            onChange={handleInputChange}
            className="bg-input text-foreground border border-white/10 focus:border-gold focus:ring-gold"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground">Email *</Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="john@example.com"
            value={formData.email}
            onChange={handleInputChange}
            className="bg-input text-foreground border border-white/10 focus:border-gold focus:ring-gold"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone" className="text-foreground">Phone</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+44"
            value={formData.phone}
            onChange={handleInputChange}
            className="bg-input text-foreground border border-white/10 focus:border-gold focus:ring-gold"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="villa" className="text-foreground">Property</Label>
        <div className="bg-card text-foreground border border-white/10 rounded-md px-3 py-2 font-medium">
          Clamp Farm Pool Barn
        </div>
        <input type="hidden" name="villa" value="Clamp Farm Pool Barn" />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="checkIn" className="text-foreground">Check-in Date *</Label>
          <CalendarDatePicker
            id="checkIn"
            required
            value={formData.checkIn}
            onChange={(value) => handleDateChange("checkIn", value)}
            className="bg-input text-foreground border border-white/10 hover:bg-card hover:text-foreground"
            placeholder="Select check-in date"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="checkOut" className="text-foreground">Check-out Date *</Label>
          <CalendarDatePicker
            id="checkOut"
            required
            value={formData.checkOut}
            onChange={(value) => handleDateChange("checkOut", value)}
            min={getMinCheckOutDate()}
            disabled={!formData.checkIn}
            className="bg-input text-foreground border border-white/10 hover:bg-card hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed"
            placeholder="Select check-out date"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="guests" className="text-foreground">Number of Guests *</Label>
          <Select
            value={formData.guests}
            onValueChange={(value) => handleSelectChange("guests", value)}
          >
            <SelectTrigger className="bg-input text-foreground border border-white/10">
              <SelectValue placeholder="Select guests" />
            </SelectTrigger>
            <SelectContent className="bg-popover text-popover-foreground border border-white/10">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? "Guest" : "Guests"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="occasion" className="text-foreground">Special Occasion</Label>
          <Select
            value={formData.occasion}
            onValueChange={(value) => handleSelectChange("occasion", value)}
          >
            <SelectTrigger className="bg-input text-foreground border border-white/10">
              <SelectValue placeholder="Select occasion" />
            </SelectTrigger>
            <SelectContent className="bg-popover text-popover-foreground border border-white/10">
              <SelectItem value="None">None</SelectItem>
              <SelectItem value="Anniversary">Anniversary</SelectItem>
              <SelectItem value="Birthday">Birthday</SelectItem>
              <SelectItem value="Honeymoon">Honeymoon</SelectItem>
              <SelectItem value="Proposal">Proposal</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="text-foreground">Additional Requests</Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Tell us about any special requirements, dietary needs, or requests..."
          value={formData.message}
          onChange={handleInputChange}
          className="bg-input text-foreground border border-white/10 focus:border-gold focus:ring-gold"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full rounded-full font-semibold"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Booking Request"}
      </Button>

      <p className="text-xs text-muted-foreground text-center">
        By submitting this form, you agree to our privacy policy. We&apos;ll
        respond within 24 hours.
      </p>
    </form>
  );
}
