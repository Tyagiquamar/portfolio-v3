#!/usr/bin/env node
/**
 * Idempotent GitHub public contribution sync script for Tyagiquamar.
 *
 * Fetches merged, open, and closed-unmerged public pull requests using the
 * GitHub REST API (no token is ever written to disk or exposed to clients).
 * On API failure, preserves the existing snapshot in public/data/github-contributions.json.
 */

import fs from "node:fs"
import path from "node:path"

const USERNAME = process.env.GITHUB_USERNAME || "Tyagiquamar"
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ""
const OUT_FILE = path.resolve(
  process.cwd(),
  "public/data/github-contributions.json"
)

const HEADERS = {
  Accept: "application/vnd.github+json",
  "User-Agent": "quamar-portfolio-v3-sync",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
}

const CATEGORY_RULES = [
  {
    category: "Quantitative trading",
    match: [
      "c9s/bbgo",
      "bbgo",
      "nautechsystems/nautilus",
      "vnpy",
      "freqtrade",
      "hummingbot",
      "quant",
      "backtest",
      "indicator",
      "trading",
      "orderbook",
    ],
  },
  {
    category: "Exchange and brokerage infrastructure",
    match: [
      "alpacahq/",
      "thrasher-corp/gocryptotrader",
      "gocryptotrader",
      "ccxt",
      "exchange",
      "brokerage",
      "binance",
      "coinbase",
      "okx",
      "bybit",
      "kraken",
      "fixprotocol",
    ],
  },
  {
    category: "DeFi and blockchain",
    match: [
      "lifinance/",
      "arklabshq/enclave",
      "foundry",
      "solidity",
      "ethereum",
      "solana",
      "defi",
      "uniswap",
      "web3",
      "chain",
      "crypto",
      "enclave",
      "wallet",
      "bitcoin",
      "lightning",
    ],
  },
  {
    category: "Databases & Storage",
    match: [
      "dragonflydb/",
      "greptimeteam/greptimedb",
      "surrealdb/",
      "paradedb/",
      "helixdb/",
      "qdrant/",
      "typesense/",
      "facebookincubator/velox",
      "postgres",
      "mysql",
      "mongo",
      "redis",
      "clickhouse",
      "duckdb",
      "sqlite",
      "milvus",
      "weaviate",
      "lancedb",
      "database",
      "sql",
      "hydradb",
      "meilisearch",
    ],
  },
  {
    category: "Distributed systems",
    match: [
      "seaweedfs/",
      "feldera/",
      "temporalio/",
      "svix/",
      "nats",
      "kafka",
      "raft",
      "etcd",
      "grpc",
      "consensus",
      "workflow",
      "queue",
      "stream",
      "distributed",
      "cdc",
    ],
  },
  {
    category: "Cloud-native infrastructure",
    match: [
      "netbirdio/",
      "distribution/",
      "fastly/",
      "kubernetes",
      "docker",
      "containerd",
      "helm",
      "terraform",
      "traefik",
      "envoy",
      "istio",
      "cloudforet",
      "nginx",
      "proxy",
      "vpn",
      "wireguard",
      "caddy",
      "cilium",
    ],
  },
  {
    category: "AI and observability",
    match: [
      "openlit/",
      "openhands/",
      "openobserve/",
      "langfuse",
      "opentelemetry",
      "prometheus",
      "grafana",
      "prefect",
      "datadog",
      "llm",
      "agent",
      "mcp",
      "observability",
      "trace",
      "eval",
      "openai",
      "anthropic",
    ],
  },
  {
    category: "Developer Tooling & CLI",
    match: [
      "moonrepo/",
      "coder/",
      "microsoft/mimalloc",
      "cli",
      "compiler",
      "linter",
      "formatter",
      "devtools",
      "sdk",
      "vscode",
      "editor",
      "build",
      "bun",
      "vite",
      "turbo",
      "cargo",
      "eslint",
      "prooflinedev/",
      "allocator",
    ],
  },
  {
    category: "Backend frameworks",
    match: [
      "strapi/",
      "dreamshiftdev/",
      "makeplane/",
      "plane",
      "fastify",
      "express",
      "fiber",
      "gin",
      "echo",
      "axum",
      "actix",
      "django",
      "fastapi",
      "nestjs",
      "hono",
      "nextjs",
      "webhook",
    ],
  },
]

