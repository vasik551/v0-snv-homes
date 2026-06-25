import { ManagementServicesContent } from "./management-services-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Property Management Services | SNV Homes",
  description:
    "Professional short-let property management services. Full-service management, guest communication, maintenance, and strategic pricing to maximize your rental income.",
};

export default function ManagementServicesPage() {
  return <ManagementServicesContent />;
}
