import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { BUDGETS, PROJECT_TYPES, TIMELINES } from "@/lib/contact";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: z.string().trim().max(120).default(""),
  email: z.string().trim().max(254).email("Please enter a valid email address."),
  projectType: z.enum(PROJECT_TYPES, { message: "Please choose a project type." }),
  budget: z.enum(BUDGETS).or(z.literal("")).default(""),
  timeline: z.enum(TIMELINES).or(z.literal("")).default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters).")
    .max(3000, "Message is too long (max 3000 characters)."),
  consent: z.literal(true, { message: "Please accept the Privacy Policy." }),
  startedAt: z.number(),
});

// Best-effort rate limit (per server instance). Upgrade to Upstash Redis for a hard limit.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

const clean = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export async function POST(request: Request) {
  // Same-origin check
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: "Forbidden." }, { status: 403 });
    }
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 415 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) {
    return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field. Pretend success, send nothing.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const { name, company, email, projectType, budget, timeline, message, startedAt } = parsed.data;

  // Time trap: humans take more than 2 seconds to fill a form.
  if (Date.now() - startedAt < 2000) {
    return NextResponse.json(
      { ok: false, error: "Please wait a moment and try again." },
      { status: 400 }
    );
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("[contact] Missing GMAIL_USER or GMAIL_APP_PASSWORD");
    return NextResponse.json(
      { ok: false, error: `Service temporarily unavailable. Please email ${siteConfig.email}.` },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"${siteConfig.shortName} Website" <${user}>`,
      to: process.env.CONTACT_TO ?? user,
      replyTo: { name: clean(name), address: email },
      subject: `New enquiry: ${clean(projectType)} - ${clean(name)}`,
      text: `Name: ${name}\nCompany: ${company || "N/A"}\nEmail: ${email}\nProject type: ${projectType}\nBudget: ${budget || "Not specified"}\nTimeline: ${timeline || "Not specified"}\n\n${message}`,
      html: `
        <h2>New website enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "N/A")}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Project type:</strong> ${escapeHtml(projectType)}</p>
        <p><strong>Budget:</strong> ${escapeHtml(budget || "Not specified")}</p>
        <p><strong>Timeline:</strong> ${escapeHtml(timeline || "Not specified")}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });
  } catch (err) {
    console.error("[contact] Failed to send notification", err);
    return NextResponse.json(
      { ok: false, error: `We couldn't send your message. Please email ${siteConfig.email}.` },
      { status: 500 }
    );
  }

  // Confirmation to the client (best effort: never fails the request)
  try {
    const firstName = clean(name).split(" ")[0];
    await transporter.sendMail({
      from: `"${siteConfig.name}" <${user}>`,
      to: email,
      subject: `We received your enquiry - ${siteConfig.name}`,
      text: `Hi ${firstName},\n\nThank you for contacting ${siteConfig.name}. We've received your enquiry about "${projectType}" and will review it and reply by email.\n\nIf you need to add anything, just reply to this message.\n\nKind regards,\n${siteConfig.name}`,
    });
  } catch (err) {
    console.error("[contact] Failed to send confirmation", err);
  }

  return NextResponse.json({ ok: true });
}