function classifyRepo(fullName, title = "", description = "") {
  const haystack = `${fullName} ${title} ${description}`.toLowerCase()
  const lowerName = fullName.toLowerCase()

  // Check exact repo/org prefix first for high precision
  for (const rule of CATEGORY_RULES) {
    if (rule.match.some((m) => lowerName.includes(m))) {
      return rule.category
    }
  }
  for (const rule of CATEGORY_RULES) {
    if (rule.match.some((m) => haystack.includes(m))) {
      return rule.category
    }
  }
  const dbStorage = [
    "spacetimedb",
    "open-glean",
    "reductstore",
    "hypercore",
    "bitkit-core",
    "storage",
    "cache",
    "store",
  ]
  const webRuntime = [
    "vikunja",
    "logto",
    "ratelimit",
    "tinacms",
    "appflowy",
    "openstatus",
    "nhost",
    "openmeter",
    "outpost",
    "kargo",
    "nautobot",
    "workers",
    "rotki",
    "allpay",
    "clawrouter",
    "auth",
    "cms",
    "api",
    "dashboard",
    "web",
  ]
  const toolingCli = [
    "fmtlib/",
    "cxxopts",
    "spirv",
    "xtensor",
    "pocoproject/",
    "date",
    "geos",
    "mega",
    "zstd",
    "tesseract",
    "tarit",
    "bagel",
    "typemove",
    "arkade-regtest",
    "elevenlabs",
    "cli",
    "sdk",
    "parser",
    "codec",
  ]
  if (dbStorage.some((k) => haystack.includes(k))) return "Databases & Storage"
  if (webRuntime.some((k) => haystack.includes(k)))
    return "Web & Runtime Infrastructure"
  if (toolingCli.some((k) => haystack.includes(k)))
    return "Developer Tooling & CLI"
  return "Other"
}

function repoFromUrl(repositoryUrl) {
  // https://api.github.com/repos/owner/repo
  const parts = repositoryUrl.split("/repos/")
  return parts[1] || repositoryUrl
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: HEADERS })
  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`GitHub API ${res.status} for ${url}: ${text.slice(0, 200)}`)
  }
  return res.json()
}

async function searchAllPrs(qualifier, maxItems = 1000) {
  const perPage = 100
  const items = []
  let totalCount = 0
  const maxPages = Math.ceil(maxItems / perPage)

  for (let page = 1; page <= maxPages; page++) {
    const q = encodeURIComponent(
      `author:${USERNAME} type:pr is:public ${qualifier}`
    )
    const url = `https://api.github.com/search/issues?q=${q}&sort=updated&order=desc&per_page=${perPage}&page=${page}`
    const data = await fetchJson(url)
    totalCount = data.total_count ?? totalCount
    const batch = data.items || []
    items.push(...batch)
    if (batch.length < perPage || items.length >= totalCount) {
      break
    }
    // Gentle spacing to avoid secondary rate limits
    await new Promise((r) => setTimeout(r, 250))
  }

  return { totalCount, items }
}

async function fetchRepoDetails(repoNames) {
  const details = new Map()
  if (!TOKEN) {
    return details
  }

  const unique = [...new Set(repoNames)].slice(0, 120)
  const chunkSize = 20

  for (let i = 0; i < unique.length; i += chunkSize) {
    const chunk = unique.slice(i, i + chunkSize)
    const aliases = chunk
      .map((fullName, idx) => {
        const [owner, name] = fullName.split("/")
        if (!owner || !name) return null
        return `r${idx}: repository(owner: ${JSON.stringify(owner)}, name: ${JSON.stringify(name)}) { nameWithOwner description stargazerCount primaryLanguage { name } }`
      })
      .filter(Boolean)
    if (aliases.length === 0) continue

    const query = `{ ${aliases.join("\n")} }`
    try {
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          ...HEADERS,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      })
      if (!res.ok) continue
      const json = await res.json()
      const data = json.data || {}
      for (const value of Object.values(data)) {
        if (value && value.nameWithOwner) {
          details.set(value.nameWithOwner.toLowerCase(), {
            nameWithOwner: value.nameWithOwner,
            description: value.description || "",
            stars: value.stargazerCount || 0,
            language: value.primaryLanguage?.name || "Other",
          })
        }
      }
    } catch {
      // Non-fatal metadata enrichment
    }
  }

  return details
}

