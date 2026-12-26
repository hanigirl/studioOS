"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import {
  formatUsd,
  formatVariance,
  REVENUE_TARGET,
  TIME_RANGE_LABELS,
} from "./data"
import type { RevenuePoint, TimeRange } from "./types"

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "var(--chart-1)",
  },
  target: {
    label: "Target $75k",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

const Y_TICKS = [0, 25_000, 50_000, 75_000, 100_000]

function RevenueTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ value?: number; payload?: RevenuePoint }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  const point = payload[0]?.payload
  if (!point) return null

  const revenue = point.revenue
  const target = point.target
  const variance = formatVariance(revenue, target)

  return (
    <div className="grid min-w-[10rem] gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl">
      <p className="font-medium">{label ?? point.period}</p>
      <div className="flex items-center justify-between gap-4">
        <span className="text-muted-foreground">Revenue</span>
        <span className="font-mono font-medium tabular-nums text-foreground">
          {formatUsd(revenue)}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-muted-foreground">Target</span>
        <span className="font-mono font-medium tabular-nums text-foreground">
          {formatUsd(target)}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-border pt-1.5">
        <span className="text-muted-foreground">Variance</span>
        <span className="font-mono font-medium tabular-nums text-foreground">
          {variance}
        </span>
      </div>
    </div>
  )
}

export function RevenueTargetChart({
  range,
  series,
  className,
}: {
  range: TimeRange
  series: RevenuePoint[]
  className?: string
}) {
  return (
    <Card
      className={cn(
        "transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md",
        className
      )}
    >
      <CardHeader>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <CardTitle>Revenue vs. Target</CardTitle>
            <CardDescription>
              Monthly billed revenue compared against $75,000 target (
              {TIME_RANGE_LABELS[range]} view)
            </CardDescription>
          </div>
          <div className="flex shrink-0 items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="size-2.5 rounded-[2px]"
                style={{ backgroundColor: "var(--chart-1)" }}
                aria-hidden
              />
              Revenue
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-0 w-4 border-t border-dashed"
                style={{ borderColor: "var(--chart-2)" }}
                aria-hidden
              />
              Target $75k
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[280px] w-full"
        >
          <BarChart
            data={series}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="period"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={[0, 100_000]}
              ticks={Y_TICKS}
              tickFormatter={(value: number) =>
                value === 0 ? "$0" : `$${value / 1000}k`
              }
              width={48}
            />
            <ChartTooltip
              cursor={false}
              content={<RevenueTooltip />}
            />
            <ReferenceLine
              y={REVENUE_TARGET}
              stroke="var(--chart-2)"
              strokeDasharray="6 4"
              strokeWidth={1.5}
            />
            <Bar
              dataKey="revenue"
              fill="var(--color-revenue)"
              radius={[6, 6, 0, 0]}
              maxBarSize={56}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
