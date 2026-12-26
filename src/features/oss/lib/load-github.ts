import fs from "node:fs"
import path from "node:path"

import { githubSnapshotSchema, type GitHubSnapshot } from "../types"

export function loadGitHubSnapshot(): GitHubSnapshot {
  const filePath = path.resolve(
    process.cwd(),
    "public/data/github-contributions.json"
  )

  try {
    const raw = fs.readFileSync(filePath, "utf8")
    const parsed = JSON.parse(raw)
    return githubSnapshotSchema.parse(parsed)
  } catch {
    return {
      username: "Tyagiquamar",
      generatedAt: "2026-12-26T00:00:00.000Z",
      source: "fallback-unavailable",
      totals: {
        mergedAllPublic: 0,
        mergedExternal: 0,
        openExternal: 0,
        closedUnmergedAllPublic: 0,
        uniqueMergedRepos: 0,
        uniqueOrgs: 0,
        quantAndDefiMerged: 0,
      },
      categories: [],
      languages: [],
      repos: [],
      pullRequests: [],
    }
  }
}
