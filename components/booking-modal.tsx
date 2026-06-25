"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BookingForm } from "./booking-form";

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  };
  pricing?: { price: number; label: string; description: string } | null;
}

export function BookingModal({ open, onOpenChange, initialData, pricing }: BookingModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto bg-black border-4 border-[#b8956a]">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl font-light text-[#b8956a]">
            Book Your Stay
          </DialogTitle>
          <DialogDescription className="text-white/80">
            Fill out the form below and we&apos;ll get back to you within 24
            hours.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6">
          <BookingForm initialData={initialData} pricing={pricing} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
