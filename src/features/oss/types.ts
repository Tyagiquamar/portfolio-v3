import { z } from "zod"

export const ossPullRequestSchema = z.object({
  id: z.number(),
  number: z.number(),
  title: z.string(),
  repo: z.string(),
  org: z.string(),
  url: z.string().url(),
  status: z.enum(["merged", "open"]),
  createdAt: z.string(),
  mergedAt: z.string().nullable(),
  updatedAt: z.string(),
  closedAt: z.string().nullable(),
  draft: z.boolean().optional(),
  language: z.string(),
  repoDescription: z.string(),
  stars: z.number(),
  category: z.string(),
})

export const ossRepoSummarySchema = z.object({
  repo: z.string(),
  org: z.string(),
  language: z.string(),
  description: z.string(),
  stars: z.number(),
  category: z.string(),
  mergedCount: z.number(),
  openCount: z.number(),
  latestAt: z.string(),
  url: z.string().url(),
})

export const githubSnapshotSchema = z.object({
  username: z.string(),
  generatedAt: z.string(),
  source: z.string(),
  totals: z.object({
    mergedAllPublic: z.number(),
    mergedExternal: z.number(),
    openExternal: z.number(),
    closedUnmergedAllPublic: z.number(),
    uniqueMergedRepos: z.number(),
    uniqueOrgs: z.number(),
    quantAndDefiMerged: z.number(),
  }),
  categories: z.array(z.object({ name: z.string(), count: z.number() })),
  languages: z.array(z.object({ name: z.string(), count: z.number() })),
  repos: z.array(ossRepoSummarySchema),
  pullRequests: z.array(ossPullRequestSchema),
})

export type OssPullRequest = z.infer<typeof ossPullRequestSchema>
export type OssRepoSummary = z.infer<typeof ossRepoSummarySchema>
export type GitHubSnapshot = z.infer<typeof githubSnapshotSchema>

export interface FeaturedContribution {
  repo: string
  prNumber: number
  url: string
  title: string
  language: string
  category: string
  mergedAt: string
  problem: string
  change: string
  whyItMatters: string
  evidence: string
}

export interface QuantContributionItem {
  repo: string
  prNumber: number
  url: string
  title: string
  language: string
  status: "merged" | "open"
  date: string
  domain: string
  summary: string
}
