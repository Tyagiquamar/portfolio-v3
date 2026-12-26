import { PhoenixAmbient } from "@/components/phoenix-ambient"
import { SiteFooterV3 } from "@/components/site-footer-v3"
import { SiteHeader } from "@/components/site-header"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="group/layout flex min-h-screen flex-col overflow-x-clip bg-background">
      <SiteHeader />
      <main className="flex-1 max-w-screen overflow-x-clip px-2">
        {children}
      </main>
      <PhoenixAmbient />
      <SiteFooterV3 />
    </div>
  )
}
