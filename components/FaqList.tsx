import Reveal from "@/components/Reveal";

export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-surface-border border-y border-surface-border">
      {items.map((item, i) => (
        <Reveal key={item.q} delay={(i % 5) * 60}>
          <details className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-foreground transition-colors hover:text-blue [&::-webkit-details-marker]:hidden">
              {item.q}
              <svg
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-180"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate">{item.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}