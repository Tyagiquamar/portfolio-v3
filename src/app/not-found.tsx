import Link from "next/link"

import { SectionPanel } from "@/components/section-panel"

export default function NotFound() {
  return (
    <div className="mx-auto px-2 py-16 md:max-w-3xl">
      <SectionPanel>
        <div className="flex flex-col items-start gap-3 px-4 py-12">
          <p className="font-mono text-xs text-muted-foreground">404</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Page not found
          </h1>
          <p className="text-sm text-muted-foreground">
            The page you requested does not exist or has moved.
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex items-center rounded-sm bg-foreground px-3.5 py-2 font-mono text-xs font-medium text-background transition-opacity hover:opacity-90"
          >
            Back to home
          </Link>
        </div>
      </SectionPanel>
    </div>
  )
}
