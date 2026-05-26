import mehendi from "@/assets/collection-mehendi.jpg";
import sangeet from "@/assets/collection-sangeet.jpg";
import evening from "@/assets/collection-evening.jpg";
import wedding from "@/assets/collection-wedding.jpg";

const cards = [
  { title: "Mehendi Perfect Fits", sub: "Sunshine & Henna Days", img: mehendi },
  { title: "Sangeet Perfect Styles", sub: "For Every Beat & Twirl", img: sangeet },
  { title: "Elegant & Evening Ready", sub: "Made to Shine Tonight", img: evening },
  { title: "Wedding Perfect Looks", sub: "Made for the Big Day", img: wedding },
];

export function FestiveCollections() {
  return (
    <section id="collections" className="bg-[var(--cream)] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">✨ The Festive Edit 🪔</p>
          <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)]">Get Festive Ready</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {cards.map((c) => (
            <a key={c.title} href="#" className="group block">
              <div className="relative overflow-hidden arch-frame border border-[var(--gold)]/40 bg-[var(--maroon)]/5">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  className="w-full h-[300px] lg:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--maroon-deep)]/90 via-[var(--maroon-deep)]/10 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 lg:p-6 text-[var(--ivory)] text-center">
                  <h3 className="font-display text-lg lg:text-2xl leading-tight">{c.title}</h3>
                  <p className="font-serif-elegant italic text-[var(--gold-soft)] text-sm mt-1">{c.sub}</p>
                  <div className="mt-3 inline-block text-[10px] tracking-[0.25em] uppercase border-b border-[var(--gold)]/60 pb-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    Shop Edit →
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}