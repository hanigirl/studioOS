# studioOS — `/analytics` Microcopy Table (G2)

- **Feature:** `/analytics` — Studio Profitability & Team Utilization
- **Status:** Ready for Prototype (post-G1 approval, 26 Dec 2026)
- **Language & Currency:** English (LTR), USD (`$`)
- **Conventions:** Existing Studio OS Title Case for page/section/KPI/column headers (matching `StatCard`, `IncomeChart`, `HealthBadge`); sentence case for descriptions, subtitles, tooltips, empty states, and buttons; single ellipsis `…`; `·` separator; `vs.` with period; `tabular-nums` for all figures.

---

## 1. Page Shell & Global Time Range

| Element | Copy | Notes (behavior / state) | Max chars |
|---|---|---|---|
| Breadcrumb | `Studio OS / Analytics` | Existing shell header | 25 |
| Page title (`h1`) | `Analytics` | Matches sidebar nav item | 20 |
| Page subtitle | `Studio profitability, revenue vs. target, and billable utilization` | Desktop; hidden or wraps cleanly on 390px | 72 |
| Time-range tab 1 | `30D` | Controls KPIs, chart, and table (`aria-label="Last 30 days"`) | 4 |
| Time-range tab 2 | `90D` | Default active tab (`aria-label="Last 90 days"`) | 4 |
| Time-range tab 3 | `YTD` | Year to date (`aria-label="Year to date"`) | 4 |
| Loading container `aria-label` | `Loading analytics` | On Skeleton wrapper with `aria-busy="true"` | 24 |

---

## 2. KPI Stat Cards (`StatCard` × 4)

| Element | Copy | Notes (behavior / state) | Max chars |
|---|---|---|---|
| Card 1 label | `Monthly Revenue vs. Target` | Value format: `$84,200` | 30 |
| Card 1 delta (desktop) | `{+12.3%} vs. {$75k} target` | Emerald when `>= 0%`, red when `< 0%` | 26 |
| Card 1 delta (mobile `<640px`) | `{+12.3%} vs. {$75k}` | Compact pill beside value at 390px | 18 |
| Card 2 label | `Billable Utilization` | Value format: `78.4%` | 24 |
| Card 2 delta (desktop) | `{+3.4%} vs. {75%} target` | Emerald when `>= target`, amber/red below | 24 |
| Card 2 delta (mobile `<640px`) | `{+3.4%} vs. {75%}` | Compact pill beside value at 390px | 16 |
| Card 3 label | `Average Project Margin` | Value format: `34.2%` | 26 |
| Card 3 delta (desktop) | `{-1.8%} vs. prior period` | Replaces `prev` abbreviation | 24 |
| Card 3 delta (mobile `<640px`) | `{-1.8%} vs. prior` | Compact pill beside value at 390px | 16 |
| Card 4 label | `Outstanding Invoices` | Value format: `$18,450` | 24 |
| Card 4 delta (desktop) | `{n} overdue invoice` / `{n} overdue invoices` | Singular/plural; if `0`: `None overdue` | 22 |
| Card 4 delta (mobile `<640px`) | `{n} overdue` | If `0`: `All paid` | 12 |

---

## 3. Revenue vs. Target Chart (`ChartContainer` + `recharts`)

| Element | Copy | Notes (behavior / state) | Max chars |
|---|---|---|---|
| Card title | `Revenue vs. Target` | `text-base font-semibold` | 24 |
| Card subtitle | `Billed revenue vs. $75,000 monthly target · {range}` | `{range}` = `30D` / `90D` / `YTD` | 60 |
| Legend item 1 | `Revenue` | Bar series (`--chart-1`). **Remove `(--chart-1)` from Figma.** | 12 |
| Legend item 2 | `Target ($75k)` | Dashed reference line (`--chart-2`). **Remove `(--chart-2)` from Figma.** | 16 |
| Tooltip header | `{Month} · {range}` | e.g., `November · 90D` | 24 |
| Tooltip row 1 | `Revenue: {$84,200}` | Bold, `tabular-nums` | 24 |
| Tooltip row 2 | `Target: {$75,000} ({+$9,200} · {+12.3%})` | Emerald if `>= 0`, red if `< 0` | 42 |
| Y-axis ticks | `$0`, `$25k`, `$50k`, `$75k`, `$100k` | Compact currency format | 6 |

