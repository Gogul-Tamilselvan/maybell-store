import { Link } from "@tanstack/react-router";

import kurti from "@/assets/images/6 cards/1.webp";
import skirt from "@/assets/images/6 cards/2.webp";
import kurta from "@/assets/images/6 cards/3.webp";
import anarkali from "@/assets/images/6 cards/4.webp";
import saree from "@/assets/images/6 cards/5.webp";
import nightwear from "@/assets/images/6 cards/6.webp";

const items = [
  { name: "Kurtis",    count: "275 items", from: "₹1,299", img: kurti,    category: "Kurtis" },
  { name: "Skirt Set", count: "78 items",  from: "₹2,499", img: skirt,    category: "Skirt Set" },
  { name: "Kurta Set", count: "98 items",  from: "₹1,899", img: kurta,    category: "Kurta Sets" },
  { name: "Anarkalis", count: "56 items",  from: "₹2,899", img: anarkali, category: "Anarkalis" },
  { name: "Sarees",    count: "127 items", from: "₹3,499", img: saree,    category: "Sarees" },
  { name: "Nightwear", count: "42 items",  from: "₹999",   img: nightwear, category: "Nightwear" },
];

export function ShopByCategory() {
  return (
    <section className="bg-[var(--ivory)] py-16 lg:py-20 bg-paisley">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-px w-12 bg-[var(--gold)]" />
            <span className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase">Curated</span>
            <span className="h-px w-12 bg-[var(--gold)]" />
          </div>
          <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)] tracking-wide">Shop By Categories</h2>
        </div>

        <div className="flex gap-5 lg:gap-8 overflow-x-auto scroll-hide pb-4 lg:grid lg:grid-cols-6 lg:overflow-visible">
          {items.map((i) => (
            <Link key={i.name} to="/products" className="group flex-shrink-0 w-44 lg:w-auto text-center">
              <div className="relative aspect-[3/4] overflow-hidden rounded-full p-1 bg-gradient-to-b from-[var(--gold)] to-[var(--maroon)]/30">
                <div className="rounded-full overflow-hidden h-full bg-[var(--ivory)]">
                  <img src={i.img} alt={i.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              </div>
              <h3 className="mt-4 font-display text-lg text-[var(--maroon-deep)]">{i.name}</h3>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)]/60 mt-1">{i.count}</p>
              <p className="font-serif-elegant italic text-[var(--gold)] text-sm mt-1">from {i.from}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}