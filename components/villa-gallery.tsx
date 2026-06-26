"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const featuredImages = [
  { src: "/images/gallery/pool.jpeg", alt: "Indoor Heated Pool" },
  { src: "/images/gallery/gamesroom.jpeg", alt: "Games Room" },
  { src: "/images/gallery/minibar.jpeg", alt: "Mini Bar" },
  { src: "/images/gallery/garden-exterior.jpg", alt: "Garden & Exterior" },
  { src: "/images/gallery/bedrooms.jpeg", alt: "Bedrooms" },
  { src: "/images/gallery/fireplace.jpeg", alt: "Living Room with Fireplace" },
];

const additionalImages = [
  { src: "/images/gallery/bedroom-1.jpeg", alt: "Bedroom with Skylight" },
  { src: "/images/gallery/dining-room.jpeg", alt: "Dining Room" },
  { src: "/images/gallery/bedroom-detail.jpeg", alt: "Bedroom Detail" },
  { src: "/images/gallery/living-area.jpeg", alt: "Living Area with Mezzanine" },
  { src: "/images/gallery/fireplace-lounge.jpeg", alt: "Fireplace Lounge" },
  { src: "/images/gallery/twin-bedroom.jpeg", alt: "Twin Bedroom" },
  { src: "/images/gallery/pool-area.jpeg", alt: "Pool Area" },
  { src: "/images/gallery/full-pool.jpeg", alt: "Full Pool View" },
  { src: "/images/gallery/family-bedroom.jpeg", alt: "Family Bedroom with Cot" },
  { src: "/images/gallery/clock-detail.jpeg", alt: "Architectural Detail" },
  { src: "/images/gallery/exterior-garden.jpg", alt: "Exterior Gardens" },
  { src: "/images/gallery/bar-detail.jpeg", alt: "Bar Details" },
  { src: "/images/gallery/bedroom-artwork.jpeg", alt: "Bedroom with Artwork" },
  { src: "/images/gallery/bar-corner.jpeg", alt: "Bar Corner" },
  { src: "/images/gallery/bedroom-sofa.jpeg", alt: "Bedroom with Sofa" },
];

export function VillaGallery() {
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const allImages = [...featuredImages, ...additionalImages];
  const visibleImages = showAll ? allImages : featuredImages;

  const openLightbox = (index: number) => {
    const adjustedIndex = showAll ? index : index;
    setSelectedImage(adjustedIndex);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? allImages.length - 1 : selectedImage - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === allImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <>
      <div className="mb-16">
        <h3 className="font-display text-2xl font-medium text-foreground mb-8 text-center">
          Gallery
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {visibleImages.map((image, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 group cursor-pointer"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
        <div className="text-center mt-6">
          <Button
            onClick={() => setShowAll(!showAll)}
            variant="outline"
            className="rounded-full border-gold/40 text-gold hover:bg-gold/10 hover:text-gold"
          >
            {showAll ? (
              <>
                Show Less <ChevronUp className="ml-2 w-4 h-4" />
              </>
            ) : (
              <>
                View More Photos <ChevronDown className="ml-2 w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gold transition-colors z-50"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-2 md:left-4 text-white hover:text-gold transition-colors z-50"
          >
            <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-7xl max-h-[95vh] w-full h-full flex items-center justify-center px-12 md:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full">
              <Image
                src={allImages[selectedImage].src || "/placeholder.svg"}
                alt={allImages[selectedImage].alt}
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-2 md:right-4 text-white hover:text-gold transition-colors z-50"
          >
            <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {selectedImage + 1} / {allImages.length}
          </div>
        </div>
      )}
    </>
  );
}
