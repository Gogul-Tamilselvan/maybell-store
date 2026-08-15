import { Link } from "@tanstack/react-router";
import { useState } from "react";

export function Hero() {
  const [isVideoEnded, setIsVideoEnded] = useState(false);

  return (
    <section className="relative w-full overflow-hidden bg-[#0A0A0A]" style={{ height: "100svh", minHeight: 600, maxHeight: 1080 }}>

      {/* ── Video Background ── */}
      <video
        src="https://res.cloudinary.com/ds4rqweb8/video/upload/v1786793692/vid2_ugz2tn.mp4"
        autoPlay
        muted
        playsInline
        onEnded={() => setIsVideoEnded(true)}
        className="absolute inset-0 w-full h-full object-cover object-[15%_center] sm:object-left lg:object-center transition-opacity duration-1000"
        style={{ opacity: isVideoEnded ? 0.8 : 1 }}
      />

      {/* ── Gradient Overlays for better text contrast ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none lg:hidden" />
      <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/30 to-transparent pointer-events-none hidden lg:block" />

      {/* ── Content Container (fades in after video ends) ── */}
      <div 
        className={`absolute inset-0 transition-all duration-1000 ease-out ${
          isVideoEnded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
        }`}
      >
        <div className="w-full h-full max-w-7xl mx-auto px-6 lg:px-16 flex flex-col justify-end lg:justify-center pb-24 lg:pb-0">
          
          <div className="max-w-2xl text-left lg:ml-auto">
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-6">
              <span className="block h-[1px] w-12 bg-white/40" />
              <span className="font-sans text-white/80 text-[11px] tracking-[0.4em] uppercase font-medium">
                Bridal Edit 2026
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-white leading-[1.05] tracking-tight mb-8 flex flex-col">
              <span className="font-sans text-xl lg:text-2xl xl:text-3xl font-bold text-white mb-1 ml-1">
                Celebrate
              </span>
              <span className="font-display text-5xl sm:text-6xl lg:text-8xl xl:text-[7.5rem] font-bold tracking-[-0.03em]">
                Weddings
              </span>
              <div className="flex items-center gap-3 lg:gap-5 mt-2 lg:mt-3">
                <span className="block h-[2px] w-12 lg:w-16 bg-[#C89B4A]" />
                <span className="font-display text-2xl sm:text-3xl lg:text-5xl xl:text-6xl font-light italic text-[#C89B4A]">
                  in style.
                </span>
              </div>
            </h1>

            {/* Sub-copy */}
            <p className="font-body text-white/70 text-base lg:text-lg leading-relaxed max-w-md mb-10 font-light">
              From serene vows to sparkling nights — a couture story woven in exquisite silk and timeless details.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/products"
                className="group flex items-center justify-center gap-3 px-8 py-4 bg-white text-black text-[11px] tracking-[0.25em] uppercase font-semibold transition-all hover:bg-neutral-200"
              >
                Shop Collection
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 16 16" fill="none">
                  <path d="M3.33331 8H12.6666M12.6666 8L8.66665 4M12.6666 8L8.66665 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter"/>
                </svg>
              </Link>
              <a
                href="#collections"
                className="flex items-center justify-center px-8 py-4 border border-white/30 text-white text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-white hover:text-black transition-colors backdrop-blur-sm"
              >
                Explore Story
              </a>
            </div>

            {/* Feature Tags */}
            <div className="flex flex-wrap items-center gap-6 lg:gap-8 border-t border-white/20 pt-6">
              {["100% Authentic", "Free Shipping ₹999+", "Easy Returns"].map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <svg className="w-3 h-3 text-white/60" viewBox="0 0 12 12" fill="currentColor">
                    <circle cx="6" cy="6" r="3" />
                  </svg>
                  <span className="text-white/60 text-[10px] tracking-[0.2em] uppercase font-medium">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ── Ticker (Bottom Bar) ── */}
        <div className="absolute bottom-0 inset-x-0 border-t border-white/10 bg-black/50 backdrop-blur-md py-3">
          <div className="flex animate-marquee whitespace-nowrap">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="flex items-center gap-12 mx-6 text-[10px] tracking-[0.25em] uppercase text-white/50 font-medium">
                <span>✦ Authentic Craftsmanship</span>
                <span>✦ Global Shipping Available</span>
                <span>✦ Handwoven Silks</span>
                <span>✦ Secure Checkout</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
