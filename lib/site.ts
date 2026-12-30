export const siteConfig = {
  name: "MetricForge Technologies",
  shortName: "MetricForge",
  tagline: "Intelligent Solutions. Real Impact.",
  description:
    "MetricForge Technologies designs, builds, and delivers intelligent digital solutions through software, AI, and innovation.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://muren-lime.vercel.app",
  email: "metricforgetech@gmail.com",
  // WhatsApp number: international format, digits only, no + or spaces (e.g. "2547XXXXXXXX").
  // Leave as "" to hide all WhatsApp buttons.
  whatsapp: "254750266979",
  location: "Nairobi, Kenya",
  // Add entries when accounts exist, e.g. { label: "LinkedIn", href: "https://..." }
  socials: [] as { label: string; href: string }[],
};