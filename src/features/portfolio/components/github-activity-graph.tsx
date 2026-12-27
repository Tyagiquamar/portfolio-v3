"use client"

import { useMemo } from "react"
import { ArrowUpRight } from "lucide-react"

import { PROFILE_META } from "@/features/portfolio/data/user"

export interface ActivityPoint {
  date: string
  label: string
  count: number
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return ""
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`

  let d = `M ${points[0].x} ${points[0].y}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1]

    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }
  return d
}

export function GitHubActivityGraph({
  dates,
  verifiedDate,
}: {
  dates: string[]
  verifiedDate: string
}) {
  const series: ActivityPoint[] = useMemo(() => {
    const counts = new Map<string, number>()
    for (const iso of dates) {
      const day = iso.slice(0, 10)
      counts.set(day, (counts.get(day) || 0) + 1)
    }

    const end = new Date(`${verifiedDate}T00:00:00Z`)
    const points: ActivityPoint[] = []
    for (let i = 29; i >= 0; i--) {
      const dt = new Date(end)
      dt.setUTCDate(end.getUTCDate() - i)
      const key = dt.toISOString().slice(0, 10)
      const label = dt.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      })
      points.push({
        date: key,
        label,
        count: counts.get(key) || 0,
      })
    }
    return points
  }, [dates, verifiedDate])

  const maxCount = Math.max(4, ...series.map((p) => p.count))
  const yStep = Math.ceil(maxCount / 4)
  const yMax = yStep * 4
  const total30d = series.reduce((sum, p) => sum + p.count, 0)

  const W = 720
  const H = 220
  const PAD_L = 40
  const PAD_R = 16
  const PAD_T = 20
  const PAD_B = 34
  const chartW = W - PAD_L - PAD_R
  const chartH = H - PAD_T - PAD_B

  const coords = series.map((p, idx) => ({
    x: PAD_L + (idx / Math.max(1, series.length - 1)) * chartW,
    y: PAD_T + chartH - (p.count / yMax) * chartH,
    ...p,
  }))

  const linePath = buildSmoothPath(coords)
  const yTicks = [0, 1, 2, 3, 4].map((i) => i * yStep)

  return (
    <div>
      <div className="screen-line-bottom flex items-center justify-between gap-2 px-4 py-2.5">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          GitHub PR Activity (Last 30 Days)
        </span>
        <a
          href={PROFILE_META.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
        >
          View engineering activity <ArrowUpRight className="size-3" />
        </a>
      </div>

      <div className="p-3 sm:p-4">
        <div className="overflow-hidden rounded-sm border border-line bg-background px-2 py-3 sm:px-4">
          <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2 px-2">
            <span className="text-sm font-medium text-[#0284c7] dark:text-[#7dd3fc]">
              Mohd Quamar Tyagi&apos;s Contribution Graph
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {total30d} PR events · synced {verifiedDate}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label="30-day GitHub pull request activity line chart"
          >
            {/* Horizontal dashed grid lines + Y labels */}
            {yTicks.map((val) => {
              const y = PAD_T + chartH - (val / yMax) * chartH
              return (
                <g key={val}>
                  <line
                    x1={PAD_L}
                    x2={W - PAD_R}
                    y1={y}
                    y2={y}
                    className="stroke-line"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + 3}
                    textAnchor="end"
                    fontSize="10"
                    className="fill-muted-foreground font-mono"
                  >
                    {val}
                  </text>
                </g>
              )
            })}

            {/* Vertical dashed grid lines + X day labels */}
            {coords.map((pt, idx) => (
              <g key={pt.date}>
                {idx % 2 === 0 && (
                  <line
                    x1={pt.x}
                    x2={pt.x}
                    y1={PAD_T}
                    y2={PAD_T + chartH}
                    className="stroke-line/60"
                    strokeDasharray="3 3"
                    strokeWidth="1"
                  />
                )}
                {(idx % 5 === 0 || idx === coords.length - 1) && (
                  <text
                    x={pt.x}
                    y={H - 12}
                    textAnchor={
                      idx === 0
                        ? "start"
                        : idx === coords.length - 1
                          ? "end"
                          : "middle"
                    }
                    fontSize="10"
                    className="fill-muted-foreground font-mono"
                  >
                    {pt.label}
                  </text>
                )}
              </g>
            ))}

            {/* Smooth line */}
            <path
              d={linePath}
              fill="none"
              className="stroke-[#0284c7] dark:stroke-[#7dd3fc]"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {coords.map((pt) => (
              <circle
                key={`dot-${pt.date}`}
                cx={pt.x}
                cy={pt.y}
                r={pt.count > 0 ? 3 : 2}
                className="fill-background stroke-[#0284c7] dark:fill-zinc-100 dark:stroke-[#38bdf8]"
                strokeWidth="1.5"
              >
                <title>{`${pt.date}: ${pt.count} PR ${pt.count === 1 ? "event" : "events"}`}</title>
              </circle>
            ))}
          </svg>
        </div>
      </div>
    </div>
  )
}
