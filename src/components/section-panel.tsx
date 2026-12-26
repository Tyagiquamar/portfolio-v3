import { cn } from "@/lib/utils"

export function SectionPanel({
  id,
  className,
  children,
}: {
  id?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className={cn(
        "screen-line-top screen-line-bottom scroll-mt-20 border-x border-x-line",
        className
      )}
    >
      {children}
    </section>
  )
}

export function SectionHeader({
  title,
  meta,
  children,
}: {
  title: string
  meta?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="screen-line-bottom flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {meta ? (
        <div className="font-mono text-xs text-muted-foreground">{meta}</div>
      ) : null}
      {children}
    </div>
  )
}

export function StripeDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "stripe-divider h-8 w-full border-x border-x-line",
        className
      )}
      aria-hidden="true"
    />
  )
}
