import type { LucideIcon } from "lucide-react"
import type { ProjectHealth } from "@/components/projects/types"
import type { StatChangeTone } from "@/components/stat-card"

export type TimeRange = "30D" | "90D" | "YTD"

export type ClientHealthFilter = "all" | ProjectHealth

export interface AnalyticsKpi {
  id: string
  title: string
  value: string
  /** Desktop delta pill (`sm+`). */
  change: string
  /** Compact delta pill below `sm` (390px). Falls back to `change` when omitted. */
  changeMobile?: string
  icon: LucideIcon
  color: "emerald" | "blue" | "amber" | "violet"
  changeTone?: StatChangeTone
}

export interface RevenuePoint {
  /** Short axis label (e.g. `Nov`). */
  period: string
  /** Full month name for tooltip header (e.g. `November`). */
  month: string
  revenue: number
  target: number
}

export interface ClientProfitability {
  id: string
  name: string
  revenue: number
  cost: number
  profit: number
  margin: number
  health: ProjectHealth
  healthReason: string
}

export interface AnalyticsSnapshot {
  kpis: AnalyticsKpi[]
  revenueSeries: RevenuePoint[]
  clients: ClientProfitability[]
}
