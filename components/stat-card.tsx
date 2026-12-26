import type { LucideIcon } from "lucide-react"
import { TrendingDown, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const iconColors = {
  emerald: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  blue:    "bg-blue-100    text-blue-600    dark:bg-blue-900/30    dark:text-blue-400",
  amber:   "bg-amber-100   text-amber-600   dark:bg-amber-900/30   dark:text-amber-400",
  violet:  "bg-violet-100  text-violet-600  dark:bg-violet-900/30  dark:text-violet-400",
} as const

const changeToneStyles = {
  emerald:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  amber:
    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  red: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  muted: "bg-muted text-muted-foreground",
} as const

export type StatChangeTone = keyof typeof changeToneStyles

interface StatCardProps {
  title: string
  value: string
  change: string
  /** Compact delta for viewports below `sm` (390px). Defaults to `change`. */
  changeMobile?: string
  icon: LucideIcon
  color?: keyof typeof iconColors
  /** Override auto-detect (+ → emerald, − → red, else muted). */
  changeTone?: StatChangeTone
}

function resolveChangeTone(change: string, override?: StatChangeTone): StatChangeTone {
  if (override) return override
  if (change.startsWith("+")) return "emerald"
  if (change.startsWith("-")) return "red"
  return "muted"
}

function ChangePill({
  text,
  tone,
  className,
}: {
  text: string
  tone: StatChangeTone
  className?: string
}) {
  const showUp = tone === "emerald" && text.startsWith("+")
  const showDown = tone === "red" && text.startsWith("-")
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
        changeToneStyles[tone],
        className
      )}
    >
      {showUp && <TrendingUp className="size-3" aria-hidden />}
      {showDown && <TrendingDown className="size-3" aria-hidden />}
      {text}
    </span>
  )
}

export function StatCard({
  title,
  value,
  change,
  changeMobile,
  icon: Icon,
  color = "blue",
  changeTone,
}: StatCardProps) {
  const tone = resolveChangeTone(change, changeTone)
  const mobile = changeMobile ?? change

  return (
    <Card className="transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-md">
      <CardContent className="p-6">
        <div className="mb-4 flex items-start justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className={cn("shrink-0 rounded-lg p-2", iconColors[color])}>
            <Icon className="size-4" aria-hidden />
          </div>
        </div>

        <p className="mb-3 text-2xl font-bold tracking-tight tabular-nums">
          {value}
        </p>

        <ChangePill text={change} tone={tone} className="hidden sm:inline-flex" />
        <ChangePill text={mobile} tone={tone} className="inline-flex sm:hidden" />
      </CardContent>
    </Card>
  )
}
