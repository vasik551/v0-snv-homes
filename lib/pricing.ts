// Pricing rules based on check-in day, duration, and month
// Seasons:
//   "low"  = March + September
//   "high" = April–August + October–December

export type PricingResult = {
  price: number;
  label: string;
  description: string;
} | null;

function getSeason(month: number): "low" | "high" | null {
  if (month === 2) return "low";   // March (0-indexed)
  if (month === 8) return "low";   // September
  if (month >= 3 && month <= 7) return "high"; // April–August
  if (month >= 9 && month <= 11) return "high"; // October–December
  return null; // Jan, Feb not priced
}

// Returns 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
function dayOfWeek(dateStr: string): number {
  return new Date(dateStr).getDay();
}

// Date-specific single-price overrides — checked before all other rules
const DATE_OVERRIDES: {
  from: string;
  to: string;
  price: number;
  label: string;
  description: string;
}[] = [
  {
    from: "2026-03-12",
    to: "2026-03-16",
    price: 1000,
    label: "Special Offer",
    description: "12 – 16 Mar 2026 (any 2 nights)",
  },
];

// Date-range price set overrides — use a custom price set for check-ins within the window
const PRICE_SET_OVERRIDES: {
  from: string;
  to: string;
  prices: { weekendShort: number; midweek: number; fullWeek: number; weeknight: number };
}[] = [
  {
    // Today through 08 May 2026 — use lower (March) pricing regardless of season
    from: "2026-03-08",
    to: "2026-05-08",
    prices: { weekendShort: 1200, midweek: 1500, fullWeek: 2000, weeknight: 1200 },
  },
];

export function calculatePrice(checkIn: string, checkOut: string): PricingResult {
  if (!checkIn || !checkOut) return null;

  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  const nights = Math.round((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24));

  if (nights < 2) return null;

  // Check date-specific overrides first
  for (const override of DATE_OVERRIDES) {
    const overrideFrom = new Date(override.from);
    const overrideTo = new Date(override.to);
    // Apply if check-in falls within the override window
    if (inDate >= overrideFrom && inDate < overrideTo) {
      return {
        price: override.price,
        label: override.label,
        description: override.description,
      };
    }
  }

  // Check price-set overrides before falling back to seasonal rules
  let prices: { weekendShort: number; midweek: number; fullWeek: number; weeknight: number } | null = null;

  for (const override of PRICE_SET_OVERRIDES) {
    const overrideFrom = new Date(override.from);
    const overrideTo = new Date(override.to);
    if (inDate >= overrideFrom && inDate < overrideTo) {
      prices = override.prices;
      break;
    }
  }

  if (!prices) {
    const season = getSeason(inDate.getMonth());
    if (!season) return null;
    prices = season === "low"
      ? { weekendShort: 1200, midweek: 1500, fullWeek: 2000, weeknight: 1200 }
      : { weekendShort: 1700, midweek: 1800, fullWeek: 2200, weeknight: 1500 };
  }

  const inDay = dayOfWeek(checkIn);
  const outDay = dayOfWeek(checkOut);

  // 7 nights = full week
  if (nights === 7) {
    return {
      price: prices.fullWeek,
      label: "Full Week",
      description: "7-night stay",
    };
  }

  // Friday (5) to Sunday (0) = 2 nights
  if (inDay === 5 && outDay === 0 && nights === 2) {
    return {
      price: prices.weekendShort,
      label: "Weekend",
      description: "Fri – Sun (2 nights)",
    };
  }

  // Thursday (4) to Sunday (0) = 3 nights
  if (inDay === 4 && outDay === 0 && nights === 3) {
    return {
      price: prices.weekendShort,
      label: "Weekend",
      description: "Thu – Sun (3 nights)",
    };
  }

  // Friday (5) to Monday (1) = 3 nights
  if (inDay === 5 && outDay === 1 && nights === 3) {
    return {
      price: prices.weekendShort,
      label: "Long Weekend",
      description: "Fri – Mon (3 nights)",
    };
  }

  // Thursday (4) to Monday (1) = 4 nights
  if (inDay === 4 && outDay === 1 && nights === 4) {
    return {
      price: prices.weekendShort,
      label: "Long Weekend",
      description: "Thu – Mon (4 nights)",
    };
  }

  // Monday (1) to Thursday (4) = 3 nights
  if (inDay === 1 && outDay === 4 && nights === 3) {
    return {
      price: prices.midweek,
      label: "Midweek",
      description: "Mon – Thu (3 nights)",
    };
  }

  // Monday (1) to Friday (5) = 4 nights
  if (inDay === 1 && outDay === 5 && nights === 4) {
    return {
      price: prices.midweek,
      label: "Midweek Extended",
      description: "Mon – Fri (4 nights)",
    };
  }

  // Any 2 nights during the week (not Fri–Sun)
  if (nights === 2 && !(inDay === 5 && outDay === 0)) {
    return {
      price: prices.weeknight,
      label: "Midweek Short Break",
      description: "2-night midweek stay",
    };
  }

  // Any other 3 or 4 nights (not already matched above)
  if (nights === 3 || nights === 4) {
    return {
      price: prices.weeknight,
      label: nights === 3 ? "3-Night Stay" : "4-Night Stay",
      description: `${nights} nights`,
    };
  }

  // Any 5 or 6 nights (not a full week)
  if (nights === 5 || nights === 6) {
    return {
      price: prices.midweek,
      label: nights === 5 ? "5-Night Stay" : "6-Night Stay",
      description: `${nights} nights`,
    };
  }

  return null;
}
