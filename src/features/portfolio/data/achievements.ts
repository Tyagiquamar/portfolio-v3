import { z } from "zod"

export const cpProfileSchema = z.object({
  platform: z.enum(["Codeforces", "LeetCode", "CodeChef"]),
  handle: z.string(),
  title: z.string(),
  rating: z.string(),
  detail: z.string(),
  evidence: z.string().optional(),
  href: z.string().url(),
  logo: z.string().optional(),
  verifiedAsOf: z.string(),
})

export type CpProfile = z.infer<typeof cpProfileSchema>

export const CP_PROFILES: CpProfile[] = [
  {
    platform: "Codeforces",
    handle: "overthinker",
    title: "Master",
    rating: "2148",
    detail: "Verified via Codeforces API (current & max rating 2148, Master).",
    href: "https://codeforces.com/profile/overthinker",
    logo: "/logos/codeforces-logo.png",
    verifiedAsOf: "2026-12-26",
  },
  {
    platform: "LeetCode",
    handle: "Altair_4",
    title: "Guardian",
    rating: "2400+",
    detail: "Top 0.6% globally.",
    evidence: "Weekly Contest 434: global rank 9 (previously reported).",
    href: "https://leetcode.com/u/Altair_4/",
    logo: "/logos/leetcode-logo.png",
    verifiedAsOf: "Snapshot from existing portfolio",
  },
  {
    platform: "CodeChef",
    handle: "tyagiquamar",
    title: "5-Star",
    rating: "2017",
    detail: "5-star peak rating (previously reported).",
    href: "https://www.codechef.com/users/tyagiquamar",
    verifiedAsOf: "Snapshot from existing portfolio",
  },
]

export const EDUCATION_RECORDS = [
  {
    institution: "Chandigarh Engineering College",
    degree: "B.Tech in Computer Science and Engineering",
    dates: "2021 - 2025",
    score: "7.9 CGPA",
    location: "Mohali, India",
  },
] as const

export interface ExperienceEntry {
  id: string
  organization: string
  role: string
  employmentType: string
  dates: string
  location: string
  current?: boolean
  logo?: string
  summary: string
  achievements: string[]
  tech: string[]
}

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: "takkada",
    organization: "Takkada",
    role: "Software Engineer",
    employmentType: "Full-time · Founding Engineer",
    dates: "May 2026 - Present",
    location: "Remote",
    current: true,
    logo: "/logos/takkada-icon.png",
    summary:
      "Sole developer owning the production SMB accounting and ERP platform (PaySaathi) across frontend, backend, database, and deployment layers.",
    achievements: [
      "Delivered electronic invoice and standalone e-way bill generation workflows, including routing fixes and GST compliance exports.",
      "Built and maintained production backend services, ledger and balance-period logic, partner CSV views, and Supabase RPC database procedures.",
      "Implemented Tally integration and incremental sync reliability workflows with per-company checkpointing and status monitoring.",
      "Migrated web infrastructure and DNS configuration to Cloudflare Pages and improved analytics (GA4) and background-job reliability.",
      "Maintained production and staging PostgreSQL/Supabase databases, RBAC guards, and Railway deployment pipelines.",
    ],
    tech: [
      "Node.js",
      "TypeScript",
      "React",
      "Next.js",
      "PostgreSQL",
      "Supabase",
      "Railway",
      "Vercel",
      "Cloudflare",
    ],
  },
  {
    id: "zomato",
    organization: "Zomato",
    role: "SDE-1, Backend Engineering",
    employmentType: "Full-time",
    dates: "Jul 2025 - Dec 2025",
    location: "Gurgaon, India",
    logo: "/logos/zomato-logo.png",
    summary:
      "Engineered latency-sensitive production backend services for customer-experience and support workflows in Go and gRPC.",
    achievements: [
      "Improved p90 latency by approximately 5x on relevant customer support API paths.",
      "Automated ticket-processing workflows, reducing manual operations by approximately 80%.",
      "Reduced overall support workload by approximately 35% through backend workflow automation.",
      "Optimized live-status API initialization, reducing redundant initializations by approximately 60%.",
      "Maintained reliable MySQL- and MongoDB-backed services instrumented with Grafana, Datadog, and OpenTelemetry.",
    ],
    tech: [
      "Go",
      "gRPC",
      "MySQL",
      "MongoDB",
      "AWS SQS",
      "MQTT",
      "Grafana",
      "Datadog",
      "OpenTelemetry",
    ],
  },
  {
    id: "linux-foundation",
    organization: "The Linux Foundation (Cloudforet)",
    role: "LFX Mentee",
    employmentType: "Mentorship",
    dates: "Nov 2023 - Mar 2024",
    location: "Remote",
    logo: "/logos/linux-foundation-logo.png",
    summary:
      "Contributed to cloud-native infrastructure and local orchestration tooling for Cloudforet under the Linux Foundation Mentorship program.",
    achievements: [
      "Contributed gRPC control-buffer and service-communication improvements, with an approximately 60% reported data-transfer performance improvement.",
      "Built containerized development environments supporting 50+ microservices using Docker, Nginx, and Minikube.",
      "Collaborated through Git/GitHub open-source review workflows on distributed service testing.",
    ],
    tech: ["Go", "gRPC", "Docker", "Linux", "Nginx", "Minikube"],
  },
  {
    id: "itjobs",
    organization: "ITJOBS",
    role: "Software Engineering Intern",
    employmentType: "Internship",
    dates: "Jul 2023 - Sep 2023",
    location: "Remote",
    logo: "/logos/itjobs-logo.jpg",
    summary:
      "Contributed to full-stack web application features using React, Node.js, and MongoDB.",
    achievements: [
      "Built and updated responsive frontend components in React and connected them with backend REST APIs.",
      "Implemented backend API endpoints and database queries in Node.js and MongoDB within a collaborative Git workflow.",
    ],
    tech: ["React", "Node.js", "MongoDB", "JavaScript", "REST APIs"],
  },
]

export const SKILL_CATEGORIES = [
  {
    group: "Primary languages",
    tier: "Core",
    items: ["Go", "TypeScript", "JavaScript", "Python", "C++", "SQL"],
  },
  {
    group: "Backend & protocols",
    tier: "Core",
    items: [
      "Node.js",
      "Express",
      "gRPC",
      "REST APIs",
      "WebSockets",
      "Event-driven systems",
    ],
  },
  {
    group: "Databases",
    tier: "Core",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"],
  },
  {
    group: "Infrastructure & cloud",
    tier: "Core",
    items: [
      "Docker",
      "Linux",
      "Nginx",
      "AWS",
      "Cloudflare",
      "Railway",
      "Vercel",
    ],
  },
  {
    group: "Observability",
    tier: "Core",
    items: ["Grafana", "Datadog", "OpenTelemetry"],
  },
  {
    group: "Frontend",
    tier: "Core",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    group: "Currently exploring",
    tier: "Exploring",
    items: [
      "Rust (systems & OSS PRs)",
      "Solidity / Foundry",
      "Low-latency market-data pipelines",
      "GPUI native desktop apps",
    ],
  },
] as const
