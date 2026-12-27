"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

export function RepoAvatar({
  org,
  size = 20,
  className,
}: {
  org: string
  size?: number
  className?: string
}) {
  const [failed, setFailed] = useState(false)

  if (failed || !org) {
    return (
      <span
        style={{ width: size, height: size }}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-sm border border-line bg-muted font-mono text-[9px] font-medium uppercase text-muted-foreground",
          className
        )}
        aria-hidden="true"
      >
        {(org || "?").slice(0, 2)}
      </span>
    )
  }

  return (
    <img
      src={`https://github.com/${encodeURIComponent(org)}.png?size=${Math.max(size * 2, 48)}`}
      alt={`${org} avatar`}
      width={size}
      height={size}
      loading="eager"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className={cn(
        "shrink-0 rounded-sm border border-line bg-white/95 object-contain p-0.5 dark:bg-zinc-100",
        className
      )}
    />
  )
}
