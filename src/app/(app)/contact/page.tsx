import type { Metadata } from "next"
import { ArrowUpRight, FileText, Mail } from "lucide-react"

import { GithubIcon, LinkedinIcon } from "@/components/brand-icons"
import { CopyEmailButton } from "@/components/copy-email-button"
import { SectionHeader, SectionPanel, StripeDivider } from "@/components/section-panel"
import { PROFILE_META } from "@/features/portfolio/data/user"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mohd Quamar Tyagi for backend, systems, platform, and trading infrastructure engineering roles.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="space-y-2 px-4 py-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Contact
          </h1>
          <p className="text-sm text-foreground/90">
            {PROFILE_META.callToAction}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            India · UTC+5:30 · Open to global remote roles
          </p>
        </div>
      </SectionPanel>

      <StripeDivider />

      <SectionPanel>
        <SectionHeader title="Direct Links" />
        <div className="divide-y divide-line">
          <div className="flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-muted/40">
            <a
              href={`mailto:${PROFILE_META.email}`}
              className="group flex min-w-0 flex-1 items-center gap-3"
            >
              <Mail className="size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground">Email</div>
                <div className="truncate font-mono text-xs text-muted-foreground">
                  {PROFILE_META.email}
                </div>
              </div>
            </a>
            <div className="flex shrink-0 items-center gap-2">
              <CopyEmailButton email={PROFILE_META.email} />
              <a
                href={`mailto:${PROFILE_META.email}`}
                aria-label="Send email"
                className="inline-flex size-7 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <a
            href={PROFILE_META.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-center gap-3">
              <GithubIcon className="size-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium text-foreground">GitHub</div>
                <div className="font-mono text-xs text-muted-foreground">
                  github.com/Tyagiquamar
                </div>
              </div>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground" />
          </a>

          <a
            href={PROFILE_META.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-center gap-3">
              <LinkedinIcon className="size-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium text-foreground">
                  LinkedIn
                </div>
                <div className="font-mono text-xs text-muted-foreground">
                  linkedin.com/in/mohd-quamar-tyagi-5456b1225
                </div>
              </div>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground" />
          </a>

          <a
            href={PROFILE_META.resumePdfUrl}
            download
            className="group flex items-center justify-between gap-3 px-4 py-4 transition-colors hover:bg-muted/40"
          >
            <div className="flex items-center gap-3">
              <FileText className="size-4 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium text-foreground">
                  Resume PDF
                </div>
                <div className="font-mono text-xs text-muted-foreground">
                  Download latest PDF copy
                </div>
              </div>
            </div>
            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground" />
          </a>
        </div>
      </SectionPanel>
    </div>
  )
}
