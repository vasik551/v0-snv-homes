"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getUnavailableDates, isDateUnavailable } from "@/lib/unavailable-dates";

interface CalendarDatePickerProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  placeholder?: string;
}

export function CalendarDatePicker({
  id,
  value,
  onChange,
  min,
  disabled,
  className,
  placeholder = "Select date",
}: CalendarDatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const selectedDate = value ? new Date(value) : undefined;
  const minDate = min ? new Date(min) : undefined;

  const unavailableDates = React.useMemo(() => {
    return getUnavailableDates().map(dateStr => new Date(dateStr));
  }, []);

  const handleSelect = (date: Date | undefined) => {
    if (!date) return;
    
    const dateStr = format(date, "yyyy-MM-dd");
    
    if (isDateUnavailable(dateStr)) {
      alert("This date is unavailable. Please select another date.");
      return;
    }
    
    onChange(dateStr);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id={id}
          variant="outline"
          disabled={disabled}
          className={cn(
            "w-full justify-start text-left font-normal",
            !value && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {value ? format(new Date(value), "PPP") : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-popover text-popover-foreground border border-white/10" align="start">
        <style>{`
          .unavailable-date {
            position: relative;
            color: var(--muted-foreground) !important;
            opacity: 0.4;
          }
          .unavailable-date::after {
            content: '';
            position: absolute;
            left: 10%;
            right: 10%;
            top: 50%;
            height: 2px;
            background-color: var(--gold);
            transform: translateY(-50%);
          }
          .unavailable-date:hover {
            background-color: transparent !important;
            cursor: not-allowed;
          }
          [data-selected-single="true"],
          [data-range-start="true"],
          [data-range-end="true"] {
            background-color: var(--gold) !important;
            color: var(--background) !important;
          }
        `}</style>
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={handleSelect}
          disabled={(date) => {
            // Disable dates before min date
            if (minDate && date < minDate) return true;
            
            // Disable unavailable dates
            const dateStr = format(date, "yyyy-MM-dd");
            return isDateUnavailable(dateStr);
          }}
          modifiers={{
            unavailable: unavailableDates,
          }}
          modifiersClassNames={{
            unavailable: "unavailable-date",
          }}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  );
}
