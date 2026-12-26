import type { Metadata } from "next"

import {
  SectionHeader,
  SectionPanel,
  StripeDivider,
} from "@/components/section-panel"
import { USES_ITEMS } from "@/features/portfolio/data/uses"

export const metadata: Metadata = {
  title: "Uses",
  description:
    "Hardware, development environment, infrastructure tools, and workflows used by Mohd Quamar Tyagi.",
  alternates: { canonical: "/uses" },
}

const CATEGORIES = [
  "Hardware",
  "Development",
  "Infrastructure",
  "Productivity",
] as const

export default function UsesPage() {
  return (
    <div className="mx-auto md:max-w-3xl">
      <SectionPanel className="screen-line-top-none">
        <div className="space-y-2 px-4 py-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Uses
          </h1>
          <p className="text-sm text-muted-foreground">
            The hardware, editors, infrastructure, and daily tools I use to
            build backend systems and contribute to open source.
          </p>
        </div>
      </SectionPanel>

      {CATEGORIES.map((category) => {
        const items = USES_ITEMS.filter((i) => i.category === category)
        return (
          <div key={category}>
            <StripeDivider />
            <SectionPanel>
              <SectionHeader title={category} />
              <div className="divide-y divide-line">
                {items.map((item) => (
                  <div key={item.name} className="px-4 py-3.5">
                    <h2 className="font-mono text-sm font-medium text-foreground">
                      {item.name}
                    </h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </SectionPanel>
          </div>
        )
      })}
    </div>
  )
}
