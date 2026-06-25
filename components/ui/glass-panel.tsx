import type { ComponentProps } from "react"
import { cn } from "@/lib/utils"

/**
 * Frosted glass panel — the founding-partner band and other elevated
 * surfaces in the dark theme. Translucent fill + blur + a soft gold inner
 * glow. Degrades to the semi-opaque fill where backdrop-filter is unsupported.
 */
export function GlassPanel({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-3xl",
        "border border-white/10 ring-1 ring-white/5",
        "bg-white/[0.06] backdrop-blur-xl backdrop-saturate-150",
        "shadow-[0_8px_50px_rgba(0,0,0,0.5)]",
        "before:pointer-events-none before:absolute before:inset-0 before:rounded-3xl",
        "before:bg-[radial-gradient(120%_120%_at_50%_0%,oklch(0.8_0.085_80/0.14),transparent_60%)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
