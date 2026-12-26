# Mohd Quamar Tyagi — Portfolio v3

Minimalist, monochromatic developer portfolio built on the open-source architecture and design system of [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com) (MIT License).

## Routes

- `/` — Profile, verified highlights, OSS snapshot, expandable experience timeline, projects, competitive programming, skills, education, and contact CTA
- `/oss` — Interactive Open-Source Contribution Explorer (search, language/category/status filters, repository view, featured PR breakdowns, fallback snapshot)
- `/quant` — Trading & Quantitative Infrastructure showcase (exchange connectivity, WebSocket reliability, numerical correctness, concurrency, personal projects)
- `/projects` — Engineering projects with honest status labels
- `/projects/[slug]` — Project case studies with architecture, trade-offs, testing, and screenshots
- `/blog` — MDX technical writing pipeline (published articles + unpublished draft queue)
- `/uses` — Hardware, editors, infrastructure, and daily tools
- `/resume` — HTML resume with print styling and PDF download
- `/contact` — Direct contact links and international remote availability

## Development

```bash
pnpm install
pnpm dev
```

Update the GitHub contribution snapshot locally (requires Node 22+):

```bash
# Optional: pass a GitHub token for richer repository metadata
node src/scripts/sync-github.mjs
```

Build and typecheck:

```bash
pnpm check-types
pnpm build
```

## Deployment & Free Custom Domain Setup (Vercel)

1. Push this repository to `Tyagiquamar/portfolio-v3` on GitHub.
2. Import into Vercel as a **separate project** (do not overwrite your existing live portfolio).
3. Set `NEXT_PUBLIC_APP_URL` in Vercel Environment Variables to your preview or custom domain.
4. For a free custom domain (e.g. `quamar.is-a.dev`, `quamar.thedev.id`, or `quamar.pp.ua`):
   - Add the domain in Vercel Project Settings -> Domains.
   - Configure the requested `CNAME` (`cname.vercel-dns.com`) or `A` (`76.76.21.21`) record with the domain provider.
   - Verify DNS propagation and automatic HTTPS certificate issuance in Vercel.
   - Update `NEXT_PUBLIC_APP_URL` and redeploy so canonical URLs, sitemap, RSS, and Open Graph metadata match.

## Attribution & License

Code architecture and design system foundation are adapted from [chanhdai.com](https://github.com/ncdai/chanhdai.com) by Chánh Đại under the [MIT License](./LICENSE). All personal branding, identity, content, portrait, handles, and data have been replaced for Mohd Quamar Tyagi.
