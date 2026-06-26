"use client"

import { useMemo, useState } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { GlassPanel } from "@/components/ui/glass-panel"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Relative monthly demand for UK short-let holiday homes (Jan–Dec).
const SEASON = [0.62, 0.66, 0.76, 0.9, 0.96, 1.06, 1.26, 1.3, 1.0, 0.9, 0.72, 0.86]
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const STANDARD: Record<string, { mult: number; label: string }> = {
  standard: { mult: 1.0, label: "Standard" },
  premium: { mult: 1.35, label: "Premium" },
  luxury: { mult: 1.8, label: "Luxury" },
}
const REGION: Record<string, { mult: number; label: string }> = {
  windsor: { mult: 1.3, label: "Windsor" },
  hertfordshire: { mult: 1.15, label: "Hertfordshire" },
  other: { mult: 1.0, label: "Elsewhere in the UK" },
}

const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n)

export function ProjectionCalculator() {
  const [region, setRegion] = useState("windsor")
  const [standard, setStandard] = useState("premium")
  const [bedrooms, setBedrooms] = useState(4)
  const [occupancy, setOccupancy] = useState(65)

  const model = useMemo(() => {
    const nightly = Math.round(bedrooms * 55 * STANDARD[standard].mult * REGION[region].mult)
    const monthly = MONTHS.map((m, i) => {
      const occ = Math.min(0.95, (occupancy / 100) * SEASON[i])
      return { month: m, revenue: Math.round(nightly * DAYS[i] * occ) }
    })
    const annualGross = monthly.reduce((s, x) => s + x.revenue, 0)
    const fee = Math.round(annualGross * 0.15)
    const net = annualGross - fee
    const foundingSaving = Math.round((annualGross / 12) * 2 * 0.15)
    return { nightly, monthly, annualGross, fee, net, foundingSaving }
  }, [region, standard, bedrooms, occupancy])

  const handleProposal = () => {
    const message =
      `Hi SNV Homes, I'd like a tailored proposal for my property.\n\n` +
      `Location: ${REGION[region].label}\n` +
      `Bedrooms: ${bedrooms}\n` +
      `Standard: ${STANDARD[standard].label}\n` +
      `Est. nightly rate: ${gbp(model.nightly)}\n` +
      `Assumed occupancy: ${occupancy}%\n\n` +
      `Projected annual booking revenue: ${gbp(model.annualGross)}\n` +
      `My estimated net after 15%: ${gbp(model.net)}\n\n` +
      `Please send me a tailored projection.`
    window.open(`https://wa.me/447505731009?text=${encodeURIComponent(message)}`, "_blank")
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.25fr]">
      {/* Inputs */}
      <GlassPanel className="p-7 md:p-8">
        <h3 className="font-display text-xl font-medium text-foreground">Tell us about the property</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Adjust the details below for an instant, tailored projection.
        </p>

        <div className="mt-8 space-y-8">
          <div className="space-y-2.5">
            <Label className="text-sm text-muted-foreground">Location</Label>
            <Select value={region} onValueChange={setRegion}>
              <SelectTrigger className="border-white/10 bg-input text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-white/10 bg-popover text-popover-foreground">
                {Object.entries(REGION).map(([k, v]) => (
                  <SelectItem key={k} value={k}>
                    {v.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2.5">
            <Label className="text-sm text-muted-foreground">Property standard</Label>
            <Select value={standard} onValueChange={setStandard}>
              <SelectTrigger className="border-white/10 bg-input text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-white/10 bg-popover text-popover-foreground">
                {Object.entries(STANDARD).map(([k, v]) => (
                  <SelectItem key={k} value={k}>
                    {v.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-muted-foreground">Bedrooms</Label>
              <span className="font-display text-lg text-foreground">{bedrooms}</span>
            </div>
            <Slider
              value={[bedrooms]}
              min={1}
              max={8}
              step={1}
              onValueChange={([v]) => setBedrooms(v)}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-muted-foreground">Expected occupancy</Label>
              <span className="font-display text-lg text-foreground">{occupancy}%</span>
            </div>
            <Slider
              value={[occupancy]}
              min={40}
              max={90}
              step={1}
              onValueChange={([v]) => setOccupancy(v)}
            />
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-5 text-sm">
            <span className="text-muted-foreground">Estimated nightly rate</span>
            <span className="font-display text-xl text-gold">{gbp(model.nightly)}</span>
          </div>
        </div>
      </GlassPanel>

      {/* Results */}
      <GlassPanel className="flex flex-col p-7 md:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Projected annual revenue
            </p>
            <p className="mt-2 font-display text-3xl font-medium text-foreground md:text-4xl">
              {gbp(model.annualGross)}
            </p>
          </div>
          <div className="rounded-2xl border border-gold/30 bg-gold/10 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Your estimated net
            </p>
            <p className="mt-2 font-display text-3xl font-medium text-foreground md:text-4xl">
              {gbp(model.net)}
            </p>
            <p className="mt-1 text-[13px] text-muted-foreground">after our 15% fee</p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            <span className="text-foreground">Founding partner bonus:</span> your first 2 months are
            managed free — around{" "}
            <span className="font-medium text-gold">{gbp(model.foundingSaving)}</span> back in your pocket.
          </p>
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <TrendingUp className="h-4 w-4 text-gold" />
          Projected monthly revenue
        </div>
        <div className="mt-3 h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={model.monthly} margin={{ top: 6, right: 6, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d9b779" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#d9b779" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.08)" />
              <XAxis
                dataKey="month"
                tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={44}
                tickFormatter={(v: number) => `£${Math.round(v / 1000)}k`}
              />
              <Tooltip
                cursor={{ stroke: "rgba(255,255,255,0.15)" }}
                contentStyle={{
                  background: "#221c16",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 12,
                  color: "#fff",
                }}
                labelStyle={{ color: "rgba(255,255,255,0.6)" }}
                formatter={(v: number) => [gbp(v), "Revenue"]}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#d9b779"
                strokeWidth={2}
                fill="url(#goldFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row sm:items-center">
          <Button onClick={handleProposal} size="lg" className="h-12 rounded-full px-7 font-medium">
            Get my tailored proposal <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
          <p className="text-[13px] text-muted-foreground">
            Estimate only — no obligation. We&apos;ll confirm real figures for your property.
          </p>
        </div>
      </GlassPanel>
    </div>
  )
}
