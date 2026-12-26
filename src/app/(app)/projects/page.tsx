import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import { PORTFOLIO_PROJECTS } from "@/features/portfolio/data/projects-v3"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected engineering projects across distributed systems, quantitative trading infrastructure, DeFi routing, and full-stack AI applications.",
  alternates: { canonical: "/projects" },
}

export default function ProjectsPage() {
  const tracks = ["Systems", "Quant & DeFi", "Full-Stack & AI"] as const

  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="space-y-2 px-4 py-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Projects
          </h1>
          <p className="text-sm text-muted-foreground">
            {PORTFOLIO_PROJECTS.length} selected engineering projects with
            architectural notes, trade-offs, and honest implementation status.
            Completed, Phase 1 / WIP, and experimental scopes are labeled
            explicitly.
          </p>
        </div>
      </SectionPanel>

      {tracks.map((track) => {
        const items = PORTFOLIO_PROJECTS.filter((p) => p.track === track)
        if (items.length === 0) return null
        return (
          <div key={track}>
            <StripeDivider />
            <SectionPanel>
              <SectionHeader
                title={track}
                meta={`${items.length} ${items.length === 1 ? "project" : "projects"}`}
              />
              <div className="divide-y divide-line">
                {items.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group block px-4 py-4 transition-colors hover:bg-muted/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-medium text-foreground">
                            {project.title}
                          </h2>
                          <span className="rounded-sm border border-line bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                            {project.status}
                          </span>
                        </div>
                        <p className="text-sm text-foreground/90">
                          {project.tagline}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-sm border border-line bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                    </div>
                  </Link>
                ))}
              </div>
            </SectionPanel>
          </div>
        )
      })}
    </div>
  )
}
