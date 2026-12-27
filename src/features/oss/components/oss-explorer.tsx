"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, GitMerge, GitPullRequest, Search } from "lucide-react"

import { cn } from "@/lib/utils"
import { RepoAvatar } from "@/components/repo-avatar"
import type { GitHubSnapshot } from "@/features/oss/types"

const PAGE_SIZE = 25

export function OssExplorer({ snapshot }: { snapshot: GitHubSnapshot }) {
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState("all")
  const [category, setCategory] = useState("all")
  const [status, setStatus] = useState<"all" | "merged" | "open">("merged")
  const [view, setView] = useState<"prs" | "repos">("prs")
  const [sort, setSort] = useState<"date" | "count">("date")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const languages = useMemo(() => {
    const set = new Set<string>()
    snapshot.pullRequests.forEach((p) => {
      if (p.language && p.language !== "Unknown") set.add(p.language)
    })
    return [...set].sort()
  }, [snapshot.pullRequests])

  const categories = useMemo(() => {
    const set = new Set<string>()
    snapshot.pullRequests.forEach((p) => {
      if (p.category) set.add(p.category)
    })
    return [...set].sort()
  }, [snapshot.pullRequests])

  const repoCountMap = useMemo(() => {
    const map = new Map<string, number>()
    snapshot.repos.forEach((r) => map.set(r.repo, r.mergedCount))
    return map
  }, [snapshot.repos])

  const filteredPrs = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = snapshot.pullRequests.filter((pr) => {
      if (status !== "all" && pr.status !== status) return false
      if (language !== "all" && pr.language !== language) return false
      if (category !== "all" && pr.category !== category) return false
      if (q) {
        const hay = `${pr.repo} ${pr.org} ${pr.title} ${pr.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return list.sort((a, b) => {
      if (sort === "count") {
        const ca = repoCountMap.get(a.repo) ?? 0
        const cb = repoCountMap.get(b.repo) ?? 0
        if (cb !== ca) return cb - ca
      }
      const da = a.mergedAt || a.updatedAt || a.createdAt
      const db = b.mergedAt || b.updatedAt || b.createdAt
      return db.localeCompare(da)
    })
  }, [snapshot.pullRequests, query, status, language, category, sort, repoCountMap])

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = snapshot.repos.filter((repo) => {
      if (status === "merged" && repo.mergedCount === 0) return false
      if (status === "open" && repo.openCount === 0) return false
      if (language !== "all" && repo.language !== language) return false
      if (category !== "all" && repo.category !== category) return false
      if (q) {
        const hay = `${repo.repo} ${repo.org} ${repo.description} ${repo.category}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return list.sort((a, b) => {
      if (sort === "date") {
        return b.latestAt.localeCompare(a.latestAt)
      }
      return b.mergedCount - a.mergedCount || b.openCount - a.openCount
    })
  }, [snapshot.repos, query, status, language, category, sort])

  const displayedPrs = filteredPrs.slice(0, visibleCount)
  const displayedRepos = filteredRepos.slice(0, visibleCount)

  return (
    <div>
      {/* Controls */}
      <div className="screen-line-bottom space-y-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-52 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setVisibleCount(PAGE_SIZE)
              }}
              placeholder="Search repository, title, or org..."
              aria-label="Search open-source contributions"
              className="h-8 w-full rounded-sm border border-line bg-background pr-3 pl-8 text-xs text-foreground placeholder:text-muted-foreground focus:border-foreground/40 focus:outline-none"
            />
          </div>

          <div className="inline-flex rounded-sm border border-line bg-muted/40 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => {
                setView("prs")
                setVisibleCount(PAGE_SIZE)
              }}
              className={cn(
                "rounded-[3px] px-2.5 py-1 transition-colors",
                view === "prs"
                  ? "bg-background font-medium text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Pull Requests ({filteredPrs.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setView("repos")
                setSort("count")
                setVisibleCount(PAGE_SIZE)
              }}
              className={cn(
                "rounded-[3px] px-2.5 py-1 transition-colors",
                view === "repos"
                  ? "bg-background font-medium text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Repositories ({filteredRepos.length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 font-mono text-xs sm:grid-cols-2 lg:grid-cols-4">
          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as "all" | "merged" | "open")
              setVisibleCount(PAGE_SIZE)
            }}
            className="h-8 w-full min-w-0 truncate rounded-sm border border-line bg-background px-2 text-foreground focus:outline-none"
          >
            <option value="merged">Status: Merged</option>
            <option value="open">Status: Open</option>
            <option value="all">Status: All</option>
          </select>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            className="h-8 w-full min-w-0 truncate rounded-sm border border-line bg-background px-2 text-foreground focus:outline-none"
          >
            <option value="all">Category: All</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by language"
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            className="h-8 w-full min-w-0 truncate rounded-sm border border-line bg-background px-2 text-foreground focus:outline-none"
          >
            <option value="all">Language: All</option>
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort results"
            value={sort}
            onChange={(e) => setSort(e.target.value as "date" | "count")}
            className="h-8 w-full min-w-0 truncate rounded-sm border border-line bg-background px-2 text-foreground focus:outline-none"
          >
            <option value="date">Sort: Most recent</option>
            <option value="count">Sort: Contribution count</option>
          </select>
        </div>
      </div>

      {/* Results */}
      {snapshot.source === "fallback-unavailable" ? (
        <div className="px-4 py-8 text-center text-sm text-muted-foreground">
          GitHub snapshot is temporarily unavailable. Check back after the next sync.
        </div>
      ) : view === "prs" ? (
        <div className="divide-y divide-line">
          {displayedPrs.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              No pull requests match your current filters.
            </div>
          ) : (
            displayedPrs.map((pr) => (
              <a
                key={pr.url}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted/40"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <RepoAvatar org={pr.org} size={22} className="mt-0.5" />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono text-xs font-medium text-foreground">
                        {pr.repo}#{pr.number}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase",
                          pr.status === "merged"
                            ? "border-[#8957e5]/35 bg-[#8957e5]/12 text-[#8250df] dark:border-[#a371f7]/35 dark:bg-[#a371f7]/15 dark:text-[#c297ff]"
                            : "border-[#1a7f37]/35 bg-[#1a7f37]/12 text-[#1a7f37] dark:border-[#3fb950]/35 dark:bg-[#3fb950]/15 dark:text-[#56d364]"
                        )}
                      >
                        {pr.status === "merged" ? (
                          <GitMerge className="size-2.5" />
                        ) : (
                          <GitPullRequest className="size-2.5" />
                        )}
                        {pr.status}
                      </span>
                      {pr.language && pr.language !== "Unknown" && (
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {pr.language}
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {pr.category}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/90 group-hover:text-foreground">
                      {pr.title}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {pr.mergedAt
                        ? `Merged ${pr.mergedAt.slice(0, 10)}`
                        : `Updated ${pr.updatedAt.slice(0, 10)}`}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </a>
            ))
          )}
          {displayedPrs.length < filteredPrs.length && (
            <div className="flex justify-center px-4 py-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="rounded-sm border border-line bg-background px-4 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
              >
                Load more ({filteredPrs.length - displayedPrs.length} remaining)
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="divide-y divide-line">
          {displayedRepos.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              No repositories match your current filters.
            </div>
          ) : (
            displayedRepos.map((repo) => (
              <a
                key={repo.repo}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted/40"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <RepoAvatar org={repo.org} size={24} className="mt-0.5" />
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono text-sm font-medium text-foreground">
                        {repo.repo}
                      </span>
                      {repo.language && repo.language !== "Unknown" && (
                        <span className="rounded-sm border border-line bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {repo.language}
                        </span>
                      )}
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {repo.category}
                      </span>
                    </div>
                    {repo.description && (
                      <p className="line-clamp-1 text-xs text-muted-foreground">
                        {repo.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted-foreground">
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
                      {repo.stars > 0 && <span>{repo.stars.toLocaleString()} stars</span>}
                      <span>Latest {repo.latestAt.slice(0, 10)}</span>
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </a>
            ))
          )}
          {displayedRepos.length < filteredRepos.length && (
            <div className="flex justify-center px-4 py-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="rounded-sm border border-line bg-background px-4 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
              >
                Load more ({filteredRepos.length - displayedRepos.length} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
