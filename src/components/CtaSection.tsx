import { Link } from "@tanstack/react-router";
import ctaImg from "@/assets/images/cta.webp";

export function CtaSection() {
  return (
    <section className="relative w-full min-h-[60vh] py-16 lg:py-0 lg:h-[70vh] flex items-center justify-end px-6 lg:px-24 border-t border-[var(--gold)]/20 overflow-hidden">
      {/* Background Image */}
      <img 
        src={ctaImg} 
        alt="Maybell Boutique Experience" 
        loading="lazy" 
        className="absolute inset-0 w-full h-full object-cover object-[15%_center] sm:object-left lg:object-[center_25%]"
      />
      
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-l from-[var(--maroon-deep)]/90 via-black/30 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 max-w-lg text-right lg:pr-8">
        <p className="text-[var(--gold)] tracking-[0.3em] text-xs lg:text-sm uppercase mb-4">The Maybell Experience</p>
        <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-[var(--ivory)] mb-6 leading-tight">Crafted for Your Big Day</h2>
        <p className="font-serif-elegant italic text-[var(--ivory)]/90 text-lg lg:text-xl mb-10">
          Step into our world of timeless elegance. Discover handwoven kanjivarams, bespoke bridal wear, and personalized styling consultations.
        </p>
        <div>
          <Link 
            to="/products" 
            className="inline-block px-8 py-4 bg-[var(--gold)] text-[var(--maroon-deep)] font-bold text-xs tracking-[0.2em] uppercase hover:bg-[var(--ivory)] transition-colors duration-300 shadow-xl"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </section>
  );
}
