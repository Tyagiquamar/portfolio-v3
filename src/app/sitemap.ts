import type { MetadataRoute } from "next"

import { SITE_INFO } from "@/config/site"
import { getAllBlogPosts } from "@/features/blog/lib/posts"
import { PORTFOLIO_PROJECTS } from "@/features/portfolio/data/projects-v3"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString()

  const staticRoutes = [
    "",
    "/oss",
    "/quant",
    "/projects",
    "/blog",
    "/uses",
    "/resume",
    "/contact",
  ].map((route) => ({
    url: `${SITE_INFO.url}${route}`,
    lastModified: now,
  }))

  const projectRoutes = PORTFOLIO_PROJECTS.map((project) => ({
    url: `${SITE_INFO.url}/projects/${project.slug}`,
    lastModified: now,
  }))

  const blogRoutes = getAllBlogPosts({ includeDrafts: false }).map((post) => ({
    url: `${SITE_INFO.url}/blog/${post.slug}`,
    lastModified: new Date(post.date).toISOString(),
  }))

  return [...staticRoutes, ...projectRoutes, ...blogRoutes]
}
