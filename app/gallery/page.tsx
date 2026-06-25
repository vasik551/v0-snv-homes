"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All" },
  { id: "villas", label: "Villas" },
  { id: "interiors", label: "Interiors" },
  { id: "spa", label: "Spa & Wellness" },
  { id: "nature", label: "Nature" },
];

const galleryImages = [
  {
    src: "/images/hero-villa.jpg",
    alt: "Forest Lux Villa Exterior",
    category: "villas",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/villa-interior.jpg",
    alt: "Villa Living Room with Panoramic Windows",
    category: "interiors",
    span: "col-span-1",
  },
  {
    src: "/images/bedroom.jpg",
    alt: "Luxury Bedroom Suite",
    category: "interiors",
    span: "col-span-1",
  },
  {
    src: "/images/spa-sauna.jpg",
    alt: "Finnish Sauna",
    category: "spa",
    span: "col-span-1",
  },
  {
    src: "/images/romance-villa.jpg",
    alt: "Romance Villa Interior",
    category: "villas",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/forest-path.jpg",
    alt: "Forest Walking Path",
    category: "nature",
    span: "col-span-1",
  },
  {
    src: "/images/fairytale-villa.jpg",
    alt: "Fairytale Villa",
    category: "villas",
    span: "col-span-1",
  },
  {
    src: "/images/garden-view.jpg",
    alt: "Garden and Outdoor Area",
    category: "nature",
    span: "col-span-2",
  },
  {
    src: "/images/pool-area.jpg",
    alt: "Outdoor Pool and Relaxation Area",
    category: "spa",
    span: "col-span-1",
  },
  {
    src: "/images/dining.jpg",
    alt: "Dining Experience",
    category: "interiors",
    span: "col-span-1",
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages =
    selectedCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setLightboxIndex(
      (prev) => (prev - 1 + filteredImages.length) % filteredImages.length
    );
  };

  return (
    <>
      <Header />
      <main>
        {/* Page Hero */}
        <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center">
          <div className="absolute inset-0">
            <Image
              src="/images/garden-view.jpg"
              alt="Forest Lux Gallery"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 text-center text-white px-4">
            <p className="text-sm tracking-[0.3em] uppercase text-white/70 mb-4">
              Visual Journey
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-light mb-4">
              Gallery
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Explore the beauty of Forest Lux through our curated collection of
              images.
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-medium transition-all",
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Masonry Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
              {filteredImages.map((image, index) => (
                <button
                  key={image.src}
                  onClick={() => openLightbox(index)}
                  className={cn(
                    "relative rounded-lg overflow-hidden group cursor-pointer",
                    image.span
                  )}
                >
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end">
                    <p className="p-4 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      {image.alt}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2 z-10"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 text-white/70 hover:text-white p-2"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div className="relative w-full h-full max-w-5xl max-h-[80vh] mx-16">
            <Image
              src={filteredImages[lightboxIndex].src || "/placeholder.svg"}
              alt={filteredImages[lightboxIndex].alt}
              fill
              className="object-contain"
            />
          </div>

          <button
            onClick={nextImage}
            className="absolute right-4 text-white/70 hover:text-white p-2"
            aria-label="Next image"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-center">
            <p className="text-lg">{filteredImages[lightboxIndex].alt}</p>
            <p className="text-white/60 text-sm mt-1">
              {lightboxIndex + 1} / {filteredImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
