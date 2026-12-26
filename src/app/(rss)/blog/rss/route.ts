import { SITE_INFO } from "@/config/site"
import { getAllBlogPosts } from "@/features/blog/lib/posts"

export const dynamic = "force-static"

function escapeXml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;")
}

export function GET() {
  const posts = getAllBlogPosts({ includeDrafts: false })

  const items = posts
    .map(
      (post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(`${SITE_INFO.url}/blog/${post.slug}`)}</link>
      <guid>${escapeXml(`${SITE_INFO.url}/blog/${post.slug}`)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`
    )
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE_INFO.name)} Blog</title>
    <link>${escapeXml(`${SITE_INFO.url}/blog`)}</link>
    <description>${escapeXml(SITE_INFO.description)}</description>
    <language>en-us</language>
${items}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  })
}
