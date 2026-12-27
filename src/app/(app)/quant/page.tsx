import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, GitMerge, GitPullRequest } from "lucide-react"

import { cn } from "@/lib/utils"
import { RepoAvatar } from "@/components/repo-avatar"
import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import { QUANT_CONTRIBUTIONS } from "@/features/oss/data/featured"
import { loadGitHubSnapshot } from "@/features/oss/lib/load-github"
import { PORTFOLIO_PROJECTS } from "@/features/portfolio/data/projects-v3"

export const metadata: Metadata = {
  title: "Trading & Quantitative Infrastructure",
  description:
    "Open-source contributions and engineering projects focused on exchange connectivity, WebSocket reliability, numerical correctness, orderbook depth, and DeFi routing.",
  alternates: { canonical: "/quant" },
}

export default function QuantPage() {
  const snapshot = loadGitHubSnapshot()
  const quantProjects = PORTFOLIO_PROJECTS.filter((p) => p.track === "Quant & DeFi")
  const domains = [...new Set(QUANT_CONTRIBUTIONS.map((c) => c.domain))]

  const quantRepoStats = snapshot.repos
    .filter(
      (r) =>
        r.mergedCount > 0 &&
        [
          "c9s/bbgo",
          "thrasher-corp/gocryptotrader",
          "alpacahq/alpaca-py",
          "alpacahq/alpaca-trade-api-js",
          "cowprotocol/services",
          "QuantConnect/Lean",
        ].includes(r.repo)
    )
    .sort((a, b) => b.mergedCount - a.mergedCount)

  const openOnlyQuantRepos = snapshot.repos.filter(
    (r) => r.mergedCount === 0 && r.openCount > 0 && r.repo === "lifinance/sdk"
  )

  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="space-y-2 px-4 py-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Trading &amp; Quantitative Infrastructure
          </h1>
          <p className="text-sm text-muted-foreground">
            I focus on the software infrastructure behind quantitative trading:
            exchange connectivity, WebSocket lifecycle reliability, numerical
            correctness, concurrency, and orderbook processing. This page
            distinguishes open-source contributions from personal engineering
            projects and learning work.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Snapshot verified {snapshot.generatedAt.slice(0, 10)} ·{" "}
            {snapshot.totals.quantAndDefiMerged} merged PRs across trading,
            exchange, and DeFi repositories.
          </p>
        </div>

        <div className="screen-line-top grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
          {quantRepoStats.map((repo) => (
            <a
              key={repo.repo}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-background px-4 py-3 transition-colors hover:bg-muted/40"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <RepoAvatar org={repo.org} size={20} />
                  <span className="font-mono text-xs font-medium text-foreground">
                    {repo.repo}
                  </span>
                </div>
                <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground group-hover:text-foreground" />
              </div>
              <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1 text-[#8250df] dark:text-[#c297ff]">
                  <GitMerge className="size-3" />
                  {repo.mergedCount} merged
                </span>
                {repo.openCount > 0 && (
                  <span className="inline-flex items-center gap-1 text-[#1a7f37] dark:text-[#56d364]">
                    <GitPullRequest className="size-3" />
                    {repo.openCount} open
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
        {openOnlyQuantRepos.length > 0 && (
          <div className="screen-line-top flex flex-wrap items-center gap-2 px-4 py-2.5 font-mono text-xs text-muted-foreground">
            <span>Open / In Progress:</span>
            {openOnlyQuantRepos.map((repo) => (
              <a
                key={repo.repo}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-1.5 text-foreground"
              >
                <RepoAvatar org={repo.org} size={16} />
                <span>{repo.repo}</span>
                <span className="text-[#1a7f37] dark:text-[#56d364]">
                  ({repo.openCount} open)
                </span>
              </a>
            ))}
          </div>
        )}
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader
          title="Verified Contributions by Engineering Problem"
          meta="Merged and open PRs labeled explicitly"
        />
        <div className="divide-y divide-line">
          {domains.map((domain) => {
            const items = QUANT_CONTRIBUTIONS.filter((c) => c.domain === domain)
            return (
              <div key={domain} className="px-4 py-4">
                <h2 className="mb-3 font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {domain}
                </h2>
                <div className="space-y-3">
                  {items.map((item) => (
                    <a
                      key={item.url}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-3 rounded-sm border border-line bg-background p-3 transition-colors hover:bg-muted/40"
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <RepoAvatar org={item.repo.split("/")[0]} size={22} className="mt-0.5" />
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                            <span className="font-medium text-foreground">
                              {item.repo}#{item.prNumber}
                            </span>
                            <span
                              className={cn(
                                "inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 text-[10px] font-medium uppercase",
                                item.status === "merged"
                                  ? "border-[#8957e5]/35 bg-[#8957e5]/12 text-[#8250df] dark:border-[#a371f7]/35 dark:bg-[#a371f7]/15 dark:text-[#c297ff]"
                                  : "border-[#1a7f37]/35 bg-[#1a7f37]/12 text-[#1a7f37] dark:border-[#3fb950]/35 dark:bg-[#3fb950]/15 dark:text-[#56d364]"
                              )}
                            >
                              {item.status === "merged" ? (
                                <GitMerge className="size-2.5" />
                              ) : (
                                <GitPullRequest className="size-2.5" />
                              )}
                              {item.status}
                            </span>
                            <span className="text-muted-foreground">
                              {item.language}
                            </span>
                            <span className="text-muted-foreground">
                              {item.date}
                            </span>
                          </div>
                          <p className="text-sm font-medium text-foreground">
                            {item.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
                    </a>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader
          title="Personal Projects (Non-Production / Learning)"
          meta="Distinct from employer production work"
        />
        <div className="divide-y divide-line">
          {quantProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex items-start justify-between gap-3 px-4 py-4 transition-colors hover:bg-muted/40"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-medium text-foreground">
                    {project.title}
                  </h3>
                  <span className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{project.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-1 font-mono text-[11px] text-muted-foreground">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
            </Link>
          ))}
        </div>
      </SectionPanel>
    </div>
  )
}
