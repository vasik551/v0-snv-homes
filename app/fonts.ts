import { Outfit, Inter } from "next/font/google"

// Display — geometric humanist sans for headlines, wordmark, eyebrows.
export const fontDisplay = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
})

// Body / UI — neutral grotesque, optimised for small sizes on dark surfaces.
export const fontSans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
})
