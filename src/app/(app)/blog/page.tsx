import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Rss } from "lucide-react"

import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import { getAllBlogPosts } from "@/features/blog/lib/posts"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical writing and engineering notes on backend systems, distributed infrastructure, and quantitative trading software.",
  alternates: { canonical: "/blog" },
}

const UPCOMING_TOPICS = [
  "Debugging trading indicator edge cases in Go",
  "Improving backend latency through better system design",
  "Reliable WebSocket authentication and reconnection",
  "Contributing to distributed database projects",
  "Go concurrency lessons from open-source engineering",
  "Building high-throughput market-data pipelines",
]

export default function BlogPage() {
  const posts = getAllBlogPosts({ includeDrafts: false })

  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="flex flex-wrap items-start justify-between gap-3 px-4 py-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Technical Writing
            </h1>
            <p className="text-sm text-muted-foreground">
              Engineering notes powered by MDX with syntax highlighting, reading
              time, tags, and RSS. Only verified, published articles appear
              here; planned topics remain unpublished drafts.
            </p>
          </div>
          <Link
            href="/blog/rss"
            className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-background px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Rss className="size-3.5" />
            RSS
          </Link>
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader
          title="Published Articles"
          meta={`${posts.length} published`}
        />
        {posts.length === 0 ? (
          <div className="space-y-2 px-4 py-8 text-sm text-muted-foreground">
            <p>
              No articles are published yet. Rather than publishing placeholder
              or AI-generated essays, articles will be added here as they are
              written and verified.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-line">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex items-start justify-between gap-3 px-4 py-4 transition-colors hover:bg-muted/40"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readingTimeMinutes} min read</span>
                  </div>
                  <h2 className="text-base font-medium text-foreground">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {post.description}
                  </p>
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border border-line bg-muted/40 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
              </Link>
            ))}
          </div>
        )}
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader title="Draft Queue (Unpublished)" meta="Planned notes" />
        <ul className="divide-y divide-line">
          {UPCOMING_TOPICS.map((topic) => (
            <li
              key={topic}
              className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-muted-foreground"
            >
              <span>{topic}</span>
              <span className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[10px]">
                Draft
              </span>
            </li>
          ))}
        </ul>
      </SectionPanel>
    </div>
  )
}
