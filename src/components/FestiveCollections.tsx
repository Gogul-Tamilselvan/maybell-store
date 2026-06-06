import { Link } from "@tanstack/react-router";

import mehendi from "@/assets/images/4 cards/14.webp";
import sangeet from "@/assets/images/4 cards/2.webp";
import evening from "@/assets/images/4 cards/3.webp";
import wedding from "@/assets/images/4 cards/4.webp";

const cards = [
  { title: "Mehendi Perfect Fits", sub: "Sunshine & Henna Days", img: mehendi, category: "Kurtis" },
  { title: "Sangeet Perfect Styles", sub: "For Every Beat & Twirl", img: sangeet, category: "Kurta Sets" },
  { title: "Elegant & Evening Ready", sub: "Made to Shine Tonight", img: evening, category: "Anarkalis" },
  { title: "Wedding Perfect Looks", sub: "Made for the Big Day", img: wedding, category: "Bridal" },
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
            <Link key={c.title} to="/products" search={{ category: c.category }} className="group block">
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}