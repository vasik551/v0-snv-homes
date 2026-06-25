export interface Villa {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  heroImage: string;
  images: string[];
  capacity: {
    min: number;
    max: number;
  };
  size: number;
  bedrooms: number;
  bathrooms: number;
  features: string[];
  amenities: string[];
  pricePerNight: {
    low: number;
    high: number;
  };
}

export const villas: Villa[] = [
  {
    id: "forest-lux-main",
    name: "Forest Lux Villa",
    tagline: "Our Signature Forest Retreat",
    description:
      "Experience the pinnacle of forest luxury with our signature villa featuring 6-meter panoramic glass corner windows.",
    longDescription:
      "The Forest Lux Villa represents the essence of our philosophy - bringing the forest indoors while providing uncompromising luxury. The stunning 6-meter panoramic glass corner windows create an immersive experience, making you feel as one with nature while enjoying premium comfort. The open-plan living area features a stone fireplace, designer furniture, and seamless indoor-outdoor flow to your private terrace. The fully equipped gourmet kitchen allows for memorable dining experiences, while the spacious bedrooms offer peaceful retreat with forest views from every angle.",
    heroImage: "/images/villa-interior.jpg",
    images: [
      "/images/villa-interior.jpg",
      "/images/bedroom.jpg",
      "/images/hero-villa.jpg",
      "/images/garden-view.jpg",
    ],
    capacity: { min: 4, max: 6 },
    size: 120,
    bedrooms: 2,
    bathrooms: 2,
    features: [
      "6m Panoramic Glass Windows",
      "Stone Fireplace",
      "Private Terrace",
      "Gourmet Kitchen",
      "King-Size Beds",
      "Luxury Linens",
      "Underfloor Heating",
      "Smart Home System",
    ],
    amenities: [
      "Free WiFi",
      "Smart TV",
      "Coffee Machine",
      "Wine Cooler",
      "Outdoor Furniture",
      "BBQ Access",
      "Parking",
      "Daily Housekeeping",
    ],
    pricePerNight: { low: 350, high: 550 },
  },
  {
    id: "romance",
    name: "Romance Villa",
    tagline: "An Intimate Sanctuary for Two",
    description:
      "Designed exclusively for couples seeking a romantic escape with private jacuzzi and secluded forest views.",
    longDescription:
      "The Romance Villa is a carefully crafted sanctuary for couples who seek privacy, intimacy, and unforgettable moments together. Every detail has been thoughtfully designed to enhance your romantic experience - from the private outdoor jacuzzi overlooking the forest to the rose-petal turndown service. The spacious king-size bed faces floor-to-ceiling windows, allowing you to wake up to stunning forest views. The spa-inspired bathroom features a soaking tub for two, rainfall shower, and premium amenities. A complimentary champagne bar and gourmet welcome basket await your arrival.",
    heroImage: "/images/romance-villa.jpg",
    images: [
      "/images/romance-villa.jpg",
      "/images/bedroom.jpg",
      "/images/spa-sauna.jpg",
      "/images/garden-view.jpg",
    ],
    capacity: { min: 2, max: 2 },
    size: 80,
    bedrooms: 1,
    bathrooms: 1,
    features: [
      "Private Outdoor Jacuzzi",
      "Champagne Bar",
      "King-Size Bed",
      "Spa Bathroom",
      "Soaking Tub for Two",
      "Fireplace",
      "Romantic Lighting",
      "Premium Sound System",
    ],
    amenities: [
      "Welcome Champagne",
      "Rose Petal Service",
      "Couples Spa Access",
      "Private Dining Option",
      "Late Checkout",
      "Free WiFi",
      "Smart TV",
      "Parking",
    ],
    pricePerNight: { low: 280, high: 450 },
  },
  {
    id: "fairytale",
    name: "Fairytale Villa",
    tagline: "Where Magic Comes to Life",
    description:
      "A whimsical retreat perfect for families, featuring unique architecture and enchanting forest surroundings.",
    longDescription:
      "Step into a storybook with the Fairytale Villa, where imaginative architecture meets family-friendly luxury. The unique curved wooden beams and creative spaces spark wonder in guests of all ages. Children will delight in the dedicated play area with its cozy reading nooks and secret hideaways, while parents appreciate the sophisticated comfort and premium amenities. The open living space features high ceilings with exposed timber, a warm fireplace, and direct access to a private garden area perfect for outdoor adventures and stargazing.",
    heroImage: "/images/fairytale-villa.jpg",
    images: [
      "/images/fairytale-villa.jpg",
      "/images/villa-interior.jpg",
      "/images/garden-view.jpg",
      "/images/bedroom.jpg",
    ],
    capacity: { min: 4, max: 5 },
    size: 100,
    bedrooms: 2,
    bathrooms: 2,
    features: [
      "Unique Curved Architecture",
      "Kids Play Area",
      "Reading Nooks",
      "Private Garden",
      "High Ceilings",
      "Exposed Timber",
      "Fireplace",
      "Family Kitchen",
    ],
    amenities: [
      "Children's Welcome Kit",
      "Board Games Collection",
      "Outdoor Play Equipment",
      "Baby Equipment Available",
      "Free WiFi",
      "Smart TV",
      "BBQ Access",
      "Parking",
    ],
    pricePerNight: { low: 320, high: 500 },
  },
  {
    id: "forest-lux-premium",
    name: "Forest Lux Premium",
    tagline: "Ultimate Luxury, Elevated",
    description:
      "Our most exclusive offering with extended living space, premium furnishings, and dedicated concierge service.",
    longDescription:
      "The Forest Lux Premium represents the pinnacle of our collection, offering an elevated experience for discerning guests who expect nothing but the best. This expanded villa features an additional living area, a private study, and upgraded premium furnishings throughout. Enjoy dedicated concierge service, priority spa bookings, and exclusive access to our chef's table dining experience. The master suite includes a private balcony with forest views, walk-in closet, and en-suite spa bathroom with rainfall shower and freestanding soaking tub.",
    heroImage: "/images/hero-villa.jpg",
    images: [
      "/images/hero-villa.jpg",
      "/images/villa-interior.jpg",
      "/images/bedroom.jpg",
      "/images/spa-sauna.jpg",
    ],
    capacity: { min: 4, max: 8 },
    size: 160,
    bedrooms: 3,
    bathrooms: 3,
    features: [
      "Extended Living Space",
      "Private Study",
      "Premium Furnishings",
      "Master Suite Balcony",
      "Walk-in Closet",
      "Spa Bathroom",
      "Dual Fireplaces",
      "Wine Cellar",
    ],
    amenities: [
      "Dedicated Concierge",
      "Priority Spa Bookings",
      "Chef's Table Access",
      "Premium Minibar",
      "Luxury Toiletries",
      "Free WiFi",
      "Smart Home",
      "Private Parking",
    ],
    pricePerNight: { low: 500, high: 800 },
  },
  {
    id: "treehouse",
    name: "Treehouse Villa",
    tagline: "Elevated Forest Living",
    description:
      "An elevated retreat among the treetops, offering a unique perspective on forest luxury.",
    longDescription:
      "Experience the forest from a new perspective in our Treehouse Villa, elevated among the pine canopy for an truly immersive nature experience. Accessible via a charming wooden bridge, this architectural marvel combines rustic charm with modern luxury. Wake up at eye level with the forest canopy, enjoy your morning coffee on the wraparound deck, and watch the sunset paint the mountains in golden hues. The open-concept interior features warm wood throughout, a cozy sleeping loft, and panoramic windows that frame the forest like living art.",
    heroImage: "/images/fairytale-villa.jpg",
    images: [
      "/images/fairytale-villa.jpg",
      "/images/villa-interior.jpg",
      "/images/hero-villa.jpg",
      "/images/garden-view.jpg",
    ],
    capacity: { min: 2, max: 4 },
    size: 70,
    bedrooms: 1,
    bathrooms: 1,
    features: [
      "Elevated Treetop Position",
      "Wraparound Deck",
      "Sleeping Loft",
      "Panoramic Windows",
      "Wooden Bridge Access",
      "Outdoor Shower",
      "Fireplace",
      "Stargazing Deck",
    ],
    amenities: [
      "Binoculars Provided",
      "Bird Watching Guide",
      "Breakfast Basket",
      "Free WiFi",
      "Bluetooth Speaker",
      "Telescope",
      "Hammock",
      "Parking",
    ],
    pricePerNight: { low: 300, high: 480 },
  },
];

export function getVillaById(id: string): Villa | undefined {
  return villas.find((villa) => villa.id === id);
}

export function getAllVillaIds(): string[] {
  return villas.map((villa) => villa.id);
}
