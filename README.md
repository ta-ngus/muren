# MetricForge Technologies Website

Marketing and enquiry website for **MetricForge Technologies**, a technology company building websites, AI and automation solutions, fintech and proptech platforms, data engineering, cloud, and custom enterprise software.

Tagline: *Intelligent Solutions. Real Impact.*

- Repository: https://github.com/ta-ngus/muren
- Hosting: Vercel (auto-deploys on every push to `main`)
- Contact email: metricforgetech@gmail.com (temporary until a domain is purchased)

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js (App Router) with TypeScript |
| Styling | Tailwind CSS v4, configured in `app/globals.css` (no `tailwind.config` file) |
| Fonts | Space Grotesk (headings), Manrope (body), IBM Plex Mono (labels) via `next/font/google` |
| Validation | Zod |
| Email | Nodemailer over Gmail SMTP |
| Analytics | Vercel Analytics and Speed Insights (cookieless) |
| Hosting | Vercel |
| Package manager | npm |

Exact versions are in `package.json`.

## Getting started

Requires Node.js 18 or newer and Git.

```bash
git clone https://github.com/ta-ngus/muren.git
cd muren
npm install
cp .env.example .env.local   # then fill in real values
npm run dev
```

Open http://localhost:3000.

| Command | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run build` | Production build (run before pushing to catch errors) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

## Environment variables

| Variable | Purpose |
|---|---|
| `GMAIL_USER` | Gmail address used to send notification and confirmation emails |
| `GMAIL_APP_PASSWORD` | Google App Password (16 characters). Not the normal account password |
| `CONTACT_TO` | Inbox that receives new enquiries |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for the sitemap, canonical URLs, and share images |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Google Search Console verification token |

Local values live in `.env.local` (git-ignored). Production values are set in Vercel under Project, Settings, Environment Variables. Never commit real secrets.

## Project structure

```
app/
  about/page.tsx              About page
  products/page.tsx           Capabilities, process, industries
  contact/page.tsx            Contact page (server component with SEO metadata)
  contact/thank-you/page.tsx  Confirmation page after a successful enquiry
  privacy/page.tsx            Privacy Policy
  terms/page.tsx              Terms of Service
  api/contact/route.ts        Secure enquiry endpoint
  layout.tsx                  Root layout, metadata, schema.org, analytics
  page.tsx                    Home page
  globals.css                 Design tokens, dark mode, animations
  sitemap.ts / robots.ts      SEO files
  opengraph-image.tsx         Generated social share image
  icon.tsx                    Generated favicon
  not-found.tsx / error.tsx   Custom 404 and error pages
components/
  Navbar, Footer, Logo        Site chrome (Logo is a placeholder until the real logo arrives)
  ContactForm                 Client-side form with validation and error display
  LegalLayout                 Shared layout for legal pages
  UnderConstruction           Notice banner for unfinished pages
  Reveal, Spotlight           Scroll-reveal and cursor-glow effects
  ThemeToggle                 Light and dark mode switch
lib/
  site.ts                     Company name, email, location, social links
  contact.ts                  Project type options shared by form and API
```

## Design system

- **Palette:** Electric Blue `#2563EB`, Violet `#7C3AED`, Cyan `#06B6D4`, Emerald `#10B981`, Amber `#F59E0B`, Deep Charcoal `#111827`. Dark mode background is `#0B0F19`.
- **Signature shape:** clipped "fold" corners via `.fold-tr` and `.fold-bl`.
- **Primary gradient:** `.bg-prism-gradient` (blue to violet to cyan). The class name is historical and kept for compatibility.
- **Dark mode:** class-based (`dark` on `<html>`), persisted in localStorage, with an inline script to avoid a flash on load.
- **Motion:** respects `prefers-reduced-motion`.

## Contact form and security

The form posts to `/api/contact`, which:

- validates every field server-side with Zod (length limits, email format, allowed project types, consent required)
- escapes all user content before putting it in email HTML
- strips line breaks from header fields to prevent email header injection
- rejects cross-origin requests, oversized bodies, and non-JSON requests
- uses a hidden honeypot field and a minimum-fill-time check to stop bots
- applies a best-effort rate limit per IP (5 per 10 minutes per server instance)
- emails the enquiry to `CONTACT_TO` and sends a confirmation to the sender

`next.config.ts` adds security headers (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy). If styles or scripts stop loading after a change, check the browser console for Content Security Policy errors.

Limitations to know about: the rate limit resets when a serverless instance restarts (move to Upstash Redis for a hard limit), and Gmail caps sending at roughly 500 emails per day, which is ample for enquiries.

