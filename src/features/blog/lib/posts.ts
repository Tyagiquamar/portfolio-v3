import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { z } from "zod"

const BLOG_DIR = path.resolve(process.cwd(), "content/blog")

const frontmatterSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
})

export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  draft: boolean
  readingTimeMinutes: number
  content: string
}

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 220))
}

export function getAllBlogPosts({ includeDrafts = false } = {}): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return []

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))

  const posts: BlogPost[] = []

  for (const file of files) {
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8")
    const { data, content } = matter(raw)
    const parsed = frontmatterSchema.safeParse(data)
    if (!parsed.success) continue
    if (parsed.data.draft && !includeDrafts) continue

    posts.push({
      slug: file.replace(/\.mdx?$/, ""),
      title: parsed.data.title,
      description: parsed.data.description,
      date: parsed.data.date,
      tags: parsed.data.tags,
      draft: parsed.data.draft,
      readingTimeMinutes: estimateReadingTime(content),
      content,
    })
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

export function getBlogPostBySlug(slug: string): BlogPost | null {
  const posts = getAllBlogPosts({ includeDrafts: false })
  return posts.find((p) => p.slug === slug) || null
}
