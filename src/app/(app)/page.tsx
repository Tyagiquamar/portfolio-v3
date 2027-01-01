import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, FileText, GitMerge, Mail, MapPin } from "lucide-react"

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { PhoenixAmbient } from "@/components/phoenix-ambient"
import { RepoAvatar } from "@/components/repo-avatar"
import { QtMarkIsometric } from "@/features/portfolio/components/qt-mark-isometric"
import type { ProfilePage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { SITE_OPEN_GRAPH } from "@/config/site"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import { ExperienceTimeline } from "@/features/portfolio/components/experience-timeline"
import { GitHubActivityGraph } from "@/features/portfolio/components/github-activity-graph"
import { ProjectsAccordion } from "@/features/portfolio/components/projects-accordion"
import { TechStackV3 } from "@/features/portfolio/components/tech-stack-v3"
import {
  CP_PROFILES,
  EDUCATION_RECORDS,
  EXPERIENCE_ENTRIES,
  SKILL_CATEGORIES,
} from "@/features/portfolio/data/achievements"
import { PORTFOLIO_PROJECTS } from "@/features/portfolio/data/projects-v3"
import { PROFILE_META, USER } from "@/features/portfolio/data/user"
import { FEATURED_CONTRIBUTIONS } from "@/features/oss/data/featured"
import { loadGitHubSnapshot } from "@/features/oss/lib/load-github"

export const metadata: Metadata = {
  title: {
    absolute: `${USER.displayName} | Backend & Systems Engineer`,
  },
  alternates: { canonical: "/" },
  openGraph: SITE_OPEN_GRAPH,
}

export default function HomePage() {
  const snapshot = loadGitHubSnapshot()
  const verifiedDate = snapshot.generatedAt.slice(0, 10)
  const topRepos = snapshot.repos.slice(0, 8)
  const featuredPrs = [...FEATURED_CONTRIBUTIONS]
    .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
    .slice(0, 6)

  const profileJsonLd: WithContext<ProfilePage> = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    dateCreated: new Date(USER.dateCreated).toISOString(),
    dateModified: new Date().toISOString(),
    mainEntity: { "@id": JSON_LD_ID.person },
  }

  return (
    <>
      <JsonLdScript data={profileJsonLd} />

      <div className="mx-auto md:max-w-3xl">
        {/* Interactive 3D Isometric Hero + Profile Header */}
        <SectionPanel className="screen-line-top-none overflow-x-clip">
          <div className="screen-line-bottom relative overflow-hidden px-3 pt-2 pb-0 sm:px-6 sm:pt-3">
            <PhoenixAmbient className="absolute top-3 left-3 z-10 hidden sm:block lg:top-5 lg:left-4" />
            <QtMarkIsometric />
          </div>

          <div className="flex flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:gap-6">
            <img
              src={USER.avatar}
              alt={USER.displayName}
              width={112}
              height={112}
              className="size-24 shrink-0 rounded-full border border-line object-cover sm:size-28"
            />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {USER.displayName}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  {PROFILE_META.availability}
                </span>
              </div>

              <p className="font-mono text-xs text-foreground/90 sm:text-sm">
                {PROFILE_META.headline}
              </p>

              <p className="text-sm text-muted-foreground">
                {PROFILE_META.secondaryPositioning}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {PROFILE_META.location}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <a
                  href={PROFILE_META.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-background px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
                >
                  <GithubIcon className="size-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE_META.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-background px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
                >
                  <LinkedinIcon className="size-3.5" />
                  LinkedIn
                </a>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-background px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
                >
                  <FileText className="size-3.5" />
                  Resume
                </Link>
                <a
                  href={`mailto:${PROFILE_META.email}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-background px-2.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
                >
                  <Mail className="size-3.5" />
                  Email
                </a>
              </div>
            </div>
          </div>
          <div className="screen-line-top grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
            <a
              href="#experience"
              className="group bg-background px-4 py-3 transition-colors hover:bg-muted/40"
            >
              <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Zomato · SDE-1 Backend
              </div>
              <p className="mt-0.5 text-sm text-foreground">
                <span className="font-mono font-semibold">~5×</span> p90 latency
                improvement ·{" "}
                <span className="font-mono font-semibold">~80%</span> manual
                ticket ops automated
              </p>
            </a>
            <a
              href="#experience"
              className="group bg-background px-4 py-3 transition-colors hover:bg-muted/40"
            >
              <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                Takkada · Founding Engineer
              </div>
              <p className="mt-0.5 text-sm text-foreground">
                Sole developer owning production SMB accounting &amp; ERP
                platform (PaySaathi)
              </p>
            </a>
          </div>
        </SectionPanel>

        <StripeDivider />

        {/* Verified Stats Strip */}
        <SectionPanel id="stats">
          <SectionHeader
            title="Verified Highlights"
            meta={`GitHub synced ${verifiedDate}`}
          />
          <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            <Link
              href="/oss"
              className="group bg-background px-4 py-4 transition-colors hover:bg-muted/40"
            >
              <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                {snapshot.totals.mergedExternal}
              </div>
              <div className="mt-1 text-xs text-muted-foreground group-hover:text-foreground">
                External merged PRs
              </div>
            </Link>
            <Link
              href="/oss"
              className="group bg-background px-4 py-4 transition-colors hover:bg-muted/40"
            >
              <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                {snapshot.totals.uniqueMergedRepos}
              </div>
              <div className="mt-1 text-xs text-muted-foreground group-hover:text-foreground">
                Unique repositories
              </div>
            </Link>
            <Link
              href="/quant"
              className="group bg-background px-4 py-4 transition-colors hover:bg-muted/40"
            >
              <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                {snapshot.totals.quantAndDefiMerged}
              </div>
              <div className="mt-1 text-xs text-muted-foreground group-hover:text-foreground">
                Trading &amp; DeFi PRs
              </div>
            </Link>
            <Link
              href="#competitive-programming"
              className="group bg-background px-4 py-4 transition-colors hover:bg-muted/40"
            >
              <div className="font-mono text-2xl font-semibold tabular-nums text-foreground">
                2400+
              </div>
              <div className="mt-1 text-xs text-muted-foreground group-hover:text-foreground">
                LeetCode · Top 0.6%
              </div>
            </Link>
          </div>
        </SectionPanel>

        <StripeDivider />

        {/* About */}
        <SectionPanel id="about">
          <SectionHeader title="About" />
          <div className="space-y-3 px-4 py-4 text-sm leading-relaxed text-foreground/90">
            <p>
              I&apos;m a software engineer and competitive programmer focused on
              backend systems, infrastructure and open-source engineering.
              Previously, I worked on backend services at Zomato and contributed
              to cloud-native infrastructure through the Linux Foundation&apos;s
              LFX Mentorship program.
            </p>
            <p>
              I&apos;m particularly interested in distributed systems, databases,
              trading infrastructure and building reliable software that performs
              well under real-world workloads.
            </p>
          </div>
        </SectionPanel>

        <StripeDivider />

        {/* Open Source Snapshot */}
        <SectionPanel id="open-source">
          <SectionHeader
            title="Open Source"
            meta={
              <Link href="/oss" className="link-underline text-foreground">
                Explore all {snapshot.totals.mergedExternal} PRs &rarr;
              </Link>
            }
          />
          <div className="screen-line-bottom grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {topRepos.map((repo) => (
              <a
                key={repo.repo}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-2 bg-background px-3 py-2.5 transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center gap-2">
                  <RepoAvatar org={repo.org} size={20} />
                  <span className="truncate font-mono text-xs font-medium text-foreground">
                    {repo.repo.split("/")[1]}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                  <GitMerge className="size-3 text-[#8957e5] dark:text-[#a371f7]" />
                  <span className="text-[#8250df] dark:text-[#a371f7]">
                    {repo.mergedCount} merged
                  </span>
                  <span>· {repo.language}</span>
                </span>
              </a>
            ))}
          </div>
          <div className="divide-y divide-line">
            {featuredPrs.map((pr) => (
              <a
                key={pr.url}
                href={pr.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted/40"
              >
                <div className="flex min-w-0 items-start gap-2.5">
                  <RepoAvatar org={pr.repo.split("/")[0]} size={20} className="mt-0.5" />
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="font-medium text-foreground">
                        {pr.repo}#{pr.prNumber}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-sm border border-[#8957e5]/35 bg-[#8957e5]/12 px-1.5 py-0.5 text-[10px] font-medium uppercase text-[#8250df] dark:border-[#a371f7]/35 dark:bg-[#a371f7]/15 dark:text-[#c297ff]">
                        <GitMerge className="size-2.5" />
                        merged
                      </span>
                      <span className="text-muted-foreground">{pr.language}</span>
                      <span className="text-muted-foreground">{pr.mergedAt}</span>
                    </div>
                    <p className="text-sm text-foreground/90">{pr.title}</p>
                  </div>
                </div>
                <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </a>
            ))}
          </div>
        </SectionPanel>

        <StripeDivider />

        {/* Experience */}
        <SectionPanel id="experience">
          <SectionHeader title="Experience" />
          <ExperienceTimeline entries={EXPERIENCE_ENTRIES} />
        </SectionPanel>

        <StripeDivider />

        {/* All Projects (Expandable Accordion with Live + GitHub links) */}
        <SectionPanel id="projects">
          <SectionHeader
            title={`Projects (${PORTFOLIO_PROJECTS.length})`}
            meta={
              <Link href="/projects" className="link-underline text-foreground">
                Full showcase &rarr;
              </Link>
            }
          />
          <ProjectsAccordion projects={PORTFOLIO_PROJECTS} />
        </SectionPanel>

        <StripeDivider />

        {/* Competitive Programming */}
        <SectionPanel id="competitive-programming">
          <SectionHeader title="Competitive Programming" />
          <div className="divide-y divide-line">
            {CP_PROFILES.map((cp) => (
              <a
                key={cp.platform}
                href={cp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-center justify-between gap-2 px-4 py-3 transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center gap-4 sm:gap-8">
                  <span className="w-24 shrink-0 font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    {cp.platform}
                  </span>
                  <span
                    className={
                      cp.platform === "Codeforces"
                        ? "font-mono text-sm font-medium text-[#b45309] dark:text-[#fbbf24]"
                        : cp.platform === "LeetCode"
                          ? "font-mono text-sm font-medium text-[#be123c] dark:text-[#fb7185]"
                          : "font-mono text-sm font-medium text-foreground"
                    }
                  >
                    {cp.title} · {cp.rating}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground group-hover:text-foreground">
                  {cp.platform === "Codeforces"
                    ? cp.handle
                    : cp.platform === "LeetCode"
                      ? "Top 0.6% globally"
                      : "5-star peak"}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </SectionPanel>

        <StripeDivider />

        {/* GitHub Commit Activity Graph */}
        <SectionPanel id="github-activity">
          <GitHubActivityGraph
            dates={snapshot.pullRequests.map(
              (pr) => pr.mergedAt || pr.createdAt
            )}
            verifiedDate={verifiedDate}
          />
        </SectionPanel>

        <StripeDivider />

        {/* Stack (Numbered rows with monochrome tech icons) */}
        <SectionPanel id="skills">
          <SectionHeader title="Stack" />
          <TechStackV3 categories={SKILL_CATEGORIES} />
        </SectionPanel>

        <StripeDivider />

        {/* Education */}
        <SectionPanel id="education">
          <SectionHeader title="Education" />
          <div className="divide-y divide-line">
            {EDUCATION_RECORDS.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-4"
              >
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-muted-foreground">{edu.degree}</p>
                </div>
                <div className="font-mono text-xs text-muted-foreground">
                  {edu.dates} · {edu.score}
                </div>
              </div>
            ))}
          </div>
        </SectionPanel>

        <StripeDivider />

        {/* Contact CTA */}
        <SectionPanel id="contact-cta">
          <div className="flex flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-foreground">
                Let&apos;s build reliable systems.
              </h2>
              <p className="text-sm text-muted-foreground">
                {PROFILE_META.callToAction}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-sm bg-foreground px-3.5 py-2 font-mono text-xs font-medium text-background transition-opacity hover:opacity-90"
              >
                Get in touch
              </Link>
              <a
                href={PROFILE_META.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-sm border border-line bg-background px-3.5 py-2 font-mono text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                Resume PDF
              </a>
            </div>
          </div>
        </SectionPanel>
      </div>
    </>
  )
}
