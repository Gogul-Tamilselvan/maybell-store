import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import p5 from "@/assets/product-5.jpg";
import p6 from "@/assets/product-6.jpg";
import p7 from "@/assets/product-7.jpg";
import p8 from "@/assets/product-8.jpg";

type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  mrp: string;
  rating: number;
  reviews: number;
  badge?: "NEW" | "SALE" | "BRIDAL";
  img: string;
  colors: string[];
};

const products: Product[] = [
  { id: 1, name: "Marigold Cotton Kurti", category: "Kurtis", price: "₹1,299", mrp: "₹2,499", rating: 4.8, reviews: 142, badge: "NEW", img: p1, colors: ["#D4982B", "#7B1E2B", "#1F5F6B"] },
  { id: 2, name: "Maroon Kanjivaram Silk Saree", category: "Sarees", price: "₹6,499", mrp: "₹9,999", rating: 4.9, reviews: 286, badge: "BRIDAL", img: p2, colors: ["#7B1E2B", "#4A1E4F", "#0d0d0d"] },
  { id: 3, name: "Royal Blue Embroidered Anarkali", category: "Anarkalis", price: "₹3,499", mrp: "₹5,299", rating: 4.7, reviews: 98, badge: "SALE", img: p3, colors: ["#1F5F6B", "#7A1E55", "#5A0F1F"] },
  { id: 4, name: "Crimson Bridal Lehenga", category: "Bridal", price: "₹14,999", mrp: "₹22,000", rating: 5.0, reviews: 64, badge: "BRIDAL", img: p4, colors: ["#7B1E2B", "#C9A24C"] },
  { id: 5, name: "Sage Embroidered Kurta Set", category: "Kurta Sets", price: "₹2,899", mrp: "₹4,199", rating: 4.6, reviews: 73, img: p5, colors: ["#87a878", "#FBF6EC", "#D4982B"] },
  { id: 6, name: "Rose Cape Indo-Western Dress", category: "Indo-Western", price: "₹2,499", mrp: "₹3,999", rating: 4.5, reviews: 51, badge: "NEW", img: p6, colors: ["#c17c74", "#7A1E55"] },
  { id: 7, name: "Peacock Banarasi Silk Saree", category: "Sarees", price: "₹4,999", mrp: "₹7,499", rating: 4.8, reviews: 124, img: p7, colors: ["#1F5F6B", "#4A1E4F", "#7B1E2B"] },
  { id: 8, name: "Ivory Mirror-Work Anarkali", category: "Anarkalis", price: "₹4,299", mrp: "₹6,500", rating: 4.7, reviews: 89, badge: "SALE", img: p8, colors: ["#FBF6EC", "#C9A24C"] },
];

const filters = ["All", "Bridal", "Sarees", "Anarkalis", "Kurta Sets", "Indo-Western"];
const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

