import heroMain from "@/assets/hero-main.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Full-width image */}
      <img
        src={heroMain}
        alt="Celebrate Indian weddings in style with Maybell premium ethnic wear"
        className="w-full h-[560px] lg:h-[92vh] object-cover object-center"
        width={1920}
        height={1080}
      />

      {/* Warm overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--maroon-deep)]/45 via-black/10 to-[var(--maroon-deep)]/35" />

      {/* Arch frame */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[55%] max-w-lg">
          <svg viewBox="0 0 400 520" className="w-full h-auto opacity-80" fill="none">
            <path
              d="M40 510 L40 220 Q40 40 200 40 Q360 40 360 220 L360 510"
              stroke="url(#g)" strokeWidth="1.5"
            />
            <path
              d="M55 510 L55 222 Q55 55 200 55 Q345 55 345 222 L345 510"
              stroke="url(#g)" strokeWidth="0.5" opacity="0.6"
            />
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6C77A" />
                <stop offset="100%" stopColor="#C9A24C" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Text content */}
      <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-[var(--ivory)]">
        <div className="max-w-lg animate-fade-up">
          <p className="font-serif-elegant italic text-[var(--gold-soft)] text-lg mb-2 drop-shadow">
            Bridal Edit 2026
          </p>
          <h1 className="font-display text-5xl lg:text-7xl leading-[1.05] tracking-tight drop-shadow-lg">
            Celebrate <br />
            <span className="text-gold-gradient">Weddings</span>
            <span className="font-serif-elegant italic font-normal text-4xl lg:text-5xl block mt-1">
              in style
            </span>
          </h1>
          <p className="font-serif-elegant italic text-base lg:text-lg mt-4 text-[var(--ivory)]/90 drop-shadow">
            From serene vows to sparkling nights —<br />a couture story woven in silk and gold.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#products"
              className="px-10 py-3.5 rounded-full bg-[var(--ivory)] text-[var(--maroon-deep)] text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-[var(--gold)] hover:text-[var(--maroon-deep)] transition-all hover:scale-105 shadow-lg"
            >
              Shop Now
            </a>
            <a
              href="#collections"
              className="px-10 py-3.5 rounded-full border border-[var(--ivory)]/70 text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-[var(--ivory)]/15 transition-all backdrop-blur-sm"
            >
              Explore Collection
            </a>
          </div>
        </div>
      </div>

      {/* Bottom ticker bar */}
      <div className="absolute bottom-0 inset-x-0 bg-[var(--maroon-deep)]/80 backdrop-blur-sm text-center text-[10px] tracking-[0.3em] uppercase text-[var(--gold-soft)] py-2.5">
        ✦ Get Price Drop Alerts · 100% GST Benefits Passed · As per Govt. Guidelines ✦
      </div>
    </section>
  );
}
