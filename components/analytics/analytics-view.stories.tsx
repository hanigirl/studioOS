import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { AnalyticsView } from "./analytics-view"
import { ClientProfitabilityTable } from "./client-profitability-table"
import { analyticsByRange } from "./data"
import { LoadingState } from "./loading-state"
import { TooltipProvider } from "@/components/ui/tooltip"

const meta: Meta<typeof AnalyticsView> = {
  title: "Analytics/AnalyticsView",
  component: AnalyticsView,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Studio profitability & utilization page (`/analytics`). Time-range tabs (30D / 90D / YTD) drive KPI cards, the Revenue vs. Target chart, and the Client Profitability table. Supports `?state=loading` for QA.",
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof AnalyticsView>

export const Default: Story = {
  name: "Default 90D",
  args: {
    initialRange: "90D",
  },
}

export const Loading: Story = {
  render: () => <LoadingState />,
  parameters: {
    docs: {
      description: {
        story:
          "Skeleton matching header, KPI grid, chart card, and client table. Also reachable live via `/analytics?state=loading`.",
      },
    },
  },
}

export const Empty: Story = {
  render: () => (
    <TooltipProvider delayDuration={200}>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-sm text-muted-foreground">
            Studio profitability, revenue vs. target, and billable utilization
          </p>
        </div>
        <ClientProfitabilityTable
          range="30D"
          clients={analyticsByRange["30D"].clients}
          initialQuery="Acme"
          initialStatus="Critical"
        />
      </div>
    </TooltipProvider>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Client Profitability empty state when search + health filters match zero rows (e.g. "Acme" + Critical in 30D).',
      },
    },
  },
}
