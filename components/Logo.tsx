export default function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="bg-prism-gradient text-white w-9 h-9 flex items-center justify-center font-[family-name:var(--font-display)] font-bold text-sm"
        style={{ clipPath: "polygon(0 0, 70% 0, 100% 30%, 100% 100%, 0 100%)" }}
      >
        MF
      </span>
      <span className={`flex flex-col leading-none ${onDark ? "text-white" : "text-foreground"}`}>
        <span className="font-[family-name:var(--font-display)] font-semibold tracking-tight text-lg">
          METRIC FORGE
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.3em] uppercase opacity-70 mt-1">
          Technologies
        </span>
      </span>
    </span>
  );
}