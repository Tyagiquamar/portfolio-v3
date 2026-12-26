import type { SocialProfile } from "@/features/portfolio/types/social-links"

export const SOCIAL = {
  github: {
    title: "GitHub",
    handle: "Tyagiquamar",
    href: "https://github.com/Tyagiquamar",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "mohd-quamar-tyagi",
    href: "https://www.linkedin.com/in/mohd-quamar-tyagi-5456b1225/",
    sameAs: true,
  },
  x: {
    title: "Codeforces",
    handle: "overthinker",
    href: "https://codeforces.com/profile/overthinker",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
