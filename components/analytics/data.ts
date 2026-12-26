import { Clock, DollarSign, FileText, Percent } from "lucide-react"
import type {
  AnalyticsSnapshot,
  ClientProfitability,
  TimeRange,
} from "./types"

export const REVENUE_TARGET = 75_000

export const TIME_RANGES: TimeRange[] = ["30D", "90D", "YTD"]

export const TIME_RANGE_LABELS: Record<TimeRange, string> = {
  "30D": "30D",
  "90D": "90D",
  YTD: "YTD",
}

function healthReason(margin: number): {
  health: ClientProfitability["health"]
  healthReason: string
} {
  if (margin >= 30) {
    return {
      health: "Healthy",
      healthReason: "Margin ≥ 30% healthy threshold",
    }
  }
  if (margin >= 15) {
    return {
      health: "At Risk",
      healthReason: "Margin 15–29% below target",
    }
  }
  return {
    health: "Critical",
    healthReason: "Margin < 15% critical threshold",
  }
}

function client(
  id: string,
  name: string,
  revenue: number,
  cost: number
): ClientProfitability {
  const profit = revenue - cost
  const margin = Number(((profit / revenue) * 100).toFixed(1))
  const { health, healthReason: reason } = healthReason(margin)
  return {
    id,
    name,
    revenue,
    cost,
    profit,
    margin,
    health,
    healthReason: reason,
  }
}

/**
 * Numerically consistent mock snapshots per time range. 90D matches the
 * approved G1 Figma numbers; 30D / YTD scale proportionally so KPI cards,
 * chart bars, and the client table stay coherent when the range toggles.
 */
export const analyticsByRange: Record<TimeRange, AnalyticsSnapshot> = {
  "30D": {
    kpis: [
      {
        id: "revenue",
        title: "Monthly Revenue vs. Target",
        value: "$79,400",
        change: "+5.9% vs $75k target",
        icon: DollarSign,
        color: "emerald",
      },
      {
        id: "utilization",
        title: "Billable Utilization",
        value: "76.2%",
        change: "+1.2% vs 75% target",
        icon: Clock,
        color: "emerald",
      },
      {
        id: "margin",
        title: "Average Project Margin",
        value: "35.1%",
        change: "+0.9% vs prev period",
        icon: Percent,
        color: "violet",
      },
      {
        id: "invoices",
        title: "Outstanding Invoices",
        value: "$12,200",
        change: "2 invoices overdue",
        icon: FileText,
        color: "amber",
        changeTone: "amber",
      },
    ],
    revenueSeries: [
      { period: "Nov", revenue: 75_000, target: REVENUE_TARGET },
      { period: "Dec", revenue: 79_400, target: REVENUE_TARGET },
    ],
    clients: [
      client("monday", "Monday.com", 11_200, 6_300),
      client("fiverr", "Fiverr Brand Studio", 8_600, 5_500),
      client("wix", "Wix Design Systems", 5_700, 4_400),
      client("slack", "Slack Workspace Ops", 3_600, 3_300),
    ],
  },
  "90D": {
    kpis: [
      {
        id: "revenue",
        title: "Monthly Revenue vs. Target",
        value: "$84,200",
        change: "+12.3% vs $75k target",
        icon: DollarSign,
        color: "emerald",
      },
      {
        id: "utilization",
        title: "Billable Utilization",
        value: "78.4%",
        change: "+3.4% vs 75% target",
        icon: Clock,
        color: "emerald",
      },
      {
        id: "margin",
        title: "Average Project Margin",
        value: "34.2%",
        change: "-1.8% vs prev period",
        icon: Percent,
        color: "violet",
      },
      {
        id: "invoices",
        title: "Outstanding Invoices",
        value: "$18,450",
        change: "3 invoices overdue",
        icon: FileText,
        color: "amber",
        changeTone: "amber",
      },
    ],
    revenueSeries: [
      { period: "Oct", revenue: 72_400, target: REVENUE_TARGET },
      { period: "Nov", revenue: 78_600, target: REVENUE_TARGET },
      { period: "Dec", revenue: 84_200, target: REVENUE_TARGET },
    ],
    clients: [
      // Exact G1 Figma rows for 90D
      client("monday", "Monday.com", 32_400, 18_200),
      client("fiverr", "Fiverr Brand Studio", 24_800, 15_900),
      client("wix", "Wix Design Systems", 16_500, 12_700),
      client("slack", "Slack Workspace Ops", 10_500, 9_600),
    ],
  },
  YTD: {
    kpis: [
      {
        id: "revenue",
        title: "Monthly Revenue vs. Target",
        value: "$81,600",
        change: "+8.8% vs $75k target",
        icon: DollarSign,
        color: "emerald",
      },
      {
        id: "utilization",
        title: "Billable Utilization",
        value: "77.1%",
        change: "+2.1% vs 75% target",
        icon: Clock,
        color: "emerald",
      },
      {
        id: "margin",
        title: "Average Project Margin",
        value: "33.5%",
        change: "-2.4% vs prev period",
        icon: Percent,
        color: "violet",
      },
      {
        id: "invoices",
        title: "Outstanding Invoices",
        value: "$24,800",
        change: "5 invoices overdue",
        icon: FileText,
        color: "amber",
        changeTone: "amber",
      },
    ],
    revenueSeries: [
      { period: "Jan", revenue: 68_200, target: REVENUE_TARGET },
      { period: "Feb", revenue: 71_500, target: REVENUE_TARGET },
      { period: "Mar", revenue: 74_800, target: REVENUE_TARGET },
      { period: "Apr", revenue: 69_400, target: REVENUE_TARGET },
      { period: "May", revenue: 76_100, target: REVENUE_TARGET },
      { period: "Jun", revenue: 79_300, target: REVENUE_TARGET },
      { period: "Jul", revenue: 73_600, target: REVENUE_TARGET },
      { period: "Aug", revenue: 80_200, target: REVENUE_TARGET },
      { period: "Sep", revenue: 77_900, target: REVENUE_TARGET },
      { period: "Oct", revenue: 72_400, target: REVENUE_TARGET },
      { period: "Nov", revenue: 78_600, target: REVENUE_TARGET },
      { period: "Dec", revenue: 84_200, target: REVENUE_TARGET },
    ],
    clients: [
      client("monday", "Monday.com", 128_600, 72_400),
      client("fiverr", "Fiverr Brand Studio", 96_200, 61_800),
      client("wix", "Wix Design Systems", 64_800, 49_900),
      client("slack", "Slack Workspace Ops", 41_200, 37_800),
    ],
  },
}

export function formatUsd(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatUsdCompact(value: number): string {
  if (value === 0) return "$0"
  if (Math.abs(value) >= 1000) {
    return `$${(value / 1000).toFixed(0)}k`
  }
  return formatUsd(value)
}

export function formatMargin(value: number): string {
  return `${value.toFixed(1)}%`
}

export function formatVariance(revenue: number, target: number): string {
  const delta = revenue - target
  const pct = target === 0 ? 0 : (delta / target) * 100
  const sign = delta >= 0 ? "+" : "-"
  return `${sign}${formatUsd(Math.abs(delta))} · ${sign}${Math.abs(pct).toFixed(1)}%`
}
