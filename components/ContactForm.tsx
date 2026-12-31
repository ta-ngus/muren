"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BUDGETS, PROJECT_TYPES, TIMELINES } from "@/lib/contact";
import { siteConfig } from "@/lib/site";

type Fields = {
  name: string;
  company: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
};

const initial: Fields = {
  name: "",
  company: "",
  email: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
  website: "",
};

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-foreground font-medium mb-2 text-sm">
        {label}
        {optional && <span className="text-slate/70 font-normal"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({ preset }: { preset?: Partial<Fields> }) {
  const router = useRouter();
  const startedAt = useRef(Date.now());
  const [form, setForm] = useState<Fields>({ ...initial, ...preset });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const input = (name: string) =>
    `w-full border bg-background px-4 py-3 text-foreground placeholder:text-slate/50 transition focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/30 ${
      errors[name] ? "border-red-500" : "border-surface-border"
    }`;
  const a11y = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const v = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: v }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setServerError("");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        router.push("/contact/thank-you");
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(
        data.error ?? (data.errors ? "" : `Something went wrong. Please try again or email ${siteConfig.email}.`)
      );
    } catch {
      setServerError("Network error. Please check your connection and try again.");
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid sm:grid-cols-2 gap-6">
        <Field id="name" label="Name" error={errors.name}>
          <input id="name" name="name" type="text" required autoComplete="name" maxLength={100}
            value={form.name} onChange={handleChange} className={input("name")} {...a11y("name")} />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={254}
            value={form.email} onChange={handleChange} className={input("email")} {...a11y("email")} />
        </Field>
      </div>

      <Field id="company" label="Company" optional error={errors.company}>
        <input id="company" name="company" type="text" autoComplete="organization" maxLength={120}
          placeholder="Company Name or Individual"
          value={form.company} onChange={handleChange} className={input("company")} {...a11y("company")} />
      </Field>

      <Field id="projectType" label="Project Type" error={errors.projectType}>
        <select id="projectType" name="projectType" required value={form.projectType}
          onChange={handleChange} className={input("projectType")} {...a11y("projectType")}>
          <option value="" disabled>Select a project type</option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>

      <fieldset className="border-t border-surface-border pt-6">
        <legend className="mb-1 text-sm font-semibold text-foreground">Project brief (optional)</legend>
        <p className="mb-5 text-sm text-slate">
          Optional, but it helps us prepare a more accurate quote.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          <Field id="budget" label="Estimated budget" error={errors.budget}>
            <select id="budget" name="budget" value={form.budget} onChange={handleChange}
              className={input("budget")} {...a11y("budget")}>
              <option value="">Select a range</option>
              {BUDGETS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </Field>
          <Field id="timeline" label="Timeline" error={errors.timeline}>
            <select id="timeline" name="timeline" value={form.timeline} onChange={handleChange}
              className={input("timeline")} {...a11y("timeline")}>
              <option value="">Select a timeline</option>
              {TIMELINES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      <Field id="message" label="Tell us about your project" error={errors.message}>
        <textarea id="message" name="message" required rows={6} maxLength={3000}
          value={form.message} onChange={handleChange} className={input("message")} {...a11y("message")} />
      </Field>

      {/* Honeypot: hidden from humans and screen readers, bots fill it */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off"
            value={form.website} onChange={handleChange} />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-slate">
          <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange}
            className="mt-1 h-4 w-4 accent-blue" {...a11y("consent")} />
          <span>
            I agree to the{" "}
            <Link href="/privacy" className="text-blue underline">Privacy Policy</Link> and consent to{" "}
            {siteConfig.name} contacting me about my enquiry.
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
            {errors.consent}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">{serverError}</p>
      )}

      <button type="submit" disabled={submitting}
        className="fold-tr btn-shine bg-blue hover:bg-violet disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold px-8 py-3 transition-colors">
        {submitting ? "Sending..." : "Send Request"}
      </button>
    </form>
  );
}