export function ProductGrid() {
  const [active, setActive] = useState("All");
  const [wishlist, setWishlist] = useState<number[]>([2]);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="bg-[var(--ivory)] py-16 lg:py-24 bg-paisley">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Boutique Selection</p>
          <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)]">New In · Festive Arrivals</h2>
        </div>

        {/* Filter / sort bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-[var(--gold)]/25">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-1.5 rounded-full text-[11px] tracking-[0.18em] uppercase border transition-all ${
                  active === f
                    ? "bg-[var(--maroon)] text-[var(--ivory)] border-[var(--maroon)]"
                    : "border-[var(--gold)]/40 text-[var(--maroon-deep)]/80 hover:border-[var(--gold)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-[var(--maroon-deep)]/70">
            <span>Sort:</span>
            <select className="bg-transparent border-b border-[var(--gold)]/40 py-1 focus:outline-none text-[var(--maroon)]">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Most Loved</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8">
          {filtered.map((p) => {
            const wished = wishlist.includes(p.id);
            return (
              <article key={p.id} className="group flex flex-col">
                <div className="relative overflow-hidden bg-[var(--cream)] aspect-[3/4]">
                  <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />

                  {/* Badges */}
                  {p.badge && (
                    <span className={`absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase px-2 py-1 ${
                      p.badge === "SALE" ? "bg-[var(--maroon)] text-[var(--ivory)]" :
                      p.badge === "BRIDAL" ? "bg-[var(--gold)] text-[var(--maroon-deep)]" :
                      "bg-[var(--ivory)] text-[var(--maroon)] border border-[var(--gold)]/40"
                    }`}>
                      {p.badge}
                    </span>
                  )}

                  {/* Wishlist */}
                  <button
                    onClick={() => setWishlist((w) => wished ? w.filter((x) => x !== p.id) : [...w, p.id])}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[var(--ivory)]/90 backdrop-blur grid place-items-center hover:bg-[var(--ivory)] transition-all"
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${wished ? "fill-[var(--maroon)] text-[var(--maroon)]" : "text-[var(--maroon-deep)]"}`} />
                  </button>

                  {/* Hover overlay */}
                  <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      onClick={() => setQuickView(p)}
                      className="flex-1 bg-[var(--ivory)]/95 backdrop-blur text-[var(--maroon-deep)] text-[11px] tracking-[0.18em] uppercase py-2.5 flex items-center justify-center gap-2 hover:bg-[var(--gold)] transition-all"
                    >
                      <Eye className="w-4 h-4" /> Quick View
                    </button>
                    <button className="bg-[var(--maroon)] text-[var(--ivory)] px-3 hover:bg-[var(--maroon-deep)] transition-all" aria-label="Add to cart">
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="pt-4 text-center">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[var(--maroon)]/55">{p.category}</p>
                  <h3 className="font-display text-base lg:text-lg text-[var(--maroon-deep)] mt-1 leading-tight">{p.name}</h3>
                  <div className="flex items-center justify-center gap-1 mt-1.5 text-[11px] text-[var(--maroon)]/70">
                    <Star className="w-3.5 h-3.5 fill-[var(--gold)] text-[var(--gold)]" />
                    <span>{p.rating}</span>
                    <span className="opacity-50">({p.reviews})</span>
                  </div>
                  <div className="mt-2 flex items-center justify-center gap-2">
                    <span className="font-display text-lg text-[var(--maroon)]">{p.price}</span>
                    <span className="text-xs text-[var(--maroon)]/40 line-through">{p.mrp}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    {p.colors.map((c, i) => (
                      <span key={i} className="w-3 h-3 rounded-full border border-[var(--maroon)]/20" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a href="#" className="inline-block px-10 py-3 rounded-full border border-[var(--maroon)] text-[var(--maroon)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all">
            View All 1,240+ Styles
          </a>
        </div>
      </div>

      {/* Quick view modal */}
      {quickView && (
        <div className="fixed inset-0 z-50 bg-[var(--maroon-deep)]/70 backdrop-blur-sm grid place-items-center p-4" onClick={() => setQuickView(null)}>
          <div className="bg-[var(--ivory)] max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <img src={quickView.img} alt={quickView.name} className="w-full h-72 md:h-full object-cover" />
            <div className="p-8 lg:p-10">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--gold)] mb-2">{quickView.category}</p>
              <h3 className="font-display text-3xl text-[var(--maroon-deep)]">{quickView.name}</h3>
              <div className="flex items-center gap-2 mt-2 text-sm text-[var(--maroon)]/70">
                <Star className="w-4 h-4 fill-[var(--gold)] text-[var(--gold)]" /> {quickView.rating} ({quickView.reviews} reviews)
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl text-[var(--maroon)]">{quickView.price}</span>
                <span className="text-[var(--maroon)]/40 line-through">{quickView.mrp}</span>
                <span className="text-[var(--gold)] text-sm">Save 35%</span>
              </div>

              <div className="mt-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--maroon-deep)]/70 mb-2">Color</p>
                <div className="flex gap-2">
                  {quickView.colors.map((c, i) => (
                    <button key={i} className="w-8 h-8 rounded-full border-2 border-transparent hover:border-[var(--gold)]" style={{ background: c }} />
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--maroon-deep)]/70 mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => (
                    <button key={s} className="w-11 h-11 border border-[var(--maroon)]/30 text-sm hover:border-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all">{s}</button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border border-[var(--gold)]/30 p-3 rounded-sm text-sm">
                <input placeholder="Enter pincode" className="flex-1 bg-transparent focus:outline-none text-[var(--maroon-deep)]" />
                <button className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)] font-medium">Check</button>
              </div>
              <p className="text-xs text-[var(--maroon)]/60 mt-2">✦ COD Available · Free Shipping · 7-Day Returns</p>

              <div className="mt-6 flex gap-3">
                <button className="flex-1 bg-[var(--maroon)] text-[var(--ivory)] py-3 text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)]">Add to Cart</button>
                <button className="px-5 border border-[var(--maroon)] text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <button onClick={() => setQuickView(null)} className="mt-4 text-xs uppercase tracking-widest text-[var(--maroon)]/60 hover:text-[var(--maroon)]">Close</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}