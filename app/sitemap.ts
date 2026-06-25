import type { MetadataRoute } from "next"

// TODO: replace with the real production domain once live.
const SITE_URL = "https://www.snvhomes.co.uk"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/villas",
    "/projection-calculator",
    "/free-evaluation",
    "/management-services",
    "/staging-services",
    "/about",
    "/contact",
    "/privacy",
  ]
  const lastModified = new Date()
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }))
}
