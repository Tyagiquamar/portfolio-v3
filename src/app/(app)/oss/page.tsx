import type { Metadata } from "next"
import { ArrowUpRight, GitMerge } from "lucide-react"

import { RepoAvatar } from "@/components/repo-avatar"

import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import { OssExplorer } from "@/features/oss/components/oss-explorer"
import { FEATURED_CONTRIBUTIONS } from "@/features/oss/data/featured"
import { loadGitHubSnapshot } from "@/features/oss/lib/load-github"

export const metadata: Metadata = {
  title: "Open-Source Contributions",
  description:
    "Interactive explorer of verified public open-source pull requests across databases, distributed systems, quantitative trading, and developer tooling.",
  alternates: { canonical: "/oss" },
}

export default function OssPage() {
  const snapshot = loadGitHubSnapshot()
  const verifiedDate = snapshot.generatedAt.slice(0, 10)
  const sortedFeatured = [...FEATURED_CONTRIBUTIONS].sort((a, b) =>
    b.mergedAt.localeCompare(a.mergedAt)
  )

  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="space-y-2 px-4 py-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Open-Source Contributions
          </h1>
          <p className="text-sm text-muted-foreground">
            Verified public pull requests authored by{" "}
            <a
              href="https://github.com/Tyagiquamar"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-mono text-foreground"
            >
              @Tyagiquamar
            </a>{" "}
            across external repositories, fetched via the GitHub API and stored
            as a versioned fallback snapshot.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Last verified snapshot: {verifiedDate}
          </p>
        </div>

        <div className="screen-line-top grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
          <div className="bg-background px-4 py-3">
            <div className="font-mono text-xl font-semibold tabular-nums text-foreground">
              {snapshot.totals.mergedExternal}
            </div>
            <div className="text-xs text-muted-foreground">External merged</div>
          </div>
          <div className="bg-background px-4 py-3">
            <div className="font-mono text-xl font-semibold tabular-nums text-foreground">
              {snapshot.totals.uniqueMergedRepos}
            </div>
            <div className="text-xs text-muted-foreground">Unique repos</div>
          </div>
          <div className="bg-background px-4 py-3">
            <div className="font-mono text-xl font-semibold tabular-nums text-foreground">
              {snapshot.totals.uniqueOrgs}
            </div>
            <div className="text-xs text-muted-foreground">Organizations</div>
          </div>
          <div className="bg-background px-4 py-3">
            <div className="font-mono text-xl font-semibold tabular-nums text-foreground">
              {snapshot.totals.openExternal}
            </div>
            <div className="text-xs text-muted-foreground">Currently open</div>
          </div>
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader
          title="Category Breakdown"
          meta="External merged PRs only"
        />
        <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
          {snapshot.categories.map((cat) => (
            <div
              key={cat.name}
              className="flex items-center justify-between bg-background px-4 py-2.5 text-sm"
            >
              <span className="text-foreground/90">{cat.name}</span>
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {cat.count}
              </span>
            </div>
          ))}
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader
          title="Featured Engineering Contributions"
          meta={`${FEATURED_CONTRIBUTIONS.length} selected merged PRs`}
        />
        <div className="divide-y divide-line">
          {sortedFeatured.map((item) => (
            <article key={item.url} className="space-y-2 px-4 py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-2.5">
                  <RepoAvatar org={item.repo.split("/")[0]} size={24} className="mt-0.5" />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="font-medium text-foreground">
                        {item.repo}#{item.prNumber}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-sm border border-[#8957e5]/35 bg-[#8957e5]/12 px-1.5 py-0.5 text-[10px] font-medium uppercase text-[#8250df] dark:border-[#a371f7]/35 dark:bg-[#a371f7]/15 dark:text-[#c297ff]">
                        <GitMerge className="size-2.5" />
                        merged
                      </span>
                      <span className="rounded-sm border border-line bg-muted/40 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                        {item.language}
                      </span>
                      <span className="text-muted-foreground">{item.mergedAt}</span>
                    </div>
                    <h3 className="mt-1 text-base font-medium text-foreground">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${item.repo} PR ${item.prNumber}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-line px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  PR <ArrowUpRight className="size-3" />
                </a>
              </div>
              <dl className="grid grid-cols-1 gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-foreground/70">
                    Problem
                  </dt>
                  <dd className="mt-0.5">{item.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-foreground/70">
                    Change
                  </dt>
                  <dd className="mt-0.5">{item.change}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-foreground/70">
                    Why it matters
                  </dt>
                  <dd className="mt-0.5">{item.whyItMatters}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader
          title="Contribution Explorer"
          meta="No duplicate PR counting"
        />
        <OssExplorer snapshot={snapshot} />
      </SectionPanel>
    </div>
  )
}
