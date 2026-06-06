import g1 from "@/assets/images/6 cards/1.webp";
import g2 from "@/assets/images/6 cards/2.webp";
import g3 from "@/assets/images/6 cards/3.webp";
import g4 from "@/assets/images/6 cards/4.webp";
import g5 from "@/assets/images/6 cards/5.webp";
import g6 from "@/assets/images/6 cards/6.webp";
import g7 from "@/assets/images/4 cards/14.webp";

const tiles = [g1, g2, g3, g4, g5, g6, g7];

export function InstagramGallery() {
  return (
    <section className="bg-[var(--ivory)] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Follow Our Story</p>
          <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)]">@maybell_india</h2>
        </div>
        <div className="flex gap-3 lg:gap-4 overflow-x-auto scroll-hide pb-3">
          {tiles.map((t, i) => (
            <a key={i} href="#" className="relative flex-shrink-0 w-56 h-72 lg:w-64 lg:h-80 overflow-hidden group">
              <img src={t} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-[var(--maroon-deep)]/0 group-hover:bg-[var(--maroon-deep)]/40 transition-all grid place-items-center">
                <span className="opacity-0 group-hover:opacity-100 text-[var(--ivory)] font-serif-elegant italic">View Reel →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}