import { StagingServicesContent } from "./staging-services-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Property Staging Services | SNV Homes",
  description:
    "Professional property staging and interior design services. Transform your rental property with curated furniture, decor, and design that increases bookings and nightly rates.",
};

export default function StagingServicesPage() {
  return <StagingServicesContent />;
}
