import type { MetadataRoute } from "next"

// TODO: replace with the real production domain once live.
const SITE_URL = "https://www.snvhomes.co.uk"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
