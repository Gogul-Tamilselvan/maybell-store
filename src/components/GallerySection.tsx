import g1 from "@/assets/images/6 cards/1.webp";
import g2 from "@/assets/images/6 cards/2.webp";
import g3 from "@/assets/images/6 cards/3.webp";
import g4 from "@/assets/images/6 cards/4.webp";
import g5 from "@/assets/images/6 cards/5.webp";
import g6 from "@/assets/images/6 cards/6.webp";
import g7 from "@/assets/images/4 cards/14.webp";

// Add one more to make it an even 8 for a better grid if possible, 
// but using the requested 7 images in a masonry layout works perfectly too.
const tiles = [g1, g2, g3, g4, g5, g6, g7];

export function GallerySection() {
  return (
    <section className="bg-[var(--ivory)] py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Lookbook</p>
          <h2 className="font-display font-bold text-3xl lg:text-5xl text-[var(--c-heading)]">Style Gallery</h2>
        </div>
        
        {/* Masonry Gallery Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {tiles.map((t, i) => (
            <div key={i} className="relative overflow-hidden group rounded-sm break-inside-avoid">
              <img 
                src={t} 
                alt="Gallery Item" 
                loading="lazy" 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute inset-0 bg-[var(--maroon-deep)]/0 group-hover:bg-[var(--maroon-deep)]/20 transition-all pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
