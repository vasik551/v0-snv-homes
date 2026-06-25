"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const amenities = [
  {
    image: "/images/amenities/gamesroom-new.jpeg",
    title: "Pool Table & Games Area",
    description: "A central social space with generous seating, bringing generations together for relaxed entertainment.",
  },
  {
    image: "/images/amenities/pool-new.jpeg",
    title: "Private Indoor Heated Pool",
    description: "Enjoy year-round swimming in a dedicated pool room, perfect for all ages and weather.",
  },
  {
    image: "/images/amenities/minibar-new.jpeg",
    title: "Stylish Mini Bar & Darts",
    description: "Enjoy a drink and play some darts after a swim, in the Mini Bar room attached to the Swimming Pool.",
  },
  {
    image: "/images/amenities/bedrooms-new.jpeg",
    title: "Seven Spacious Bedrooms",
    description: "Comfortable, well-proportioned bedrooms with ample suitcase storage, ideal for longer stays and larger family groups.",
  },
  {
    image: "/images/amenities/annex-new.jpeg",
    title: "Self-Contained Private Annex",
    description: "Separate living with kitchen, bathroom, and bedrooms, ideal for friends and family reunions.",
  },
  {
    image: "/images/amenities/fireplace-new.jpeg",
    title: "Log Fireplace & TV Lounge",
    description: "Cosy living area perfect for evenings in, films, and winding down after busy days.",
  },
  {
    image: "/images/amenities/garden-new.jpg",
    title: "Expansive Private Garden",
    description: "A large, well-kept green space surrounded by mature hedging for total privacy and outdoor play.",
  },
  {
    image: "/images/amenities/bathrooms-new.jpg",
    title: "4 Bathrooms + Wet Room",
    description: "2 Featuring bath tubs and 2 showers, thoughtfully spaced around the main barn and annex",
  },
  {
    image: "/images/amenities/kitchen-new.jpeg",
    title: "Country Kitchen",
    description: "A welcoming kitchen designed for shared meals, group cooking, and memorable family gatherings.",
  },
  {
    image: "/images/amenities/countryparking.jpg",
    title: "Peaceful Countryside Location & Ample Parking",
    description: "Set in the Suffolk countryside, offering calm surroundings just minutes from historic Ipswich. Featuring your own private courtyard and parking space for 4+ cars.",
  },
];

export function AmenitiesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % amenities.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToPrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + amenities.length) % amenities.length);
  };

  const goToNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % amenities.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  const currentAmenity = amenities[currentIndex];

  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-3">
             Breathtaking Amenities
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-medium text-foreground mb-6">
            Unparalleled Comfort At An Affordable Price
          </h2>
          
        </div>

        {/* Luxury Slideshow */}
        <div className="max-w-6xl mx-auto">
          <div className="relative group">
            {/* Main Image */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={currentAmenity.image || "/placeholder.svg"}
                alt={currentAmenity.title}
                fill
                className="object-cover transition-opacity duration-700"
                priority
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
                <div className="max-w-3xl">
                  <h3 className="font-display text-3xl md:text-4xl font-medium mb-4 text-balance">
                    {currentAmenity.title}
                  </h3>
                  <p className="text-base md:text-lg text-white/90 leading-relaxed text-pretty">
                    {currentAmenity.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card/80 backdrop-blur border border-white/10 hover:bg-card text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card/80 backdrop-blur border border-white/10 hover:bg-card text-foreground opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {amenities.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? "w-8 h-2 bg-gold"
                    : "w-2 h-2 bg-border hover:bg-gold/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Counter */}
          <div className="text-center mt-4">
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {amenities.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
