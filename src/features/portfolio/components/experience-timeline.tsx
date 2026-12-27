"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import type { ExperienceEntry } from "@/features/portfolio/data/achievements"

export function ExperienceTimeline({ entries }: { entries: ExperienceEntry[] }) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    entries.forEach((e, idx) => {
      initial[e.id] = idx < 2
    })
    return initial
  })

  const toggle = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="divide-y divide-line">
      {entries.map((entry) => {
        const isOpen = Boolean(expandedIds[entry.id])
        return (
          <div key={entry.id} className="px-4 py-4">
            <button
              type="button"
              onClick={() => toggle(entry.id)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-3 text-left"
            >
              <div className="flex min-w-0 items-start gap-3">
                {entry.logo ? (
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-line bg-white">
                    <img
                      src={entry.logo}
                      alt={`${entry.organization} logo`}
                      width={36}
                      height={36}
                      className={cn(
                        "size-full",
                        entry.id === "zomato"
                          ? "object-cover scale-110"
                          : entry.id === "itjobs"
                            ? "object-contain p-0.5 contrast-125"
                            : "object-contain p-0.5"
                      )}
                    />
                  </div>
                ) : (
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-sm border border-line bg-muted font-mono text-xs font-medium text-foreground">
                    {entry.organization.slice(0, 2).toUpperCase()}
                  </div>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="text-base font-medium text-foreground">
                      {entry.organization}
                    </h3>
                    {entry.current && (
                      <span className="inline-flex items-center gap-1 rounded-sm border border-line bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] font-medium text-foreground">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {entry.role} · {entry.employmentType}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                    {entry.dates} · {entry.location}
                  </p>
                </div>
              </div>

              <ChevronDown
                className={cn(
                  "mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </button>

            {isOpen && (
              <div className="mt-3 pl-12">
                <p className="text-sm text-muted-foreground">{entry.summary}</p>
                <ul className="mt-2.5 space-y-1.5 text-sm text-foreground/90">
                  {entry.achievements.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {entry.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-sm border border-line bg-muted/40 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
