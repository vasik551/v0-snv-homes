"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/booking-modal";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/villas", label: "Properties" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const letYourPropertyLinks = [
  { href: "/free-evaluation", label: "Free Evaluation Call" },
  { href: "/management-services", label: "Management Services" },
  { href: "/staging-services", label: "Staging Services" },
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

  const navLinkClass =
    "text-[15px] tracking-[0.02em] text-white/85 transition-colors hover:text-white whitespace-nowrap";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-white/10 bg-background/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-6 lg:h-20 lg:px-12">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/snvlogo-removebg-preview.png"
            alt="SNV Homes"
            width={150}
            height={64}
            className="h-10 w-auto object-contain lg:h-12"
            priority
          />
        </Link>

        {/* Center navigation */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}

          {/* Let Your Property dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsLetDropdownOpen((v) => !v)}
              className={cn(navLinkClass, "flex items-center gap-1")}
            >
              Let Your Property
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", isLetDropdownOpen && "rotate-180")}
              />
            </button>
            {isLetDropdownOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-3 w-60 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-popover/95 shadow-xl backdrop-blur-md">
                {letYourPropertyLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsLetDropdownOpen(false)}
                    className="block border-b border-white/5 px-5 py-3 text-[14px] text-white/85 transition-colors last:border-0 hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Book a Stay + mobile toggle */}
        <div className="flex items-center gap-3">
          <Button
            onClick={() => setIsBookingOpen(true)}
            className="hidden h-10 rounded-full px-6 text-sm font-medium lg:inline-flex"
          >
            Book a Stay
          </Button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="border-t border-white/10 bg-background/95 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1 px-6 py-6">
            <a
              href="tel:07505731009"
              className="flex items-center gap-3 border-b border-white/10 py-3 text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Phone className="h-4 w-4" />
              </span>
              <span>07505 731009</span>
            </a>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="border-b border-white/10 py-3 text-white/85"
              >
                {link.label}
              </Link>
            ))}

            <button
              onClick={() => setIsMobileLetOpen((v) => !v)}
              className="flex w-full items-center justify-between border-b border-white/10 py-3 text-white/85"
            >
              <span>Let Your Property</span>
              <ChevronDown
                className={cn("h-4 w-4 transition-transform", isMobileLetOpen && "rotate-180")}
              />
            </button>
            {isMobileLetOpen && (
              <div className="flex flex-col pl-4">
                {letYourPropertyLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsMobileLetOpen(false);
                    }}
                    className="border-b border-white/5 py-2.5 text-[14px] text-white/70 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            <Button
              onClick={() => {
                setIsBookingOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="mt-4 h-11 rounded-full text-sm font-medium"
            >
              Book a Stay
            </Button>
          </nav>
        </div>
      )}

      <BookingModal open={isBookingOpen} onOpenChange={setIsBookingOpen} />
    </header>
  );
}
