import { Link } from "@tanstack/react-router";
import offerImg from "@/assets/images/offer.webp";

export function OfferBanner() {
  return (
    <section className="w-full py-0">
      <div 
        className="relative w-full h-[60vh] lg:h-[70vh] bg-fixed bg-cover bg-[35%_center] sm:bg-[40%_center] lg:bg-center bg-no-repeat flex items-center justify-end px-6 lg:px-24"
        style={{ backgroundImage: `url(${offerImg})` }}
      >
        {/* Gradient overlay to ensure text is readable against the background */}
        <div className="absolute inset-0 bg-gradient-to-l from-[var(--maroon-deep)]/90 via-black/20 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-lg text-right lg:pr-12">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs lg:text-sm uppercase mb-3">Limited Time Only</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-6xl text-[var(--ivory)] leading-tight mb-4">Festive Exclusive</h2>
          <p className="font-serif-elegant italic text-[var(--ivory)]/90 text-lg lg:text-xl mb-8">
            Elevate your wardrobe with up to 40% off our finest selections for the season.
          </p>
          <Link 
            to="/products" 
            className="inline-block px-8 py-4 bg-[var(--ivory)] text-[var(--maroon)] font-bold text-xs tracking-[0.2em] uppercase hover:bg-[var(--gold)] hover:text-white transition-colors duration-300"
          >
            Discover More
          </Link>
        </div>
      </div>
    </section>
  );
}
