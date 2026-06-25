"use client";

import React from "react"

import { Input } from "@/components/ui/input";
import { getUnavailableDates } from "@/lib/unavailable-dates";
import { useEffect, useRef } from "react";

interface DatePickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export function DatePickerWithUnavailable({
  id,
  value,
  onChange,
  min,
  disabled,
  required,
  className,
}: DatePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Add styles for unavailable dates
    const style = document.createElement('style');
    style.id = 'unavailable-dates-style';
    
    const unavailableDates = getUnavailableDates();
    const dateSelectors = unavailableDates.map(date => {
      // Convert YYYY-MM-DD to CSS attribute selector
      return `input[type="date"]::-webkit-calendar-picker-indicator + div[data-date="${date}"]`;
    });

    style.textContent = `
      /* Style for unavailable dates in date picker */
      ${dateSelectors.map(selector => `
        ${selector} {
          position: relative;
          text-decoration: line-through;
          text-decoration-color: #b8956a;
          text-decoration-thickness: 2px;
          color: #999 !important;
          pointer-events: none;
        }
      `).join('\n')}
    `;

    // Only add if not already present
    if (!document.getElementById('unavailable-dates-style')) {
      document.head.appendChild(style);
    }

    return () => {
      const existingStyle = document.getElementById('unavailable-dates-style');
      if (existingStyle) {
        existingStyle.remove();
      }
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value;
    const unavailableDates = getUnavailableDates();
    
    // Check if selected date is unavailable
    if (unavailableDates.includes(selectedDate)) {
      alert("This date is unavailable. Please select another date.");
      return;
    }
    
    onChange(selectedDate);
  };

  return (
    <Input
      ref={inputRef}
      id={id}
      type="date"
      value={value}
      onChange={handleChange}
      min={min}
      disabled={disabled}
      required={required}
      className={className}
      style={{
        colorScheme: 'light',
      }}
    />
  );
}
