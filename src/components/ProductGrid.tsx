import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { products, sizes } from "@/data/products";
import { useCart } from "@/context/CartContext";

const filters = ["All", "Bridal", "Sarees", "Anarkalis", "Kurta Sets", "Indo-Western"];

export function ProductGrid() {
  const [active, setActive] = useState("All");
  const [quickView, setQuickView] = useState<(typeof products)[0] | null>(null);
  const [qvSize, setQvSize] = useState("");
  const [qvColor, setQvColor] = useState("");
  const [qvAdded, setQvAdded] = useState(false);
  const [sortBy, setSortBy] = useState("Featured");

  const { addToCart, toggleWishlist, wishlist } = useCart();

  let filtered = active === "All" ? products : products.filter((p) => p.category === active);

  if (sortBy === "Price: Low to High") {
    filtered = [...filtered].sort(
      (a, b) =>
        parseInt(a.price.replace(/[₹,]/g, ""), 10) - parseInt(b.price.replace(/[₹,]/g, ""), 10)
    );
  } else if (sortBy === "Price: High to Low") {
    filtered = [...filtered].sort(
      (a, b) =>
        parseInt(b.price.replace(/[₹,]/g, ""), 10) - parseInt(a.price.replace(/[₹,]/g, ""), 10)
    );
  } else if (sortBy === "Most Loved") {
    filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  }

  // Homepage shows max 8 products
  filtered = filtered.slice(0, 8);

  function openQuickView(p: (typeof products)[0]) {
    setQuickView(p);
    setQvSize("");
    setQvColor(p.colors[0]);
    setQvAdded(false);
  }

  function handleQvAddToCart() {
    if (!quickView || !qvSize) return;
    addToCart(quickView, qvSize, qvColor);
    setQvAdded(true);
    setTimeout(() => setQvAdded(false), 2000);
  }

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
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-b border-[var(--gold)]/40 py-1 focus:outline-none text-[var(--maroon)]"
            >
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
                  <Link to={`/product/${p.id}`}>
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </Link>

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
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[var(--ivory)]/90 backdrop-blur grid place-items-center hover:bg-[var(--ivory)] transition-all"
                    aria-label="Wishlist"
                  >
                    <Heart className={`w-4 h-4 ${wished ? "fill-[var(--maroon)] text-[var(--maroon)]" : "text-[var(--maroon-deep)]"}`} />
                  </button>

                  {/* Hover overlay */}
                  <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      onClick={() => openQuickView(p)}
                      className="flex-1 bg-[var(--ivory)]/95 backdrop-blur text-[var(--maroon-deep)] text-[11px] tracking-[0.18em] uppercase py-2.5 flex items-center justify-center gap-2 hover:bg-[var(--gold)] transition-all"
                    >
                      <Eye className="w-4 h-4" /> Quick View
                    </button>
                    <button
                      onClick={() => addToCart(p, "M", p.colors[0])}
                      className="bg-[var(--maroon)] text-[var(--ivory)] px-3 hover:bg-[var(--maroon-deep)] transition-all"
                      aria-label="Add to cart"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="pt-4 text-center">
                  <p className="text-[10px] tracking-[0.25em] uppercase text-[var(--maroon)]/55">{p.category}</p>
                  <Link to={`/product/${p.id}`}>
                    <h3 className="font-display text-base lg:text-lg text-[var(--maroon-deep)] mt-1 leading-tight hover:text-[var(--maroon)] transition-colors">
                      {p.name}
                    </h3>
                  </Link>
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
          <Link to="/products" className="inline-block px-10 py-3 rounded-full border border-[var(--maroon)] text-[var(--maroon)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all">
            View All 1,240+ Styles
          </Link>
        </div>
      </div>

      {/* Quick view modal */}
      {quickView && (
        <div
          className="fixed inset-0 z-50 bg-[var(--maroon-deep)]/70 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setQuickView(null)}
        >
          <div
            className="bg-[var(--ivory)] max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Link to={`/product/${quickView.id}`} onClick={() => setQuickView(null)}>
              <img src={quickView.img} alt={quickView.name} className="w-full h-72 md:h-full object-cover hover:opacity-95 transition-opacity" />
            </Link>
            <div className="p-8 lg:p-10">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--gold)] mb-2">{quickView.category}</p>
              <Link to={`/product/${quickView.id}`} onClick={() => setQuickView(null)}>
                <h3 className="font-display text-3xl text-[var(--maroon-deep)] hover:text-[var(--maroon)] transition-colors">
                  {quickView.name}
                </h3>
              </Link>
              <div className="flex items-center gap-2 mt-2 text-sm text-[var(--maroon)]/70">
                <Star className="w-4 h-4 fill-[var(--gold)] text-[var(--gold)]" /> {quickView.rating} ({quickView.reviews} reviews)
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl text-[var(--maroon)]">{quickView.price}</span>
                <span className="text-[var(--maroon)]/40 line-through">{quickView.mrp}</span>
                <span className="text-[var(--gold)] text-sm">
                  {Math.round(
                    ((parseInt(quickView.mrp.replace(/[₹,]/g, ""), 10) - parseInt(quickView.price.replace(/[₹,]/g, ""), 10)) /
                      parseInt(quickView.mrp.replace(/[₹,]/g, ""), 10)) * 100
                  )}% off
                </span>
              </div>

              <div className="mt-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--maroon-deep)]/70 mb-2">Color</p>
                <div className="flex gap-2">
                  {quickView.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setQvColor(c)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${qvColor === c ? "border-[var(--maroon)] scale-110" : "border-transparent hover:border-[var(--gold)]"}`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className={`text-[11px] tracking-[0.2em] uppercase mb-2 ${!qvSize && qvAdded === false ? "text-[var(--maroon-deep)]/70" : "text-[var(--maroon-deep)]/70"}`}>
                  Size {!qvSize && <span className="text-red-400 text-[10px]">(required)</span>}
                </p>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setQvSize(s)}
                      className={`w-11 h-11 border text-sm transition-all ${
                        qvSize === s
                          ? "border-[var(--maroon)] bg-[var(--maroon)] text-[var(--ivory)]"
                          : "border-[var(--maroon)]/30 hover:border-[var(--maroon)] hover:bg-[var(--maroon)]/5"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[var(--maroon)]/60 mt-4">✦ COD Available · Free Shipping · 7-Day Returns</p>

              <div className="mt-5 flex gap-3">
                <button
                  onClick={handleQvAddToCart}
                  disabled={!qvSize}
                  className={`flex-1 py-3 text-[11px] tracking-[0.25em] uppercase transition-all ${
                    qvAdded
                      ? "bg-green-600 text-white"
                      : qvSize
                      ? "bg-[var(--maroon)] text-[var(--ivory)] hover:bg-[var(--maroon-deep)]"
                      : "bg-[var(--maroon)]/40 text-[var(--ivory)] cursor-not-allowed"
                  }`}
                >
                  {qvAdded ? "Added ✓" : "Add to Cart"}
                </button>
                <button
                  onClick={() => toggleWishlist(quickView.id)}
                  className="px-5 border border-[var(--maroon)] text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all"
                >
                  <Heart className={`w-4 h-4 ${wishlist.includes(quickView.id) ? "fill-current" : ""}`} />
                </button>
              </div>
              <Link
                to={`/product/${quickView.id}`}
                onClick={() => setQuickView(null)}
                className="mt-3 block w-full py-3 border border-[var(--maroon)] text-[var(--maroon)] text-[11px] tracking-[0.25em] uppercase text-center hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all"
              >
                View Full Details
              </Link>
              <button onClick={() => setQuickView(null)} className="mt-3 block w-full text-xs uppercase tracking-widest text-[var(--maroon)]/60 hover:text-[var(--maroon)] text-center">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
