import { describe, expect, it } from "vitest"

import { loadGitHubSnapshot } from "./load-github"

describe("GitHub snapshot", () => {
  it("loads a valid snapshot with unique PR URLs", () => {
    const snapshot = loadGitHubSnapshot()
    expect(snapshot.username).toBe("Tyagiquamar")
    expect(snapshot.totals.mergedExternal).toBeGreaterThan(0)
    expect(snapshot.totals.uniqueMergedRepos).toBeGreaterThan(0)

    const urls = new Set(snapshot.pullRequests.map((p) => p.url))
    expect(urls.size).toBe(snapshot.pullRequests.length)
  })
})
