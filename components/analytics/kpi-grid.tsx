import { StatCard } from "@/components/stat-card"
import { cn } from "@/lib/utils"
import type { AnalyticsKpi } from "./types"

export function KpiGrid({
  kpis,
  className,
}: {
  kpis: AnalyticsKpi[]
  className?: string
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {kpis.map((kpi) => (
        <StatCard
          key={kpi.id}
          title={kpi.title}
          value={kpi.value}
          change={kpi.change}
          changeMobile={kpi.changeMobile}
          icon={kpi.icon}
          color={kpi.color}
          changeTone={kpi.changeTone}
        />
      ))}
    </div>
  )
}