async function main() {
  try {
    console.log(
      `Syncing GitHub public PRs for ${USERNAME} (auth=${TOKEN ? "yes" : "no"})...`
    )

    const [mergedRes, openRes, closedRes] = await Promise.all([
      searchAllPrs("is:merged", 1000),
      searchAllPrs("is:open", 300),
      fetchJson(
        `https://api.github.com/search/issues?q=${encodeURIComponent(
          `author:${USERNAME} type:pr is:public is:closed is:unmerged`
        )}&per_page=1`
      ),
    ])

    const prMap = new Map()
    const normalize = (item, status) => {
      const repo = repoFromUrl(item.repository_url)
      const [org] = repo.split("/")
      return {
        id: item.id,
        number: item.number,
        title: item.title,
        repo,
        org,
        url: item.html_url,
        status,
        createdAt: item.created_at,
        mergedAt: item.pull_request?.merged_at || null,
        updatedAt: item.updated_at,
        closedAt: item.closed_at || null,
        draft: Boolean(item.draft),
      }
    }

    for (const item of mergedRes.items) {
      prMap.set(item.html_url, normalize(item, "merged"))
    }
    for (const item of openRes.items) {
      if (!prMap.has(item.html_url)) {
        prMap.set(item.html_url, normalize(item, "open"))
      }
    }

    const prs = [...prMap.values()]
    // Exclude user's own personal repos from external OSS counts if desired,
    // while keeping them clearly flagged
    const externalPrs = prs.filter(
      (pr) => pr.org.toLowerCase() !== USERNAME.toLowerCase()
    )

    const repoNames = [...new Set(externalPrs.map((pr) => pr.repo))]
    const repoCountMap = new Map()
    for (const pr of externalPrs) {
      repoCountMap.set(pr.repo, (repoCountMap.get(pr.repo) || 0) + 1)
    }
    const topRepoNames = [...repoCountMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name)

    const repoDetails = await fetchRepoDetails(topRepoNames)

    const enrichedPrs = externalPrs
      .map((pr) => {
        const meta = repoDetails.get(pr.repo.toLowerCase())
        const description = meta?.description || ""
        const language = meta?.language || "Unknown"
        const category = classifyRepo(pr.repo, pr.title, description)
        return {
          ...pr,
          language,
          repoDescription: description,
          stars: meta?.stars ?? 0,
          category,
        }
      })
      .sort((a, b) => {
        const da = a.mergedAt || a.updatedAt || a.createdAt
        const db = b.mergedAt || b.updatedAt || b.createdAt
        return db.localeCompare(da)
      })

    const mergedPrs = enrichedPrs.filter((pr) => pr.status === "merged")
    const openPrs = enrichedPrs.filter((pr) => pr.status === "open")

    const reposMap = new Map()
    for (const pr of enrichedPrs) {
      const existing = reposMap.get(pr.repo) || {
        repo: pr.repo,
        org: pr.org,
        language: pr.language,
        description: pr.repoDescription,
        stars: pr.stars,
        category: pr.category,
        mergedCount: 0,
        openCount: 0,
        latestAt: pr.mergedAt || pr.updatedAt,
        url: `https://github.com/${pr.repo}`,
      }
      if (pr.status === "merged") existing.mergedCount++
      if (pr.status === "open") existing.openCount++
      const dt = pr.mergedAt || pr.updatedAt
      if (dt > existing.latestAt) existing.latestAt = dt
      reposMap.set(pr.repo, existing)
    }

    const repos = [...reposMap.values()].sort(
      (a, b) => b.mergedCount - a.mergedCount || b.stars - a.stars
    )

    const categoryCounts = {}
    const languageCounts = {}
    for (const pr of mergedPrs) {
      categoryCounts[pr.category] = (categoryCounts[pr.category] || 0) + 1
      if (pr.language && pr.language !== "Unknown") {
        languageCounts[pr.language] = (languageCounts[pr.language] || 0) + 1
      }
    }

    const uniqueMergedRepos = new Set(mergedPrs.map((p) => p.repo)).size
    const uniqueOrgs = new Set(mergedPrs.map((p) => p.org)).size
    const quantCount =
      (categoryCounts["Quantitative trading"] || 0) +
      (categoryCounts["Exchange and brokerage infrastructure"] || 0) +
      (categoryCounts["DeFi and blockchain"] || 0)

    const snapshot = {
      username: USERNAME,
      generatedAt: new Date().toISOString(),
      source: "github-rest-graphql-api",
      totals: {
        mergedAllPublic: mergedRes.totalCount,
        mergedExternal: mergedPrs.length,
        openExternal: openPrs.length,
        closedUnmergedAllPublic: closedRes.total_count ?? 0,
        uniqueMergedRepos,
        uniqueOrgs,
        quantAndDefiMerged: quantCount,
      },
      categories: Object.entries(categoryCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
      languages: Object.entries(languageCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count),
      repos,
      pullRequests: enrichedPrs,
    }

    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
    fs.writeFileSync(OUT_FILE, JSON.stringify(snapshot, null, 2) + "\n", "utf8")

    console.log(
      `Saved ${OUT_FILE}: ${snapshot.totals.mergedExternal} external merged PRs (${snapshot.totals.mergedAllPublic} total merged public), ${snapshot.totals.openExternal} open external PRs, ${uniqueMergedRepos} unique repos, ${uniqueOrgs} orgs.`
    )
  } catch (err) {
    console.error("GitHub sync failed:", err.message)
    if (fs.existsSync(OUT_FILE)) {
      console.log("Preserving existing snapshot file as fallback.")
      process.exit(0)
    }
    process.exit(1)
  }
}

main()
