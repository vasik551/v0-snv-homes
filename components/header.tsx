"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/booking-modal";
import { cn } from "@/lib/utils";

const leftNavLinks = [
  { href: "/about", label: "About Us" },
  { href: "/villas", label: "Accommodation" },
];

const letYourPropertyLinks = [
  { href: "/free-evaluation", label: "Free Evaluation Call" },
  { href: "/management-services", label: "Management Services" },
  { href: "/staging-services", label: "Staging Services" },
];

const rightNavLinks = [
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isLetDropdownOpen, setIsLetDropdownOpen] = useState(false);
  const [isMobileLetOpen, setIsMobileLetOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsLetDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-[#2a2520]/98 backdrop-blur-sm shadow-md"
          : "bg-[#2a2520]/60 backdrop-blur-sm"
      )}
    >
      <div className="w-full px-6 lg:px-8 xl:px-16 2xl:px-24">
        <div className="flex items-center justify-center h-16 lg:h-20 max-w-[1800px] mx-auto">
          {/* Left Navigation */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12 flex-1">
            {leftNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-white transition-colors text-[15px] whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}

            {/* Let Your Property Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLetDropdownOpen((v) => !v)}
                className="flex items-center gap-1 text-white/90 hover:text-white transition-colors text-[15px] whitespace-nowrap"
              >
                Let Your Property
                <ChevronDown
                  className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    isLetDropdownOpen && "rotate-180"
                  )}
                />
              </button>

              {isLetDropdownOpen && (
                <div className="absolute top-full left-0 mt-3 w-56 bg-[#2a2520] border border-[#b8956a]/40 rounded-lg shadow-xl overflow-hidden z-50">
                  {letYourPropertyLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsLetDropdownOpen(false)}
                      className="block px-5 py-3 text-white/90 hover:text-white hover:bg-[#b8956a]/20 transition-colors text-[14px] border-b border-white/5 last:border-0"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Center: Logo */}
          <Link 
            href="/" 
            className="flex items-center justify-center px-8 lg:px-12 xl:px-16"
          >
            <Image
              src="/images/snvlogo-removebg-preview.png"
              alt="SNV Homes"
              width={140}
              height={60}
              className="h-12 lg:h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Right Section: Right Nav + Book Now */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-12 flex-1 justify-end">
            {/* Right Navigation */}
            {rightNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-white transition-colors text-[15px] whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}

            {/* Book Now Button */}
            <Button
              onClick={() => setIsBookingOpen(true)}
              className="bg-[#c9a467] hover:bg-[#b8956a] text-white font-medium px-6 h-10 uppercase tracking-wider text-sm transition-all"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white ml-auto"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#2a2520]/98 backdrop-blur-md border-t border-white/10">
          <nav className="px-6 py-6 flex flex-col gap-1">
            <a
              href="tel:07956669634"
              className="flex items-center gap-3 text-white py-3 border-b border-white/10"
            >
              <div className="w-8 h-8 rounded-full bg-[#b8956a] flex items-center justify-center">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <span>07956 669634</span>
            </a>
            <a
              href="tel:07505731009"
              className="flex items-center gap-3 text-white py-3 border-b border-white/10"
            >
              <div className="w-8 h-8 rounded-full bg-[#b8956a] flex items-center justify-center">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <span>07505 731009</span>
            </a>
            
            {leftNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/90 py-3 border-b border-white/10"
              >
                {link.label}
              </Link>
            ))}

            {/* Let Your Property accordion */}
            <button
              onClick={() => setIsMobileLetOpen((v) => !v)}
              className="flex items-center justify-between w-full text-white/90 py-3 border-b border-white/10"
            >
              <span>Let Your Property</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform duration-200",
                  isMobileLetOpen && "rotate-180"
                )}
              />
            </button>
            {isMobileLetOpen && (
              <div className="pl-4 flex flex-col">
                {letYourPropertyLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => { setIsMobileMenuOpen(false); setIsMobileLetOpen(false); }}
                    className="text-white/70 hover:text-white py-2.5 border-b border-white/5 text-[14px]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            {rightNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/90 py-3 border-b border-white/10"
              >
                {link.label}
              </Link>
            ))}
            
            <div className="flex items-center gap-3 mt-4">
              <button className="flex-1 bg-[#b8956a] text-white py-2.5 rounded font-medium">
                EN
              </button>
              <Button
                onClick={() => {
                  setIsBookingOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="flex-1 bg-[#c9a467] hover:bg-[#b8956a] text-white font-medium uppercase"
              >
                Book Now
              </Button>
            </div>
          </nav>
        </div>
      )}

      {/* Booking Modal */}
      <BookingModal open={isBookingOpen} onOpenChange={setIsBookingOpen} />
    </header>
  );
}
