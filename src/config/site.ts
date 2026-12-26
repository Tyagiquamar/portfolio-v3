import type { Metadata } from "next"

import type { NavItem } from "@/types/nav"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { PROFILE_META, USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  shortName: "Quamar Tyagi",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://quamar.pages.dev",
  ogImage: "/images/profile.jpg",
  ogVideo: "",
  description:
    "Software engineer, competitive programmer and open-source contributor working across backend systems, distributed infrastructure and trading technology.",
  keywords: USER.keywords,
}

export const SITE_OPEN_GRAPH = {
  siteName: SITE_INFO.name,
  url: "/",
  type: "profile",
  locale: "en_US",
  firstName: USER.firstName,
  lastName: USER.lastName,
  username: USER.username,
  gender: USER.gender,
  images: [
    {
      url: SITE_INFO.ogImage,
      width: 1200,
      height: 630,
      alt: SITE_INFO.name,
    },
  ],
} satisfies Metadata["openGraph"]

export const LICENSE = {
  name: "MIT License",
  url: "https://github.com/ncdai/chanhdai.com/blob/main/LICENSE",
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const MAIN_NAV: NavItem<string>[] = [
  { title: "OSS", href: "/oss" },
  { title: "Quant", href: "/quant" },
  { title: "Projects", href: "/projects" },
  { title: "Blog", href: "/blog" },
  { title: "Uses", href: "/uses" },
  { title: "Resume", href: "/resume" },
]

export const MOBILE_NAV: NavItem<string>[] = [
  { title: "Home", href: "/" },
  ...MAIN_NAV,
  { title: "Contact", href: "/contact" },
]

export const X_HANDLE = SOCIAL.x.handle
export const GITHUB_USERNAME = SOCIAL.github.handle
export const SOURCE_CODE_GITHUB_REPO =
  process.env.NEXT_PUBLIC_SOURCE_REPO || "Tyagiquamar/portfolio-v3"
export const SOURCE_CODE_GITHUB_URL = `https://github.com/${SOURCE_CODE_GITHUB_REPO}`
export const UPSTREAM_REPO_URL = "https://github.com/ncdai/chanhdai.com"

export const CONTACT_EMAIL = PROFILE_META.email
export const SPONSORSHIP_URL = ""
export const POLAR_SPONSORSHIP_URL = ""

export const UTM_PARAMS = {
  utm_source: "quamar-portfolio-v3",
}
