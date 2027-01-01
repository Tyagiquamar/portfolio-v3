import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

import { GithubIcon } from "@/components/brand-icons"

import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import { PORTFOLIO_PROJECTS } from "@/features/portfolio/data/projects-v3"

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug)
  if (!project) return { title: "Project Not Found" }
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  }
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="screen-line-bottom px-4 py-2.5">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            All projects
          </Link>
        </div>

        <div className="space-y-3 px-4 py-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-sm border border-line bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {project.track}
            </span>
            <span className="rounded-sm border border-line px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
              {project.status}
            </span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </h1>
          <p className="text-sm text-muted-foreground">{project.tagline}</p>

          <div className="flex flex-wrap gap-2 pt-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-background px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
            >
              <GithubIcon className="size-3.5" />
              Source code
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm bg-foreground px-3 py-1.5 font-mono text-xs text-background transition-opacity hover:opacity-90"
              >
                {project.liveLabel || "Live demo"}
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </SectionPanel>

      {(project.image || project.architectureImage) && (
        <>
          <StripeDivider />
          <SectionPanel>
            <div className="space-y-4 p-4">
              {project.image && (
                <figure className="overflow-hidden rounded-sm border border-line">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full object-cover"
                  />
                </figure>
              )}
              {project.architectureImage && (
                <figure className="overflow-hidden rounded-sm border border-line bg-muted/20 p-2">
                  <img
                    src={project.architectureImage}
                    alt={`${project.title} architecture diagram`}
                    className="w-full"
                  />
                </figure>
              )}
            </div>
          </SectionPanel>
        </>
      )}

      <StripeDivider />

      <SectionPanel>
        <SectionHeader title="Overview &amp; Problem" />
        <div className="space-y-4 px-4 py-4 text-sm leading-relaxed text-foreground/90">
          <div>
            <h3 className="mb-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Overview
            </h3>
            <p>{project.overview}</p>
          </div>
          <div>
            <h3 className="mb-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Engineering Problem
            </h3>
            <p>{project.problem}</p>
          </div>
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader title="Architecture" />
        <ul className="space-y-2 px-4 py-4 text-sm text-foreground/90">
          {project.architecture.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-1 font-mono text-xs text-muted-foreground">
                0{i + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader title="Technology Choices" />
        <div className="divide-y divide-line">
          {project.techChoices.map((tc) => (
            <div key={tc.name} className="px-4 py-3 text-sm">
              <span className="font-mono text-xs font-medium text-foreground">
                {tc.name}
              </span>
              <p className="mt-0.5 text-muted-foreground">{tc.reason}</p>
            </div>
          ))}
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader title="Implementation, Challenges &amp; Trade-offs" />
        <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
          <div className="space-y-2 bg-background px-4 py-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Implementation Details
            </h3>
            <ul className="space-y-1.5 text-sm text-foreground/90">
              {project.implementation.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2 bg-background px-4 py-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Challenges
            </h3>
            <ul className="space-y-1.5 text-sm text-foreground/90">
              {project.challenges.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="screen-line-top space-y-2 px-4 py-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Trade-offs &amp; Scope
          </h3>
          <ul className="space-y-1.5 text-sm text-foreground/90">
            {project.tradeoffs.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="screen-line-top space-y-1 px-4 py-4">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Testing Strategy
          </h3>
          <p className="text-sm text-foreground/90">{project.testing}</p>
        </div>
      </SectionPanel>

      {project.benchmarks && (
        <>
          <StripeDivider />
          <SectionPanel>
            <SectionHeader
              title="Reproducible Benchmarks &amp; Proofs"
              meta={
                project.benchmarks.sourceUrl ? (
                  <a
                    href={project.benchmarks.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-foreground"
                  >
                    Source report &rarr;
                  </a>
                ) : undefined
              }
            />
            <div className="space-y-3 px-4 py-4 text-sm">
              <p className="text-foreground/90">{project.benchmarks.summary}</p>
              <p className="font-mono text-[11px] text-muted-foreground">
                {project.benchmarks.environment}
              </p>
              {project.benchmarks.command && (
                <pre className="overflow-x-auto rounded-sm border border-line bg-muted/40 px-3 py-2 font-mono text-xs text-foreground">
                  <code>{project.benchmarks.command}</code>
                </pre>
              )}
            </div>
            <div className="screen-line-top divide-y divide-line">
              {project.benchmarks.rows.map((row) => (
                <div
                  key={row.metric}
                  className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-2.5 text-sm"
                >
                  <span className="text-foreground/90">{row.metric}</span>
                  <div className="flex flex-wrap items-baseline gap-2 font-mono text-xs">
                    <span className="font-medium text-foreground">
                      {row.value}
                    </span>
                    {row.note && (
                      <span className="text-muted-foreground">({row.note})</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionPanel>
        </>
      )}
    </div>
  )
}
