import { SITE_INFO } from "@/config/site"
import { PROFILE_META, USER } from "@/features/portfolio/data/user"

export const dynamic = "force-static"

export function GET() {
  const body = `# ${USER.displayName}

> ${PROFILE_META.headline}. ${SITE_INFO.description}

## Profile
- Name: ${USER.displayName}
- Location: ${PROFILE_META.location}
- Email: ${PROFILE_META.email}
- GitHub: ${PROFILE_META.githubUrl}
- LinkedIn: ${PROFILE_META.linkedinUrl}

## Pages
- [Home](${SITE_INFO.url}/)
- [Open-Source Contributions](${SITE_INFO.url}/oss)
- [Trading & Quantitative Infrastructure](${SITE_INFO.url}/quant)
- [Projects](${SITE_INFO.url}/projects)
- [Technical Writing](${SITE_INFO.url}/blog)
- [Uses](${SITE_INFO.url}/uses)
- [Resume](${SITE_INFO.url}/resume)
- [Contact](${SITE_INFO.url}/contact)
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  })
}
