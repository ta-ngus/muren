import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your personal data.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 29, 2026">
      {/* TODO: add company registration number once issued */}
      <h2>Who we are</h2>
      <p>
        {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a technology company based in {siteConfig.location}. For any question about this policy or your personal data, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Enquiry details</strong> you submit through our contact form: your name, company (optional), email address, project type, optional budget range and timeline, and message.</li>
        <li><strong>Basic usage data</strong> such as pages visited, referring page, device and browser type, and approximate country, collected through privacy-friendly analytics that do not use cookies or track you across other websites.</li>
        <li><strong>A theme preference</strong> (light or dark) stored in your browser&apos;s local storage so the site remembers your choice. It is not sent to us.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your enquiry and send you a confirmation email.</li>
        <li>To understand how the website is used and improve it.</li>
        <li>To keep the website secure and prevent spam and abuse.</li>
      </ul>
      <p>We do not sell your personal data.</p>

      <h2>Who processes it for us</h2>
      <p>
        We use trusted providers to run the website: Google (Gmail) to receive and send email, and Vercel to host the website and provide analytics. These providers process data on our behalf and may do so outside Kenya.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry emails for as long as needed to handle your request and reasonable follow-up, and up to 24 months afterwards unless we begin working together, in which case records are kept as required for the engagement. You can ask us to delete your data at any time.
      </p>

      <h2>Your rights</h2>
      <p>
        Under the Kenya Data Protection Act, 2019, you have the right to access your personal data, correct it, request its deletion, and object to its processing. To exercise these rights, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

            <h2>Chat assistant, WhatsApp, and email</h2>
      <p>
        Our website assistant runs in your browser and does not store your messages. If you contact us through WhatsApp or email, those services handle your messages under their own privacy policies.
      </p>

      <h2>Early access requests</h2>
      <p>
        If you ask for early access to one of our products, we may email you about that product&apos;s launch. You can ask us to stop at any time by contacting us.
      </p>

      <h2>Security</h2>
      <p>
        We use HTTPS encryption, validate and sanitise form submissions, and restrict access to our systems with strong authentication. No online service is completely secure, but we take reasonable steps to protect your information.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The &ldquo;Last updated&rdquo; date above shows when it last changed.</p>
    </LegalLayout>
  );
}