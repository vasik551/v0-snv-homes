import { AboutContent } from "./about-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | SNV Homes",
  description:
    "Discover the story behind SNV Homes and our commitment to exceptional serviced accommodation, professional staging, and luxury guest experiences.",
};

export default function AboutPage() {
  return <AboutContent />;
}
