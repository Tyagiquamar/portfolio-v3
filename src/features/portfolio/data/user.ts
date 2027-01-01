import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Mohd Quamar",
  lastName: "Tyagi",
  displayName: "Mohd Quamar Tyagi",
  username: "tyagiquamar",
  gender: "male",
  pronouns: "he/him",
  bio: "Backend & systems engineer, competitive programmer, and open-source contributor building reliable distributed infrastructure and trading technology.",
  taglines: [
    "Backend & Systems Engineer · Open-Source Contributor.",
    "Building reliable distributed infrastructure and developer tools.",
    "Focused on quantitative trading infrastructure and low-latency systems.",
    "Previously SDE-1 Backend at Zomato · Linux Foundation LFX Mentee.",
  ],
  address: "India · Available for global remote opportunities",
  phoneNumberB64: "",
  emailB64: "bW9oZHF1YW1hcnR5YWdpQGdtYWlsLmNvbQ==", // mohdquamartyagi@gmail.com
  website: process.env.NEXT_PUBLIC_APP_URL || "https://quamar.vercel.app",
  jobTitle: "Backend & Systems Engineer",
  jobs: [
    {
      title: "Software Engineer",
      company: "Takkada",
      website: "https://takkada.com",
      experienceId: "takkada",
    },
    {
      title: "Previously SDE-1 (Backend)",
      company: "Zomato",
      website: "https://www.zomato.com",
      experienceId: "zomato",
    },
  ],
  about:
    "I'm a software engineer and competitive programmer focused on backend systems, infrastructure and open-source engineering. Previously, I worked on backend services at Zomato and contributed to cloud-native infrastructure through the Linux Foundation's LFX Mentorship program. I'm particularly interested in distributed systems, databases, trading infrastructure and building reliable software that performs well under real-world workloads.",
  avatar: "/images/profile-headshot.jpg",
  avatarOutline: "/images/profile-headshot.jpg",
  avatarMonochrome: "/images/profile-headshot.jpg",
  ogImage: "/og/simple?title=Mohd%20Quamar%20Tyagi&description=Backend%20%26%20Systems%20Engineer",
  ogVideo: "",
  namePronunciationUrl: "",
  timeZone: "Asia/Kolkata",
  keywords: [
    "Mohd Quamar Tyagi",
    "Quamar Tyagi",
    "tyagiquamar",
    "backend engineer",
    "systems engineer",
    "distributed systems",
    "trading infrastructure",
    "open source contributor",
    "Go",
    "TypeScript",
    "Rust",
    "C++",
    "competitive programming",
    "Codeforces",
    "LeetCode",
  ],
  dateCreated: "2026-12-26",
}

export const PROFILE_META = {
  headline: "Backend & Systems Engineer · Open-Source Contributor",
  secondaryPositioning:
    "Building reliable backend systems, distributed infrastructure and developer tools, with a growing focus on quantitative trading infrastructure and low-latency systems.",
  availability: "Open to global remote roles",
  email: "mohdquamartyagi@gmail.com",
  location: "India · UTC+5:30 · Global Remote",
  githubUrl: "https://github.com/Tyagiquamar",
  linkedinUrl: "https://www.linkedin.com/in/mohd-quamar-tyagi-5456b1225/",
  resumePdfUrl: "/resume/resume.pdf",
  callToAction:
    "Open to backend, systems, platform and trading infrastructure engineering opportunities.",
} as const
