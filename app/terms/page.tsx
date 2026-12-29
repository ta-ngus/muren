import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms for using the ${siteConfig.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalLayout title="Terms of Service" updated="December 29, 2026">
      <h2>Acceptance of these terms</h2>
      <p>
        By using this website you agree to these terms. If you do not agree, please do not use the site.
      </p>

      <h2>Use of the website</h2>
      <p>
        You agree to use the site lawfully and not to attempt to disrupt it, probe it for vulnerabilities without permission, submit false or abusive content through our forms, or use automated tools to scrape or overload it.
      </p>

      <h2>Our services</h2>
      <p>
        Information on this website describes the kinds of work we do and is not a binding offer. Any project is governed by a separate written agreement or proposal agreed by both parties, which sets out scope, timelines, fees, and ownership.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The website, its design, text, and branding belong to {siteConfig.name} unless stated otherwise. You may not copy or reuse them without our written permission.
      </p>

      <h2>Disclaimer and limitation of liability</h2>
      <p>
        The website is provided &ldquo;as is&rdquo;. We work to keep the information accurate and the site available, but we do not guarantee that it will be error-free or uninterrupted. To the extent permitted by law, we are not liable for losses arising from your use of the website.
      </p>

      <h2>External links</h2>
      <p>The site may link to third-party websites. We are not responsible for their content or practices.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Republic of Kenya.</p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms from time to time. Questions? Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalLayout>
  );
}