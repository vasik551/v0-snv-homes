import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { TbBrandTiktok } from "react-icons/tb";
import { Facebook } from "react-icons/fa"; // Import Facebook icon

export function Footer() {
  return (
    <footer className="bg-[#2a2520] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <Image
                src="/images/snvlogo-removebg-preview.png"
                alt="SNV Homes"
                width={120}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Exceptional serviced accommodation management, professional staging, and unforgettable guest experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/about", label: "About Us" },
                { href: "/villas", label: "Accommodation" },
                { href: "/management-services", label: "Management Services" },
                { href: "/staging-services", label: "Staging Services" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium">Contact</h4>
            <div className="space-y-3">
              <a
                href="tel:+447956669634"
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>07956 669634</span>
              </a>
              <a
                href="tel:+447505731009"
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>07505 731009</span>
              </a>
              <a
                href="mailto:info@snvhomes.co.uk"
                className="flex items-center gap-3 text-white/70 hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>snvhomes1@gmail.com</span>
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  London
                  <br />
                  UK
                </span>
              </div>
            </div>
          </div>

          {/* Social & Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/snv.homes?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@snv.homes?is_from_webapp=1&sender_device=pc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:text-white hover:border-white transition-colors"
              >
                <TbBrandTiktok className="w-5 h-5" />
              </a>
            </div>
            <p className="text-white/60 text-xs mt-4">
              Share your stay with #SNVHomes
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-xs">
            &copy; {new Date().getFullYear()} SNV Homes. All rights reserved.
          </p>
          <Link
            href="/privacy"
            className="text-white/60 hover:text-white text-xs transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
