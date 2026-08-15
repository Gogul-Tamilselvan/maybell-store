export function RangoliDivider() {
  return (
    <section aria-hidden className="bg-[var(--maroon-deep)] py-6 relative overflow-hidden border-y border-[var(--gold)]/40">
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 50%, #E6C77A 0 2px, transparent 3px), radial-gradient(circle at 30% 30%, #E6C77A 0 1.5px, transparent 2.5px), radial-gradient(circle at 60% 70%, #E6C77A 0 2px, transparent 3px), radial-gradient(circle at 85% 40%, #E6C77A 0 1.5px, transparent 2.5px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="relative max-w-5xl mx-auto px-6 flex items-center justify-center gap-6">
        <svg className="hidden md:block flex-1 h-6 text-[var(--gold)]" viewBox="0 0 400 24" fill="none">
          <path d="M0 12 L160 12 M200 12 L400 12" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="180" cy="12" r="4" stroke="currentColor" strokeWidth="0.8" fill="none" />
          <circle cx="180" cy="12" r="1.5" fill="currentColor" />
          <path d="M170 12 Q175 4 180 12 Q185 20 190 12" stroke="currentColor" strokeWidth="0.5" fill="none" />
        </svg>
        <span className="font-serif-elegant font-bold text-[var(--gold-soft)] text-sm tracking-[0.3em] uppercase whitespace-nowrap">
          ✦ Women in Tradition ✦
        </span>
        <svg className="hidden md:block flex-1 h-6 text-[var(--gold)]" viewBox="0 0 400 24" fill="none">
          <path d="M0 12 L200 12 M240 12 L400 12" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="220" cy="12" r="4" stroke="currentColor" strokeWidth="0.8" fill="none" />
          <circle cx="220" cy="12" r="1.5" fill="currentColor" />
          <path d="M210 12 Q215 4 220 12 Q225 20 230 12" stroke="currentColor" strokeWidth="0.5" fill="none" />
        </svg>
      </div>
    </section>
  );
}