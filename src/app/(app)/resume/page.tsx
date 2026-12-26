import type { Metadata } from "next"
import { Download } from "lucide-react"

import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import {
  CP_PROFILES,
  EDUCATION_RECORDS,
  EXPERIENCE_ENTRIES,
  SKILL_CATEGORIES,
} from "@/features/portfolio/data/achievements"
import { PROFILE_META, USER } from "@/features/portfolio/data/user"

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Mohd Quamar Tyagi, Backend & Systems Engineer with experience at Takkada, Zomato, and the Linux Foundation (LFX Mentorship).",
  alternates: { canonical: "/resume" },
}

export default function ResumePage() {
  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="flex flex-wrap items-start justify-between gap-4 px-4 py-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {USER.displayName}
            </h1>
            <p className="font-mono text-xs text-muted-foreground">
              {PROFILE_META.headline}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              {PROFILE_META.email} · {PROFILE_META.location}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
              <a
                href={PROFILE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-foreground"
              >
                github.com/Tyagiquamar
              </a>
              <a
                href={PROFILE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-foreground"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <a
            href={PROFILE_META.resumePdfUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-sm bg-foreground px-3.5 py-2 font-mono text-xs font-medium text-background transition-opacity hover:opacity-90 print:hidden"
          >
            <Download className="size-3.5" />
            Download PDF
          </a>
        </div>
      </SectionPanel>

      <StripeDivider className="print:hidden" />

      <SectionPanel>
        <SectionHeader title="Experience" />
        <div className="divide-y divide-line">
          {EXPERIENCE_ENTRIES.map((entry) => (
            <div key={entry.id} className="space-y-2 px-4 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-base font-medium text-foreground">
                    {entry.role} · {entry.organization}
                  </h3>
                  <p className="font-mono text-xs text-muted-foreground">
                    {entry.employmentType} · {entry.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {entry.dates}
                </span>
              </div>
              <ul className="space-y-1 text-sm text-foreground/90">
                {entry.achievements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[11px] text-muted-foreground">
                {entry.tech.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </SectionPanel>

      <StripeDivider className="print:hidden" />

      <SectionPanel>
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
              <span className="font-mono text-xs text-muted-foreground">
                {edu.dates} · {edu.score}
              </span>
            </div>
          ))}
        </div>
      </SectionPanel>

      <StripeDivider className="print:hidden" />

      <SectionPanel>
        <SectionHeader title="Skills" />
        <div className="divide-y divide-line">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.group}
              className="flex flex-col gap-1 px-4 py-2.5 sm:flex-row sm:items-baseline sm:gap-4"
            >
              <span className="w-40 shrink-0 font-mono text-xs font-medium text-muted-foreground">
                {cat.group}
              </span>
              <span className="text-sm text-foreground/90">
                {cat.items.join(", ")}
              </span>
            </div>
          ))}
        </div>
      </SectionPanel>

      <StripeDivider className="print:hidden" />

      <SectionPanel>
        <SectionHeader title="Competitive Programming" />
        <div className="divide-y divide-line">
          {CP_PROFILES.map((cp) => (
            <div
              key={cp.platform}
              className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-sm"
            >
              <span>
                <strong className="font-medium text-foreground">
                  {cp.platform}
                </strong>{" "}
                <span className="text-muted-foreground">
                  ({cp.handle}) · {cp.title}
                </span>
              </span>
              <span className="font-mono text-xs text-foreground">
                {cp.rating}
              </span>
            </div>
          ))}
        </div>
      </SectionPanel>
    </div>
  )
}
