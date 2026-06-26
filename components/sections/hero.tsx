"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// Memory budget for the desktop scroll-scrub: ~64 frames decoded to bitmaps,
// each downscaled to TARGET_W. Sampled evenly across the clip's duration so the
// full 5s (incl. the splash ending) is covered regardless of source frame rate.
const MAX_FRAMES = 64
const TARGET_W = 1280

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!section || !video || !canvas) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches
    const canScrub =
      isDesktop &&
      !reduceMotion &&
      "requestVideoFrameCallback" in HTMLVideoElement.prototype

    // Reduced motion → leave the static poster image only.
    if (reduceMotion) return

    video.muted = true
    video.playsInline = true
    video.preload = "auto"

    // Mobile / unsupported → simply loop the video as the background.
    if (!canScrub) {
      video.loop = true
      video.style.opacity = "1"
      video.play().catch(() => {})
      return
    }

    // ---- Desktop: extract frames, then scrub by scroll position ----
    const ctx = canvas.getContext("2d", { alpha: false })
    if (!ctx) return

    const frames: ImageBitmap[] = []
    let frameCount = 0
    let lastDrawn = -1
    let cancelled = false

    const bitmapOpts = (): ImageBitmapOptions | undefined =>
      video.videoWidth
        ? {
            resizeWidth: TARGET_W,
            resizeHeight: Math.round((TARGET_W * video.videoHeight) / video.videoWidth),
            resizeQuality: "high",
          }
        : undefined

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      lastDrawn = -1
    }

    function drawFrame(i: number) {
      const bmp = frames[i]
      if (!bmp) return
      const cw = canvas.width
      const ch = canvas.height
      const scale = Math.max(cw / bmp.width, ch / bmp.height) // cover
      const dw = bmp.width * scale
      const dh = bmp.height * scale
      ctx.drawImage(bmp, (cw - dw) / 2, (ch - dh) / 2, dw, dh)
      lastDrawn = i
    }

    function render() {
      if (!frameCount) return
      const total = section.offsetHeight - window.innerHeight
      const progress = total > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / total)) : 0
      const i = Math.round(progress * (frameCount - 1))
      if (i !== lastDrawn) drawFrame(i)
    }

    const onScroll = () => render()
    const onResize = () => {
      resizeCanvas()
      render()
    }

    async function grab() {
      const bmp = await createImageBitmap(video, bitmapOpts())
      if (cancelled) {
        bmp.close()
        return
      }
      frames.push(bmp)
      if (frames.length === 1) {
        resizeCanvas()
        drawFrame(0)
        canvas.style.opacity = "1" // reveal canvas over the poster once we have a frame
      }
    }

    function startExtraction() {
      const duration = video.duration || 5
      let nextTarget = 0
      const pending: Promise<void>[] = []

      const onFrame = (_now: number, meta: { mediaTime: number }) => {
        const targetTime = (nextTarget / (MAX_FRAMES - 1)) * duration
        if (frames.length < MAX_FRAMES && meta.mediaTime >= targetTime - 1e-3) {
          pending.push(grab())
          nextTarget++
        }
        if (!cancelled && !video.ended && frames.length < MAX_FRAMES) {
          video.requestVideoFrameCallback(onFrame)
        }
      }

      video.requestVideoFrameCallback(onFrame)
      video.addEventListener(
        "ended",
        async () => {
          await Promise.all(pending)
          if (cancelled) return
          frameCount = frames.length
          render()
        },
        { once: true },
      )

      const p = video.play()
      if (p) p.catch(() => {
        // Autoplay blocked → fall back to a looping visible video.
        video.loop = true
        video.style.opacity = "1"
        video.play().catch(() => {})
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)

    if (video.readyState >= 1) startExtraction()
    else video.addEventListener("loadedmetadata", startExtraction, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      frames.forEach((b) => b.close())
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative h-[100svh] lg:h-[240vh] motion-reduce:!h-[100svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="relative h-full w-full">
        {/* Instant LCP poster + fallback */}
        <Image
          src="/images/hero-pool.jpeg"
          alt="Guests enjoying the private indoor heated pool at an SNV holiday home"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={75}
          className="object-cover"
        />

        {/* Video: looping background on mobile, frame source on desktop */}
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src="/videos/hero-pool.mp4" type="video/mp4" />
        </video>

        {/* Canvas: desktop scroll-scrub target */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700"
        />

        {/* Legibility scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,transparent,rgba(0,0,0,0.45))]" />

        {/* Content — lower-left, pinned while the video scrubs */}
        <div className="hero-enter relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-center px-6 pt-24 pb-32 lg:px-12">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
            Luxury Holiday Homes
          </p>
          <h1
            className="max-w-3xl font-display font-semibold text-white text-[clamp(2.75rem,6vw+1rem,5.5rem)] leading-[1.04] tracking-[-0.02em]"
            style={{ animationDelay: "90ms" }}
          >
            Relax, Unwind,
            <br />
            Make Memories
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80" style={{ animationDelay: "200ms" }}>
            Premium holiday homes with exceptional facilities for unforgettable getaways.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "320ms" }}>
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-[15px] font-medium">
              <Link href="/villas">Explore Properties</Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="h-12 rounded-full px-5 text-[15px] font-medium text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/about">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
