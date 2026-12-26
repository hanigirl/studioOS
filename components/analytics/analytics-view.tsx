"use client"

import { Suspense, useState } from "react"
import { useSearchParams } from "next/navigation"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { ClientProfitabilityTable } from "./client-profitability-table"
import { analyticsByRange, TIME_RANGE_ARIA, TIME_RANGES } from "./data"
import { KpiGrid } from "./kpi-grid"
import { LoadingState } from "./loading-state"
import { RevenueTargetChart } from "./revenue-target-chart"
import type { ClientHealthFilter, TimeRange } from "./types"

function isTimeRange(v: string | null | undefined): v is TimeRange {
  return v === "30D" || v === "90D" || v === "YTD"
}

export interface AnalyticsViewProps {
  /** Initial time range (stories / tests). Default 90D. */
  initialRange?: TimeRange
  /** Force the loading skeleton (stories). */
  forceLoading?: boolean
  /** Seed the client table into an empty filtered state (stories). */
  forceEmptyClients?: boolean
  className?: string
}

function AnalyticsViewBody({
  initialRange = "90D",
  forceEmptyClients = false,
  className,
}: Omit<AnalyticsViewProps, "forceLoading">) {
  const [range, setRange] = useState<TimeRange>(initialRange)
  const snapshot = analyticsByRange[range]

  return (
    <TooltipProvider delayDuration={200}>
      <div className={cn("space-y-6", className)}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
            <p className="text-sm text-muted-foreground">
              Studio profitability, revenue vs. target, and billable utilization
            </p>
          </div>

          <Tabs
            value={range}
            onValueChange={(v) => {
              if (isTimeRange(v)) setRange(v)
            }}
            className="w-full gap-0 sm:w-auto"
          >
            <TabsList className="grid w-full grid-cols-3 sm:inline-flex sm:w-fit">
              {TIME_RANGES.map((r) => (
                <TabsTrigger
                  key={r}
                  value={r}
                  aria-label={TIME_RANGE_ARIA[r]}
                  className="px-4"
                >
                  {r}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <KpiGrid kpis={snapshot.kpis} />

        <RevenueTargetChart range={range} series={snapshot.revenueSeries} />

        <ClientProfitabilityTable
          range={range}
          clients={snapshot.clients}
          initialQuery={forceEmptyClients ? "Acme" : undefined}
          initialStatus={
            forceEmptyClients ? ("Critical" as ClientHealthFilter) : undefined
          }
        />
      </div>
    </TooltipProvider>
  )
}

/**
 * Reads `?state=loading` for QA preview. Wrapped in Suspense so static export
 * prerender succeeds with `useSearchParams`.
 */
function AnalyticsViewWithParams(props: AnalyticsViewProps) {
  const params = useSearchParams()
  // `useSearchParams` can be null under Storybook's Next.js mocks.
  const previewLoading =
    props.forceLoading === true || params?.get("state") === "loading"

  if (previewLoading) {
    return <LoadingState className={props.className} />
  }

  return <AnalyticsViewBody {...props} />
}

export function AnalyticsView(props: AnalyticsViewProps = {}) {
  if (props.forceLoading) {
    return <LoadingState className={props.className} />
  }

  return (
    <Suspense fallback={<LoadingState className={props.className} />}>
      <AnalyticsViewWithParams {...props} />
    </Suspense>
  )
}