---

## 4. Client Profitability Table & Filters

| Element | Copy | Notes (behavior / state) | Max chars |
|---|---|---|---|
| Card title | `Client Profitability` | `text-base font-semibold` | 24 |
| Card subtitle (default) | `Margin breakdown by active client · Hover a badge for thresholds` | Unified `Health` wording (replaces `status badge`) | 68 |
| Card subtitle (filtered, `0` matches) | `0 clients match active filters` | Shown when search/health filter returns 0 rows | 36 |
| Card subtitle (filtered, `n > 0`) | `Showing {n} of {total} clients` | Optional when filter active | 32 |
| Search placeholder | `Search clients…` | Single ellipsis `…`, `aria-label="Search clients"` | 20 |
| Health filter trigger | `Health: {All \| Healthy \| At Risk \| Critical}` | Replaces `Status: All` to match `Health` column & `HealthBadge` | 20 |
| Health filter options | `All`, `Healthy`, `At Risk`, `Critical` | Matches `HealthBadge` values | 12 |
| Column 1 | `Client` | Left-aligned, `truncate` on narrow screens | 12 |
| Column 2 | `Revenue` | Right-aligned, `tabular-nums` | 12 |
| Column 3 | `Cost` | Right-aligned, `tabular-nums` | 12 |
| Column 4 | `Profit` | Right-aligned, `tabular-nums` | 12 |
| Column 5 | `Margin %` | Right-aligned, `tabular-nums`, bold | 12 |
| Column 6 | `Health` | Renders existing `HealthBadge` | 12 |
| Mobile row subtitle (`<640px`) | `{$32,400} · {43.8%} margin` | Drops `rev` abbreviation for clarity & fit at 390px | 28 |
| `HealthBadge` tooltip — Healthy | `Margin ≥ 30% · On target` | Passed as `reason` prop | 36 |
| `HealthBadge` tooltip — At Risk | `Margin 15–29% · Watch scope` | Passed as `reason` prop | 36 |
| `HealthBadge` tooltip — Critical | `Margin < 15% · Review pricing` | Passed as `reason` prop | 36 |

---

## 5. Empty State (`EmptyState`)

| Element | Copy | Notes (behavior / state) | Max chars |
|---|---|---|---|
| Empty title (filtered) | `No matching clients` | `text-sm font-semibold` | 24 |
| Empty description (search + health) | `No clients match "{query}" with {health} health in {range}.` | Max width `max-w-sm` (~384px) | 80 |
| Empty description (search only) | `No clients match "{query}" in {range}.` | When health filter is `All` | 64 |
| Empty description (health only) | `No {health} clients in {range}.` | When search query is empty | 48 |
| Empty description (no data) | `No client profitability data for {range} yet.` | Fallback if dataset is empty | 56 |
| Empty action button | `Clear filters` | `variant="outline"`, resets search + health filter | 16 |

---

## 6. Flags for Prototype

1. **Remove CSS token names from chart legend:** Figma shows `Revenue (--chart-1)` and `Target $75k (--chart-2)` — render `Revenue` and `Target ($75k)` instead.
2. **Unify `Health` terminology:** Use `Health: All` (not `Status: All`) on the filter Select so it matches the `Health` column header and `HealthBadge`.
3. **390px mobile fit:** Use the short KPI delta variants (`+12.3% vs. $75k`, `-1.8% vs. prior`, `3 overdue`) below `sm` (`640px`) and `{$32,400} · {43.8%} margin` on mobile client rows so badges never wrap or collide.
4. **Pluralization & ellipsis:** Handle `1 overdue invoice` vs. `3 overdue invoices`, and use single ellipsis `…` in `Search clients…`.
