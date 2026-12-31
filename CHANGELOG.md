# Changelog

## 2026-12-29: MetricForge Technologies
- Rebranded from Prism Systems to MetricForge Technologies; temporary text wordmark pending the new logo
- Contact form rebuilt with a server-side API: validation, sanitisation, honeypot and timing bot protection, rate limiting, email notification and confirmation
- Thank-you page, custom 404 and error pages
- Security headers (CSP, HSTS, and others)
- SEO: per-page metadata, canonical URLs, sitemap, robots, Open Graph image, favicon, schema.org Organization data
- Privacy Policy and Terms of Service pages (under construction notice)
- Vercel Analytics and Speed Insights
- Accessibility: skip link, labelled form fields, aria attributes
- Project documentation added

## 2026-07-28: Prism Systems
- Rebranded from Muren to Prism Systems
- New palette: blue, violet, cyan, emerald, amber, charcoal
- Class-based dark mode with a toggle in the navbar
- Products page extended with a process section, industries, and a closing call to action

## 2026-07: Muren
- Initial site built with Next.js, TypeScript, and Tailwind CSS v4
- Home, About, Products, and Contact pages with scroll-reveal animations and cursor spotlight
- Contact form with company (optional) and project type fields, plus a consultation callout
- Website and web app development added as a service
- Deployed on Vercel from GitHub
## 2026-12-31

### Added
- FAQ page (`/faq`) with FAQPage structured data, plus a preview on the home page. Content lives in `lib/faq.ts`.
- Request-a-quote brief: optional budget range and timeline on the contact form, validated server-side and included in the notification email. Options live in `lib/contact.ts`.
- "Coming soon" product cards for BiasharaIQ and Amiri Lease, with "Request early access" buttons that pre-fill the contact form (`/contact?product=biasharaiq` or `amiri-lease`).
- Engineering toolkit section with technology logos (Products page) and "Built with Engineering at the Core" section (About page).
- Navbar: current-page highlight, FAQ link and "Get a Quote" button.
- Back-to-top button.
- Slide-in and image-sweep animations on About, Products and Contact.
- Floating chat assistant (rule-based, no AI API, no message storage) and optional WhatsApp buttons.
- Privacy policy: chat assistant, WhatsApp/email and early access wording.

### Changed
- Hero: concrete subline under the tagline.
- Navbar logo is smaller on phones.
- Products heading changed from "Proven in production" to "Our products".
- New MetricForge Technologies logo set, favicon and Open Graph image.

### Audit
- Lighthouse 13.6.0 on the live site: Performance 96, Accessibility 96, Best Practices 96, SEO 100. FCP 0.6 s, LCP 0.8 s, TBT 0 ms, CLS 0.

## 2026-12-31

### Added
- FAQ page (`/faq`) with FAQPage structured data, plus a preview on the home page. Content lives in `lib/faq.ts`.
- Request-a-quote brief: optional budget range and timeline on the contact form, validated server-side and included in the notification email. Options live in `lib/contact.ts`.
- "Coming soon" product cards for BiasharaIQ and Amiri Lease, with "Request early access" buttons that pre-fill the contact form (`/contact?product=biasharaiq` or `amiri-lease`).
- Engineering toolkit section with technology logos (Products page) and "Built with Engineering at the Core" section (About page).
- Navbar: current-page highlight, FAQ link and "Get a Quote" button.
- Back-to-top button.
- Slide-in and image-sweep animations on About, Products and Contact.
- Floating chat assistant (rule-based, no AI API, no message storage) and optional WhatsApp buttons.
- Privacy policy: chat assistant, WhatsApp/email and early access wording.

### Changed
- Hero: concrete subline under the tagline.
- Navbar logo is smaller on phones.
- Products heading changed from "Proven in production" to "Our products".
- New MetricForge Technologies logo set, favicon and Open Graph image.

### Audit
- Lighthouse 13.6.0 on the live site: Performance 96, Accessibility 96, Best Practices 96, SEO 100. FCP 0.6 s, LCP 0.8 s, TBT 0 ms, CLS 0.