## SEO

Unique titles and descriptions per page, canonical URLs, `/sitemap.xml`, `/robots.txt`, Open Graph and Twitter cards, Organization schema.org JSON-LD, and descriptive image alt text. Search Console is not yet connected (see Launch checklist).

## Content updates

Everything is in code. Edit the file, run `npm run build` to check it, then commit and push. Vercel redeploys automatically.

- Company details, email, location, social links: `lib/site.ts`
- Project type dropdown: `lib/contact.ts`
- Capabilities, process, industries: top of `app/products/page.tsx`
- Social links: add `{ label, href }` entries to `socials` in `lib/site.ts`; they appear in the footer automatically

## Deployment and operations

- **Deploy:** `git push` to `main`. Vercel builds and publishes.
- **Rollback:** Vercel, Deployments, pick a previous deployment, Promote to Production.
- **Backups:** the code history is in GitHub, and enquiries are also stored as emails in Gmail. There is no database.
- **Rotate the Gmail App Password:** create a new one in the Google account, update `GMAIL_APP_PASSWORD` in Vercel and `.env.local`, redeploy, then revoke the old one.
- **Secure accounts:** enable 2FA or passkeys on GitHub, Vercel, and the Gmail account.
- **Monitoring:** Vercel logs show form errors. Add the site to an uptime monitor (UptimeRobot or Better Stack).

## Status

Pending items that depend on company registration or spend:

- [x] Final logo (placeholder wordmark in `components/Logo.tsx`)
- [ ] Custom domain, professional email, and auto-renew reminders
- [ ] Legal review of the Privacy Policy and Terms (pages show an "Under construction" notice)
- [ ] Company registration details in the legal pages
- [ ] Google Search Console: verify the property and submit the sitemap
- [ ] Uptime monitoring
- [ ] Social media links
- [ ] Error alerting (Sentry or similar) and a hard rate limit (Upstash)

## History

See [CHANGELOG.md](CHANGELOG.md).
## Updates (2026-12-31)

### New pages and sections
- `/faq`: questions are edited in `lib/faq.ts` (used by the page, the home preview and the FAQ structured data).
- Quote brief on `/contact`: budget and timeline options are edited in `lib/contact.ts`. The same lists drive the form and the server validation in `app/api/contact/route.ts`.
- Product cards (`components/ProductCards.tsx`) show "Coming soon" until real screenshots and details exist.
- Technology toolkit (`components/TechStack.tsx`, logos from `react-icons`) and engineering note (`components/EngineeringNote.tsx`).
- Chat assistant (`components/ChatAssistant.tsx`): keyword-based, answers only from site content. Set `whatsapp` in `lib/site.ts` (digits only, e.g. `2547XXXXXXXX`) to show WhatsApp buttons.

### Maintenance notes
- Edit FAQ answers, budget bands and timelines in `lib/`, not in components.
- If `public/.well-known/security.txt` exists, renew its `Expires` date every year.
- Before launch: custom domain, professional email, legal review of Privacy and Terms, then remove the "Under construction" banner.

### Audit (Lighthouse 13.6.0, 2026-12-31)
Performance 96, Accessibility 96, Best Practices 96, SEO 100.
Open items: text contrast in a few places, image aspect ratios, hero/band video size, extra security headers.

## Updates (2026-12-31)

### New pages and sections
- `/faq`: questions are edited in `lib/faq.ts` (used by the page, the home preview and the FAQ structured data).
- Quote brief on `/contact`: budget and timeline options are edited in `lib/contact.ts`. The same lists drive the form and the server validation in `app/api/contact/route.ts`.
- Product cards (`components/ProductCards.tsx`) show "Coming soon" until real screenshots and details exist.
- Technology toolkit (`components/TechStack.tsx`, logos from `react-icons`) and engineering note (`components/EngineeringNote.tsx`).
- Chat assistant (`components/ChatAssistant.tsx`): keyword-based, answers only from site content. Set `whatsapp` in `lib/site.ts` (digits only, e.g. `2547XXXXXXXX`) to show WhatsApp buttons.

### Maintenance notes
- Edit FAQ answers, budget bands and timelines in `lib/`, not in components.
- If `public/.well-known/security.txt` exists, renew its `Expires` date every year.
- Before launch: custom domain, professional email, legal review of Privacy and Terms, then remove the "Under construction" banner.

### Audit (Lighthouse 13.6.0, 2026-12-31)
Performance 96, Accessibility 96, Best Practices 96, SEO 100.
Open items: text contrast in a few places, image aspect ratios, hero/band video size, extra security headers.
