"use client"

import { useMemo, useState } from "react"
import { Search, SearchX } from "lucide-react"
import { HealthBadge } from "@/components/projects/health-badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { EmptyState } from "./empty-state"
import {
  formatMargin,
  formatUsd,
  TIME_RANGE_LABELS,
} from "./data"
import type {
  ClientHealthFilter,
  ClientProfitability,
  TimeRange,
} from "./types"

const HEALTH_OPTIONS: { value: ClientHealthFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Healthy", label: "Healthy" },
  { value: "At Risk", label: "At Risk" },
  { value: "Critical", label: "Critical" },
]

function healthTriggerLabel(status: ClientHealthFilter): string {
  const option = HEALTH_OPTIONS.find((o) => o.value === status)
  return `Health: ${option?.label ?? "All"}`
}

function emptyDescription(
  query: string,
  status: ClientHealthFilter,
  range: TimeRange,
  hasData: boolean
): string {
  const q = query.trim()
  const rangeLabel = TIME_RANGE_LABELS[range]

  if (!hasData) {
    return `No client profitability data for ${rangeLabel} yet.`
  }
  if (q && status !== "all") {
    return `No clients match "${q}" with ${status} health in ${rangeLabel}.`
  }
  if (q) {
    return `No clients match "${q}" in ${rangeLabel}.`
  }
  if (status !== "all") {
    return `No ${status} clients in ${rangeLabel}.`
  }
  return `No client profitability data for ${rangeLabel} yet.`
}

function tableSubtitle({
  filteredCount,
  total,
  filtersActive,
}: {
  filteredCount: number
  total: number
  filtersActive: boolean
}): string {
  if (filteredCount === 0) {
    return "0 clients match active filters"
  }
  if (filtersActive) {
    return `Showing ${filteredCount} of ${total} clients`
  }
  return "Margin breakdown by active client · Hover a badge for thresholds"
}

export function ClientProfitabilityTable({
  range,
  clients,
  className,
  /** Storybook / QA: start with filters that yield zero rows. */
  initialQuery = "",
  initialStatus = "all",
}: {
  range: TimeRange
  clients: ClientProfitability[]
  className?: string
  initialQuery?: string
  initialStatus?: ClientHealthFilter
}) {
  const [query, setQuery] = useState(initialQuery)
  const [status, setStatus] = useState<ClientHealthFilter>(initialStatus)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return clients.filter((c) => {
      const matchesQuery = q === "" || c.name.toLowerCase().includes(q)
      const matchesStatus = status === "all" || c.health === status
      return matchesQuery && matchesStatus
    })
  }, [clients, query, status])

  const filtersActive = query.trim() !== "" || status !== "all"
  const subtitle = tableSubtitle({
    filteredCount: filtered.length,
    total: clients.length,
    filtersActive,
  })

  function clearFilters() {
    setQuery("")
    setStatus("all")
  }

  return (
    <Card
      className={cn(
        "transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md",
        className
      )}
    >
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Client Profitability
        </CardTitle>
        <CardDescription>{subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search clients…"
              aria-label="Search clients"
              className="pl-9"
            />
          </div>
          <Select
            value={status}
            onValueChange={(v) => setStatus(v as ClientHealthFilter)}
          >
            <SelectTrigger
              className="w-full sm:w-[180px]"
              aria-label="Filter by health"
            >
              <SelectValue>{healthTriggerLabel(status)}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {HEALTH_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matching clients"
            description={emptyDescription(
              query,
              status,
              range,
              clients.length > 0
            )}
            action={
              filtersActive || clients.length > 0 ? (
                <Button variant="outline" size="sm" onClick={clearFilters}>
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-y border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                    <th className="px-2 py-3 text-left font-medium">Client</th>
                    <th className="px-2 py-3 text-right font-medium">Revenue</th>
                    <th className="px-2 py-3 text-right font-medium">Cost</th>
                    <th className="px-2 py-3 text-right font-medium">Profit</th>
                    <th className="px-2 py-3 text-right font-medium">Margin %</th>
                    <th className="px-2 py-3 text-right font-medium">Health</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row) => (
                    <ClientDesktopRow key={row.id} client={row} />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked rows — fit at 390px without overflow */}
            <ul className="flex flex-col gap-0 md:hidden">
              {filtered.map((row) => (
                <ClientMobileRow key={row.id} client={row} />
              ))}
            </ul>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function ClientDesktopRow({ client }: { client: ClientProfitability }) {
  return (
    <tr className="border-b border-border last:border-b-0">
      <td className="truncate px-2 py-3 font-medium text-foreground">
        {client.name}
      </td>
      <td className="px-2 py-3 text-right tabular-nums text-foreground">
        {formatUsd(client.revenue)}
      </td>
      <td className="px-2 py-3 text-right tabular-nums text-muted-foreground">
        {formatUsd(client.cost)}
      </td>
      <td className="px-2 py-3 text-right tabular-nums text-foreground">
        {formatUsd(client.profit)}
      </td>
      <td className="px-2 py-3 text-right font-bold tabular-nums text-foreground">
        {formatMargin(client.margin)}
      </td>
      <td className="px-2 py-3 text-right">
        <HealthBadge health={client.health} reason={client.healthReason} />
      </td>
    </tr>
  )
}

function ClientMobileRow({ client }: { client: ClientProfitability }) {
  return (
    <li className="flex items-center justify-between gap-3 border-b border-border py-3 last:border-b-0">
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="truncate font-medium text-foreground">{client.name}</p>
        <p className="truncate text-sm tabular-nums text-muted-foreground">
          {formatUsd(client.revenue)} · {formatMargin(client.margin)} margin
        </p>
      </div>
      <HealthBadge
        health={client.health}
        reason={client.healthReason}
        className="shrink-0"
      />
    </li>
  )
}
