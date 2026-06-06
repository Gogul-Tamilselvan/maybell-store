type LogoProps = {
  /** "dark" = maroon text (on light bg), "light" = ivory/gold text (on dark bg) */
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { wordmark: "text-2xl",  sub: "text-[7px]" },
  md: { wordmark: "text-4xl",  sub: "text-[8px]" },
  lg: { wordmark: "text-5xl",  sub: "text-[9px]" },
};

export function Logo({ variant = "dark", size = "md" }: LogoProps) {
  const s = sizes[size];
  const primaryColor  = variant === "light" ? "#F5EDD6" : "#4a0e14";
  const accentColor   = variant === "light" ? "#E6C77A" : "#C9A24C";
  const subColor      = variant === "light" ? "rgba(230,199,122,0.8)" : "rgba(120,40,50,0.55)";

  return (
    <span className="inline-flex flex-col items-center leading-none select-none">

      {/* ── Wordmark ── */}
      <span
        className={`${s.wordmark} leading-none font-bold`}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "-0.01em",
        }}
      >
        {/* "May" — accent gold italic */}
        <span
          style={{
            color: accentColor,
            fontWeight: 600,
            fontStyle: "italic",
          }}
        >
          May
        </span>

        {/* "Bell" — deep primary colour, upright */}
        <span
          style={{
            color: primaryColor,
            fontWeight: 700,
          }}
        >
          Bell
        </span>
      </span>

      {/* ── Sub-tagline ── */}
      <span
        className={`${s.sub} tracking-[0.42em] uppercase mt-1`}
        style={{ color: subColor, fontFamily: "'Poppins', sans-serif", fontWeight: 400 }}
      >
        Chennai &nbsp;·&nbsp; Estd 2009
      </span>
    </span>
  );
}
