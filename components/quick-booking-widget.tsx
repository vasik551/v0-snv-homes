"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Users, PoundSterling, Info } from "lucide-react";
import { CalendarDatePicker } from "@/components/calendar-date-picker";
import { isDateUnavailable, hasUnavailableDatesInRange } from "@/lib/unavailable-dates";
import { calculatePrice } from "@/lib/pricing";

interface QuickBookingWidgetProps {
  onBookingClick: (data: { checkIn: string; checkOut: string; guests: string; pricing?: { price: number; label: string; description: string } | null }) => void;
}

export function QuickBookingWidget({ onBookingClick }: QuickBookingWidgetProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  const pricing = calculatePrice(checkIn, checkOut);

  const handleCheckInChange = (value: string) => {
    // Check if check-in date is unavailable
    if (isDateUnavailable(value)) {
      alert("This check-in date is unavailable. Please select another date.");
      return;
    }

    setCheckIn(value);
    
    // Auto-calculate minimum checkout date (2 nights later)
    if (value) {
      const checkInDate = new Date(value);
      const minCheckOutDate = new Date(checkInDate);
      minCheckOutDate.setDate(minCheckOutDate.getDate() + 2);
      const minCheckOutStr = minCheckOutDate.toISOString().split('T')[0];
      
      // If current checkout is before minimum or empty, set to minimum
      if (!checkOut || checkOut < minCheckOutStr) {
        setCheckOut(minCheckOutStr);
      }
    }
  };

  const handleCheckOutChange = (value: string) => {
    // Check if checkout date is unavailable
    if (isDateUnavailable(value)) {
      alert("This check-out date is unavailable. Please select another date.");
      return;
    }

    // Check if any date in the range is unavailable
    if (checkIn && hasUnavailableDatesInRange(checkIn, value)) {
      alert("Your selected dates include unavailable dates. Please choose different dates.");
      return;
    }

    setCheckOut(value);
  };

  const getMinCheckOutDate = () => {
    if (!checkIn) return "";
    const checkInDate = new Date(checkIn);
    const minCheckOutDate = new Date(checkInDate);
    minCheckOutDate.setDate(minCheckOutDate.getDate() + 2);
    return minCheckOutDate.toISOString().split('T')[0];
  };

  const handleEnquire = () => {
    onBookingClick({ checkIn, checkOut, guests, pricing });
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg border-2 border-[#b8956a]">
      <h3 className="font-serif text-2xl text-foreground mb-6 text-center">
        Check Availability
      </h3>
      
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {/* Check-in Date */}
        <div className="space-y-2">
          <Label htmlFor="widget-checkIn" className="text-sm font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#b8956a]" />
            Check-in
          </Label>
          <CalendarDatePicker
            id="widget-checkIn"
            value={checkIn}
            onChange={handleCheckInChange}
            min={new Date().toISOString().split('T')[0]}
            className="border-2 border-[#b8956a]/30 hover:border-[#b8956a]"
            placeholder="Select date"
          />
        </div>

        {/* Check-out Date */}
        <div className="space-y-2">
          <Label htmlFor="widget-checkOut" className="text-sm font-medium flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#b8956a]" />
            Check-out
          </Label>
          <CalendarDatePicker
            id="widget-checkOut"
            value={checkOut}
            onChange={handleCheckOutChange}
            min={getMinCheckOutDate()}
            disabled={!checkIn}
            className="border-2 border-[#b8956a]/30 hover:border-[#b8956a] disabled:opacity-50"
            placeholder="Select date"
          />
        </div>

        {/* Number of Guests */}
        <div className="space-y-2">
          <Label htmlFor="widget-guests" className="text-sm font-medium flex items-center gap-2">
            <Users className="w-4 h-4 text-[#b8956a]" />
            Guests
          </Label>
          <Select value={guests} onValueChange={setGuests}>
            <SelectTrigger className="border-2 border-[#b8956a]/30 focus:border-[#b8956a]">
              <SelectValue placeholder="Select guests" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} {num === 1 ? "Guest" : "Guests"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Price Display */}
      {checkIn && checkOut && (
        <div className="mb-4">
          {pricing ? (
            <div className="flex items-center justify-between bg-black rounded-lg px-5 py-4 border-2 border-[#b8956a]">
              <div>
                <p className="text-[#b8956a] text-sm font-medium uppercase tracking-wider">
                  {pricing.label}
                </p>
                <p className="text-white/70 text-xs">{pricing.description}</p>
              </div>
              <div className="text-right">
                <p className="text-[#b8956a] font-serif text-3xl font-semibold">
                  £{pricing.price.toLocaleString()}
                </p>
                <p className="text-white/50 text-xs">total</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 bg-black/5 rounded-lg px-4 py-3 border border-[#b8956a]/30">
              <Info className="w-4 h-4 text-[#b8956a] shrink-0" />
              <p className="text-sm text-muted-foreground">
                Please enquire for pricing on your selected dates.
              </p>
            </div>
          )}
        </div>
      )}

      <Button
        onClick={handleEnquire}
        size="lg"
        className="w-full bg-[#b8956a] text-white hover:bg-[#a07d54] font-semibold"
      >
        Enquire Today
      </Button>
    </div>
  );
}
