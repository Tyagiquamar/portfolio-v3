"use client"

import { useState } from "react"
import { Cloud, Network } from "lucide-react"

const ICON_SLUGS: Record<string, string> = {
  Go: "go",
  TypeScript: "typescript",
  JavaScript: "javascript",
  Python: "python",
  "C++": "cplusplus",
  SQL: "postgresql",
  "Node.js": "nodedotjs",
  Express: "express",
  "REST APIs": "openapiinitiative",
  WebSockets: "socketdotio",
  "Event-driven systems": "apachekafka",
  PostgreSQL: "postgresql",
  MySQL: "mysql",
  MongoDB: "mongodb",
  Supabase: "supabase",
  Docker: "docker",
  Linux: "linux",
  Nginx: "nginx",
  Cloudflare: "cloudflare",
  Railway: "railway",
  Vercel: "vercel",
  Grafana: "grafana",
  Datadog: "datadog",
  OpenTelemetry: "opentelemetry",
  React: "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwindcss",
  "Rust (systems & OSS PRs)": "rust",
  "Solidity / Foundry": "solidity",
  "Low-latency market-data pipelines": "cplusplus",
  "GPUI native desktop apps": "rust",
}

function TechBadge({ label }: { label: string }) {
  const [failed, setFailed] = useState(false)
  const slug = ICON_SLUGS[label]

  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-muted/40 px-2 py-1 text-xs font-medium text-foreground">
      {label === "gRPC" ? (
        <Network className="size-3.5 shrink-0 text-muted-foreground" />
      ) : label === "AWS" ? (
        <Cloud className="size-3.5 shrink-0 text-muted-foreground" />
      ) : slug && !failed ? (
        <img
          src={`https://cdn.simpleicons.org/${slug}/71717a`}
          alt=""
          width={14}
          height={14}
          loading="eager"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="size-3.5 shrink-0 dark:brightness-0 dark:invert dark:opacity-85"
        />
      ) : null}
      <span>{label}</span>
    </span>
  )
}

export interface SkillGroup {
  readonly group: string
  readonly tier: string
  readonly items: readonly string[]
}

export function TechStackV3({
  categories,
}: {
  categories: readonly SkillGroup[]
}) {
  return (
    <div className="divide-y divide-line">
      {categories.map((cat, idx) => (
        <div
          key={cat.group}
          className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-start sm:gap-6"
        >
          <div className="flex w-48 shrink-0 items-baseline gap-2.5 pt-1">
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className="text-sm font-medium text-foreground">{cat.group}</h3>
            {cat.tier === "Exploring" && (
              <span className="rounded-sm border border-line px-1 py-0.5 font-mono text-[9px] uppercase text-muted-foreground">
                Lab
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-wrap gap-1.5">
            {cat.items.map((item) => (
              <TechBadge key={item} label={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
