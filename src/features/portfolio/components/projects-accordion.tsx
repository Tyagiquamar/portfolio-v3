"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronsUpDown, Code2, ExternalLink } from "lucide-react"

import { cn } from "@/lib/utils"
import { GithubIcon } from "@/components/brand-icons"
import type { PortfolioProject } from "@/features/portfolio/data/projects-v3"

export function ProjectsAccordion({
  projects,
}: {
  projects: PortfolioProject[]
}) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    if (projects[0]) initial[projects[0].slug] = true
    return initial
  })

  const toggle = (slug: string) => {
    setExpanded((prev) => ({ ...prev, [slug]: !prev[slug] }))
  }

  return (
    <div className="divide-y divide-line">
      {projects.map((project) => {
        const isOpen = Boolean(expanded[project.slug])
        const thumb = project.image || project.architectureImage

        return (
          <div key={project.slug} className="bg-background">
            {/* Row Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted/30">
              <button
                type="button"
                onClick={() => toggle(project.slug)}
                aria-expanded={isOpen}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={`${project.title} preview`}
                    width={36}
                    height={36}
                    className={cn(
                      "size-9 shrink-0 rounded-sm border border-line bg-zinc-950 object-cover",
                      thumb.endsWith(".svg") && "contrast-125"
                    )}
                  />
                ) : (
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-sm border border-line bg-muted/40 text-muted-foreground">
                    <Code2 className="size-4" />
                  </div>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-sm font-medium text-foreground sm:text-base">
                      {project.title}
                    </h3>
                    <span className="rounded-sm border border-line bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {project.track}
                    </span>
                    <span className="hidden rounded-sm border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
                      {project.status}
                    </span>
                  </div>
                  <p className="truncate font-mono text-[11px] text-muted-foreground">
                    {project.tagline}
                  </p>
                </div>
              </button>

              {/* Direct Live + GitHub + Expand Controls */}
              <div className="flex shrink-0 items-center gap-1">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={project.liveLabel || "Live demo"}
                    aria-label={`Open live demo for ${project.title}`}
                    className="inline-flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <ExternalLink className="size-3.5" />
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub repository"
                  aria-label={`Open GitHub repository for ${project.title}`}
                  className="inline-flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <GithubIcon className="size-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => toggle(project.slug)}
                  aria-label={
                    isOpen
                      ? `Collapse ${project.title}`
                      : `Expand ${project.title}`
                  }
                  className="inline-flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <ChevronsUpDown
                    className={cn(
                      "size-3.5 transition-colors",
                      isOpen && "text-foreground"
                    )}
                  />
                </button>
              </div>
            </div>

            {/* Expandable Details */}
            {isOpen && (
              <div className="border-t border-line/60 bg-muted/15 px-4 py-4 sm:pl-16">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1 space-y-3">
                    <p className="text-sm text-foreground/90">
                      {project.summary}
                    </p>

                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {project.implementation.slice(0, 3).map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-sm border border-line bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="link-underline inline-flex items-center gap-1 text-foreground"
                      >
                        Case study <ArrowUpRight className="size-3" />
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline inline-flex items-center gap-1 text-foreground"
                        >
                          {project.liveLabel || "Live demo"}{" "}
                          <ExternalLink className="size-3" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
                      >
                        GitHub <GithubIcon className="size-3" />
                      </a>
                    </div>
                  </div>

                  {thumb && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block shrink-0 overflow-hidden rounded-sm border border-line bg-zinc-950 transition-opacity hover:opacity-90 sm:w-44"
                    >
                      <img
                        src={thumb}
                        alt={`${project.title} screenshot`}
                        className={cn(
                          "h-28 w-full object-cover",
                          thumb.endsWith(".svg") && "contrast-125"
                        )}
                      />
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
