"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

type Action = { label: string; href: string; external?: boolean };
type Msg = { id: number; from: "bot" | "user"; text: string; actions?: Action[] };
type Intent = { keywords?: string[]; exact?: string[]; answer: string; actions?: Action[] };

const wa = siteConfig.whatsapp.replace(/\D/g, "");
const waLink = (text: string) => `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;

const contactActions: Action[] = [
  { label: "Send an enquiry", href: "/contact" },
  ...(wa
    ? [{ label: "WhatsApp us", href: waLink("Hello MetricForge, I would like to ask about your services."), external: true }]
    : []),
  { label: "Email us", href: `mailto:${siteConfig.email}`, external: true },
];

const contactWays = ["email us at " + siteConfig.email, ...(wa ? ["message us on WhatsApp"] : []), "send an enquiry from our contact page"];

// Order matters: when two intents score the same, the earlier one wins.
const intents: Intent[] = [
  { exact: ["hi", "hello", "hey", "hallo", "habari", "jambo"], answer: "Hello! What would you like to know about MetricForge?" },
  { exact: ["thanks", "thank", "asante"], answer: "You are welcome! Is there anything else I can help with?" },
  {
    keywords: ["person", "human", "someone", "agent", "representative", "talk to"],
    answer: "Of course. A person will need to take it from here. Choose how you would like to reach us:",
    actions: contactActions,
  },
  {
    keywords: ["consult", "book", "meeting", "schedule", "appointment"],
    answer: "We offer a free consultation, with no commitment, to help you work out the right approach before any work begins.",
    actions: [{ label: "Request a call", href: `mailto:${siteConfig.email}?subject=Consultation%20Request`, external: true }, { label: "Send an enquiry", href: "/contact" }],
  },
  {
    keywords: ["pric", "cost", "quot", "budget", "how much", "afford", "charge"],
    answer: "Every project is different, so we do not publish fixed prices. Tell us what you need and we will put together a quote.",
    actions: [{ label: "Send an enquiry", href: "/contact" }],
  },
  {
    keywords: ["how long", "timeline", "duration", "deadline", "turnaround"],
    answer: "Timelines depend on the scope of the project. Share what you are planning and we can discuss it.",
    actions: [{ label: "Send an enquiry", href: "/contact" }],
  },
  {
    keywords: ["website", "web app", "web develop", "web design", "landing page", "ecommerce", "e-commerce", "online store"],
    answer: "Yes. We build modern, responsive websites and web applications, from marketing sites to full-featured platforms. Tell us what you have in mind and we will take it from there.",
    actions: [{ label: "Send an enquiry", href: "/contact" }],
  },
  {
    exact: ["ai"],
    keywords: ["artificial", "automat", "machine learning", "chatbot"],
    answer: "We build systems that use AI to automate repetitive workflows, process documents, and surface insights, so your team can focus on higher-value work.",
    actions: [{ label: "See what we build", href: "/products" }],
  },
  {
    keywords: ["biashara", "amiri", "your product", "products", "lease", "tax", "fintech", "proptech", "platform"],
    answer: "We have built two products of our own. BiasharaIQ is a financial management and tax compliance platform for businesses. Amiri Lease is an AI-powered commercial lease management platform.",
    actions: [{ label: "See our products", href: "/products" }],
  },
  {
    keywords: ["how do you work", "process", "approach", "stages", "steps", "methodology"],
    answer: "We work in four stages: Discover (understanding your goals), Design (architecture and user experience), Build (focused iterations while keeping you informed), and Launch (shipping, monitoring, and support).",
    actions: [{ label: "See how we work", href: "/products" }],
  },
  {
    keywords: ["industr", "sector", "who do you work with", "clients"],
    answer: "We work with organizations in fintech, real estate, retail and e-commerce, healthcare, logistics, professional services, and startups.",
  },
  {
    keywords: ["secur", "privacy", "safe", "data protection", "confidential"],
    answer: "Security and reliability are designed in from day one. You can read how we handle personal data in our Privacy Policy.",
    actions: [{ label: "Privacy Policy", href: "/privacy" }],
  },
  {
    keywords: ["who are you", "your company", "about you", "about metricforge", "what is metricforge"],
    answer: "MetricForge Technologies is a product company and technology partner. We design, build, and deliver intelligent digital solutions through software, AI, and innovation, and we build both our own products and custom software for organizations.",
    actions: [{ label: "About us", href: "/about" }],
  },
  {
    keywords: ["contact", "email", "phone", "whatsapp", "reach", "call", "number", "address"],
    answer: `You can ${contactWays.join(", ")}. We are based in ${siteConfig.location}.`,
    actions: contactActions,
  },
  {
    keywords: ["where", "location", "nairobi", "kenya", "office", "based"],
    answer: `We are based in ${siteConfig.location}.`,
    actions: [{ label: "Contact us", href: "/contact" }],
  },
  {
    keywords: ["what do you build", "what do you do", "service", "offer", "capabilit", "build", "what can you"],
    answer: "We build websites and web apps, AI and automation solutions, fintech and proptech platforms, custom enterprise software, data engineering and analytics, and cloud and digital transformation work. We also offer technology consulting.",
    actions: [{ label: "See what we build", href: "/products" }],
  },
];

function score(text: string, intent: Intent) {
  let s = 0;
  for (const k of intent.keywords ?? []) if (new RegExp(`\\b${k}`, "i").test(text)) s += 2;
  for (const k of intent.exact ?? []) if (new RegExp(`\\b${k}\\b`, "i").test(text)) s += 2;
  return s;
}

function answer(text: string): { text: string; actions?: Action[] } {
  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of intents) {
    const s = score(text, intent);
    if (s > bestScore) {
      best = intent;
      bestScore = s;
    }
  }
  if (best) return { text: best.answer, actions: best.actions };
  return {
    text: "I am an automated assistant, so I may not have an answer to that one. A person can help, and you can reach us here:",
    actions: contactActions,
  };
}

const chips = ["What do you build?", "How do you work?", "Get a quote", "Talk to a person"];

const Icon = ({ d }: { d: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);
const CHAT = "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z";
const BUBBLE = "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z";
const CLOSE = "M18 6 6 18M6 6l12 12";
const SEND = "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z";

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(true);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 0,
      from: "bot",
      text: "Hi! I am MetricForge's automated assistant. Ask me about what we build, how we work, or how to get in touch.",
    },
  ]);
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setPulse(false), 10000);
    return () => {
      clearTimeout(t);
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (scroller.current) scroller.current.scrollTop = scroller.current.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (raw: string) => {
    const text = raw.trim().slice(0, 200);
    if (!text || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setTyping(true);
    timer.current = setTimeout(() => {
      const reply = answer(text);
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", ...reply }]);
      setTyping(false);
    }, 500);
  };

  const actionClass =
    "inline-block border border-blue text-blue hover:bg-blue hover:text-white text-xs font-semibold px-3 py-1.5 transition-colors";

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div
          role="dialog"
          aria-label="MetricForge assistant"
          className="animate-chat-in flex h-[min(70vh,520px)] w-[min(92vw,380px)] flex-col border border-surface-border bg-background shadow-2xl"
        >
          <div className="bg-prism-gradient flex items-start justify-between px-5 py-4 text-white">
            <div>
              <p className="font-[family-name:var(--font-display)] font-semibold">MetricForge Assistant</p>
              <p className="text-xs text-white/80">Automated assistant. Answers come from our website.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="-mr-1 p-1 hover:bg-white/15">
              <Icon d={CLOSE} />
            </button>
          </div>

          <div ref={scroller} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m) => (
              <div key={m.id} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed ${m.from === "user" ? "bg-blue text-white" : "border border-surface-border bg-surface text-foreground"}`}>
                  <p>{m.text}</p>
                  {m.actions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {m.actions.map((a) =>
                        a.external ? (
                          <a key={a.label} href={a.href} {...(a.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className={actionClass}>
                            {a.label}
                          </a>
                        ) : (
                          <Link key={a.label} href={a.href} onClick={() => setOpen(false)} className={actionClass}>
                            {a.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start" aria-label="Assistant is typing">
                <div className="flex gap-1 border border-surface-border bg-surface px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-slate" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-surface-border px-4 py-3">
            {chips.map((c) => (
              <button key={c} type="button" onClick={() => ask(c)} className="shrink-0 border border-surface-border px-3 py-1.5 text-xs text-foreground hover:border-blue hover:text-blue transition-colors">
                {c}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex border-t border-surface-border"
          >
            <label htmlFor="chat-input" className="sr-only">Type your question</label>
            <input
              id="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={200}
              placeholder="Type your question..."
              autoComplete="off"
              className="flex-1 bg-background px-4 py-3 text-sm text-foreground placeholder:text-slate/60 focus:outline-none"
            />
            <button type="submit" aria-label="Send message" className="px-4 text-blue hover:text-violet transition-colors">
              <Icon d={SEND} />
            </button>
          </form>
        </div>
      )}

      {!open && wa && (
        <a
          href={waLink("Hello MetricForge, I would like to enquire about your services.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="flex items-center gap-2 rounded-full bg-[#047857] py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#065f46]"
        >
          <Icon d={BUBBLE} />
          <span>WhatsApp</span>
        </a>
      )}

      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          setPulse(false);
        }}
        aria-expanded={open}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        className="bg-prism-gradient relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition-transform hover:scale-105"
      >
        {!open && pulse && <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-blue/40" />}
        <Icon d={open ? CLOSE : CHAT} />
      </button>
    </div>
  );
}