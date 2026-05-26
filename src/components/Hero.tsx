import heroMain from "@/assets/hero-main.jpg";

export function Hero() {
  return (
    <section className="relative bg-[var(--cream)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 lg:py-10">
        <div className="relative rounded-[2px] overflow-hidden border border-[var(--gold)]/30 shadow-[0_30px_80px_-40px_rgba(120,30,40,0.45)]">
          <img
            src={heroMain}
            alt="Celebrate Indian weddings in style with Maybell premium ethnic wear"
            className="w-full h-[520px] lg:h-[680px] object-cover"
            width={1920}
            height={1080}
          />
          {/* warm overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--maroon-deep)]/40 via-transparent to-[var(--maroon-deep)]/30" />

          {/* arch frame center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-[78%] max-w-xl">
              <svg viewBox="0 0 400 520" className="w-full h-auto opacity-90" fill="none">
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

          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-[var(--ivory)]">
            <div className="max-w-md animate-fade-up">
              <p className="font-serif-elegant italic text-[var(--gold-soft)] text-lg mb-2">Bridal Edit 2026</p>
              <h1 className="font-display text-5xl lg:text-7xl leading-[1.05] tracking-tight">
                Celebrate <br />
                <span className="text-gold-gradient">Weddings</span>
                <span className="font-serif-elegant italic font-normal text-4xl lg:text-5xl block mt-1">in style</span>
              </h1>
              <p className="font-serif-elegant italic text-base lg:text-lg mt-4 text-[var(--ivory)]/90">
                From serene vows to sparkling nights —<br />a couture story woven in silk and gold.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <a href="#products" className="px-8 py-3 rounded-full bg-[var(--ivory)] text-[var(--maroon-deep)] text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-[var(--gold)] hover:text-[var(--maroon-deep)] transition-all hover:scale-105 shadow-lg">
                  Shop Now
                </a>
                <a href="#collections" className="px-8 py-3 rounded-full border border-[var(--ivory)]/70 text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-[var(--ivory)]/10 transition-all">
                  Explore Collection
                </a>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 inset-x-0 bg-[var(--maroon-deep)]/80 text-center text-[10px] tracking-[0.3em] uppercase text-[var(--gold-soft)] py-2">
            ✦ Get Price Drop Alerts · 100% GST Benefits Passed · As per Govt. Guidelines ✦
          </div>
        </div>
      </div>
    </section>
  );
}