import Link from "next/link"

import { LICENSE, UPSTREAM_REPO_URL } from "@/config/site"
import { PROFILE_META, USER } from "@/features/portfolio/data/user"

export function SiteFooterV3() {
  const year = new Date().getFullYear()

  return (
    <footer className="max-w-screen overflow-x-clip px-2">
      <div className="mx-auto border-x border-x-line md:max-w-3xl">
        <div className="screen-line-top screen-line-bottom before:z-1">
          <div className="stripe-divider h-10" />
        </div>

        <div className="screen-line-bottom flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-sm">
          <span className="font-medium text-foreground">{USER.displayName}</span>
          <span className="font-mono text-xs text-muted-foreground">
            Backend &amp; Systems Engineer · India (Global Remote)
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-px bg-line font-mono text-xs md:grid-cols-4">
          <div className="flex flex-col gap-1 bg-background px-4 py-3">
            <dt className="text-[0.625rem] uppercase tracking-wider text-muted-foreground">
              Explore
            </dt>
            <dd className="flex flex-col gap-1 text-foreground">
              <Link href="/oss" className="link-underline w-fit">
                OSS Explorer
              </Link>
              <Link href="/quant" className="link-underline w-fit">
                Quant Infra
              </Link>
              <Link href="/projects" className="link-underline w-fit">
                Projects
              </Link>
            </dd>
          </div>

          <div className="flex flex-col gap-1 bg-background px-4 py-3">
            <dt className="text-[0.625rem] uppercase tracking-wider text-muted-foreground">
              More
            </dt>
            <dd className="flex flex-col gap-1 text-foreground">
              <Link href="/blog" className="link-underline w-fit">
                Blog
              </Link>
              <Link href="/uses" className="link-underline w-fit">
                Uses
              </Link>
              <Link href="/resume" className="link-underline w-fit">
                Resume
              </Link>
            </dd>
          </div>

          <div className="flex flex-col gap-1 bg-background px-4 py-3">
            <dt className="text-[0.625rem] uppercase tracking-wider text-muted-foreground">
              Connect
            </dt>
            <dd className="flex flex-col gap-1 text-foreground">
              <a
                href={PROFILE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit"
              >
                GitHub
              </a>
              <a
                href={PROFILE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline w-fit"
              >
                LinkedIn
              </a>
              <Link href="/contact" className="link-underline w-fit">
                Contact
              </Link>
            </dd>
          </div>

          <div className="flex flex-col gap-1 bg-background px-4 py-3">
            <dt className="text-[0.625rem] uppercase tracking-wider text-muted-foreground">
              Feeds &amp; Info
            </dt>
            <dd className="flex flex-col gap-1 text-foreground">
              <Link href="/blog/rss" className="link-underline w-fit">
                RSS
              </Link>
              <Link href="/llms.txt" className="link-underline w-fit">
                llms.txt
              </Link>
              <Link href="/sitemap.xml" className="link-underline w-fit">
                Sitemap
              </Link>
            </dd>
          </div>
        </dl>

        <div className="screen-line-top flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] text-muted-foreground">
          <span>
            &copy; {year} {USER.displayName}. Built with Next.js, Tailwind CSS v4 &amp; Geist.
          </span>
          <span>
            Architecture inspired by{" "}
            <a
              href={UPSTREAM_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-foreground"
            >
              ncdai/chanhdai.com
            </a>{" "}
            (
            <a
              href={LICENSE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              MIT
            </a>
            )
          </span>
        </div>
      </div>
      <div className="h-6" />
    </footer>
  )
}
