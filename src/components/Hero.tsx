import { Link } from "@tanstack/react-router";
import heroMain from "@/assets/images/hero.webp";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "100svh", minHeight: 560, maxHeight: 900 }}>

      {/* ── Photo ── */}
      <img
        src={heroMain}
        alt="Celebrate Indian weddings in style"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "15% center" }}
        width={1920}
        height={1080}
      />

      {/* ── Mobile overlay: heavy bottom-up gradient so text is always readable ── */}
      <div className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(10,3,2,0.92) 0%, rgba(10,3,2,0.75) 35%, rgba(10,3,2,0.25) 65%, rgba(0,0,0,0.05) 100%)"
        }}
      />
      {/* ── Desktop overlay: right-side fade ── */}
      <div className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.05) 38%, rgba(20,6,4,0.72) 65%, rgba(20,6,4,0.90) 100%)"
        }}
      />

      {/* ── MOBILE layout: text centered at bottom ── */}
      <div className="lg:hidden absolute inset-x-0 bottom-12 px-6 flex flex-col items-center text-center">

        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-4">
          <span className="block h-px w-6 bg-[#C9A24C]/70" />
          <span className="font-serif-elegant italic text-[#E6C77A] text-[10px] tracking-[0.28em] uppercase">
            Bridal Edit 2026
          </span>
          <span className="block h-px w-6 bg-[#C9A24C]/70" />
        </div>

        {/* Headline */}
        <h1 className="font-display text-white leading-[1.0] tracking-tight text-5xl"
          style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}>
          Celebrate
        </h1>
        <h1 className="font-display leading-[1.0] tracking-tight text-5xl -mt-1"
          style={{
            background: "linear-gradient(135deg, #C9A24C 0%, #E6C77A 45%, #B8882E 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
          Weddings
        </h1>
        <p className="font-serif-elegant italic text-white/90 mt-1 text-3xl leading-none"
          style={{ fontWeight: 400, textShadow: "0 2px 12px rgba(0,0,0,0.4)" }}>
          in style
        </p>

        {/* Divider */}
        <div className="flex items-center gap-2 my-5">
          <span className="block h-px w-8 bg-[#C9A24C]/60" />
          <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
            <polygon points="10,1 12.4,7.2 19,7.2 13.8,11.4 15.9,18 10,14.2 4.1,18 6.2,11.4 1,7.2 7.6,7.2" fill="#C9A24C" opacity="0.9" />
          </svg>
          <span className="block h-px w-8 bg-[#C9A24C]/60" />
        </div>

        {/* Sub-copy */}
        <p className="font-serif-elegant italic text-white/70 text-sm leading-relaxed">
          From serene vows to sparkling nights —<br />
          a couture story woven in silk and gold.
        </p>

        {/* CTAs */}
        <div className="mt-6 flex gap-3 w-full max-w-xs">
          <Link
            to="/products"
            className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-full text-[10px] tracking-[0.22em] uppercase font-semibold text-[#3a0d0d] shadow-lg"
            style={{ background: "linear-gradient(135deg, #E6C77A 0%, #C9A24C 100%)" }}
          >
            Shop Now
          </Link>
          <a
            href="#collections"
            className="flex-1 flex items-center justify-center py-3 rounded-full border border-white/40 text-white text-[10px] tracking-[0.22em] uppercase font-semibold backdrop-blur-sm"
          >
            Explore
          </a>
        </div>
      </div>

      {/* ── DESKTOP layout: text right-aligned ── */}
      <div className="hidden lg:flex relative h-full items-center">
        <div className="w-full max-w-7xl mx-auto px-20 grid grid-cols-2 gap-0">
          <div />
          <div className="flex flex-col justify-center items-start text-left pl-10">

            <div className="flex items-center gap-3 mb-5">
              <span className="block h-px w-8 bg-[#C9A24C]/70" />
              <span className="font-serif-elegant italic text-[#E6C77A] text-xs tracking-[0.28em] uppercase">
                Bridal Edit 2026
              </span>
            </div>

            <h1 className="font-display text-white leading-[1.0] tracking-tight"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)", textShadow: "0 2px 20px rgba(0,0,0,0.4)" }}>
              Celebrate
            </h1>
            <h1 className="font-display leading-[1.0] tracking-tight -mt-1"
              style={{
                fontSize: "clamp(2.8rem, 5.5vw, 5rem)",
                background: "linear-gradient(135deg, #C9A24C 0%, #E6C77A 45%, #B8882E 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
              Weddings
            </h1>
            <p className="font-serif-elegant italic text-white/90 mt-1 leading-none"
              style={{ fontSize: "clamp(1.5rem, 2.8vw, 2.4rem)", fontWeight: 400, textShadow: "0 2px 12px rgba(0,0,0,0.35)" }}>
              in style
            </p>

            <div className="flex items-center gap-2.5 my-7">
              <span className="block h-px w-10 bg-[#C9A24C]/60" />
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                <polygon points="10,1 12.4,7.2 19,7.2 13.8,11.4 15.9,18 10,14.2 4.1,18 6.2,11.4 1,7.2 7.6,7.2" fill="#C9A24C" opacity="0.9" />
              </svg>
              <span className="block h-px w-10 bg-[#C9A24C]/60" />
            </div>

            <p className="font-serif-elegant italic text-white/70 leading-relaxed max-w-xs"
              style={{ fontSize: "clamp(0.85rem, 1.2vw, 1rem)" }}>
              From serene vows to sparkling nights —<br />
              a couture story woven in silk and gold.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-[10px] tracking-[0.28em] uppercase font-semibold text-[#3a0d0d] transition-all duration-300 hover:scale-105 shadow-lg shadow-black/30"
                style={{ background: "linear-gradient(135deg, #E6C77A 0%, #C9A24C 100%)" }}
              >
                Shop Now
                <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 12 12">
                  <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a
                href="#collections"
                className="inline-flex items-center px-8 py-3.5 rounded-full border border-white/40 text-white text-[10px] tracking-[0.28em] uppercase font-semibold hover:bg-white/10 hover:border-white/60 transition-all duration-300 backdrop-blur-sm"
              >
                Explore Collection
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              {["100% Authentic", "Free Shipping ₹999+", "Easy Returns"].map((label) => (
                <div key={label} className="flex items-center gap-2 text-white/50 text-[9px] tracking-[0.22em] uppercase">
                  <span className="w-1 h-1 rounded-full bg-[#C9A24C] shrink-0" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Decorative vertical rule — desktop only ── */}
      <div className="hidden lg:block absolute left-[49%] top-[15%] bottom-[15%] w-px pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, rgba(201,162,76,0.25) 30%, rgba(201,162,76,0.25) 70%, transparent)" }}
      />

      {/* ── Ticker ── */}
      <div className="absolute bottom-0 inset-x-0 bg-black/40 backdrop-blur-md border-t border-white/10 overflow-hidden py-2.5">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-10 mx-10 text-[9px] tracking-[0.32em] uppercase text-[#E6C77A]/75">
              <span>✦ Price Drop Alerts</span>
              <span>✦ 100% GST Benefits Passed</span>
              <span>✦ As per Govt. Guidelines</span>
              <span>✦ Free Shipping on ₹999+</span>
              <span>✦ Authentic Indian Craftsmanship</span>
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}
