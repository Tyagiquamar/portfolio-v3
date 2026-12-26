export interface UsesItem {
  name: string
  detail: string
  category: "Hardware" | "Development" | "Infrastructure" | "Productivity"
}

export const USES_ITEMS: UsesItem[] = [
  {
    name: "ASUS Vivobook",
    detail: "Primary development laptop for daily backend, systems, and open-source engineering.",
    category: "Hardware",
  },
  {
    name: "Windows 11 + WSL2 Ubuntu",
    detail: "Dual workflow combining native Windows tools with a Linux environment for builds, scripts, and containers.",
    category: "Hardware",
  },
  {
    name: "VS Code",
    detail: "Lightweight editing, debugging, and extension-driven workflows across Go, TypeScript, and C++.",
    category: "Development",
  },
  {
    name: "Cursor",
    detail: "AI-assisted editor for fast codebase navigation, refactoring, and multi-file edits.",
    category: "Development",
  },
  {
    name: "Claude Code & Antigravity",
    detail: "Agentic coding workflows for targeted investigation, regression testing, and iterative engineering.",
    category: "Development",
  },
  {
    name: "Linux Terminal & PowerShell",
    detail: "Command-line tooling with Git, ripgrep, jq, and native language toolchains (Go, Node, pnpm, Rust).",
    category: "Development",
  },
  {
    name: "GitHub",
    detail: "Source control, code review, Actions CI/CD, and daily open-source collaboration.",
    category: "Infrastructure",
  },
  {
    name: "Docker",
    detail: "Isolated local testing, multi-service development stacks, and reproducible database containers.",
    category: "Infrastructure",
  },
  {
    name: "PostgreSQL",
    detail: "Primary relational database for durable workflow state, CDC experiments, and production ERP data.",
    category: "Infrastructure",
  },
  {
    name: "Vercel & Cloudflare",
    detail: "Static and Next.js deployments, DNS management, edge caching, and TLS termination.",
    category: "Infrastructure",
  },
  {
    name: "Railway & Supabase",
    detail: "Managed application hosting, PostgreSQL, Edge Functions, and staging environments.",
    category: "Infrastructure",
  },
  {
    name: "Codeforces, LeetCode & CodeChef",
    detail: "Ongoing algorithmic practice and timed contests to keep complexity and correctness instincts sharp.",
    category: "Productivity",
  },
]
