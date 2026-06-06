import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Eye, ShoppingBag, Star, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { products, sizes } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "All Products · Maybell" },
      { name: "description", content: "Browse all ethnic wear — sarees, anarkalis, kurta sets, kurtis and more from Maybell." },
    ],
  }),
  component: ProductsPage,
});

const categories = ["All", "Kurtis", "Sarees", "Anarkalis", "Kurta Sets", "Bridal", "Indo-Western"];
const sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Most Loved", "Top Rated"];

function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickView, setQuickView] = useState<(typeof products)[0] | null>(null);
  const [qvSize, setQvSize] = useState("");
  const [qvColor, setQvColor] = useState("");
  const [qvAdded, setQvAdded] = useState(false);

  const { addToCart, toggleWishlist, wishlist, cartCount } = useCart();

  let filtered = activeCategory === "All" ? products : products.filter((p) => p.category === activeCategory);

  if (sortBy === "Price: Low to High") {
    filtered = [...filtered].sort((a, b) => parseInt(a.price.replace(/[₹,]/g, ""), 10) - parseInt(b.price.replace(/[₹,]/g, ""), 10));
  } else if (sortBy === "Price: High to Low") {
    filtered = [...filtered].sort((a, b) => parseInt(b.price.replace(/[₹,]/g, ""), 10) - parseInt(a.price.replace(/[₹,]/g, ""), 10));
  } else if (sortBy === "Most Loved") {
    filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);
  } else if (sortBy === "Top Rated") {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  }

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
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--maroon-deep)]">
      <AnnouncementBar />
      <Navbar />

      {/* Page header */}
      <div className="bg-[var(--cream)] border-b border-[var(--gold)]/20 py-10 text-center">
        <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Boutique Selection</p>
        <h1 className="font-display text-4xl lg:text-6xl text-[var(--maroon-deep)]">All Products</h1>
        <p className="font-serif-elegant italic text-[var(--maroon)]/60 mt-2 text-sm">
          {filtered.length} styles · Handpicked for you
        </p>
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 mt-4 text-[10px] tracking-widest uppercase text-[var(--maroon)]/50">
          <Link to="/" className="hover:text-[var(--maroon)] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[var(--maroon)]">All Products</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10">

        {/* Filter + Sort bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-5 border-b border-[var(--gold)]/25">
          {/* Category pills — desktop */}
          <div className="hidden lg:flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`px-5 py-2 rounded-full text-[11px] tracking-[0.18em] uppercase border transition-all ${
                  activeCategory === c
                    ? "bg-[var(--maroon)] text-[var(--ivory)] border-[var(--maroon)]"
                    : "border-[var(--gold)]/40 text-[var(--maroon-deep)]/70 hover:border-[var(--gold)] hover:text-[var(--maroon-deep)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[var(--gold)]/40 rounded-full text-[11px] tracking-widest uppercase text-[var(--maroon-deep)]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filter
          </button>

          {/* Result count — mobile */}
          <p className="lg:hidden text-[11px] text-[var(--maroon)]/60 tracking-wider uppercase">
            {filtered.length} results
          </p>

          {/* Sort */}
          <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-[var(--maroon-deep)]/70">
            <span>Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-b border-[var(--gold)]/40 py-1 focus:outline-none text-[var(--maroon)] cursor-pointer"
            >
              {sortOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </div>
        </div>

        {/* Mobile filter drawer */}
        {filtersOpen && (
          <div className="fixed inset-0 z-50 bg-black/50 lg:hidden" onClick={() => setFiltersOpen(false)}>
            <div className="absolute bottom-0 inset-x-0 bg-[var(--ivory)] rounded-t-2xl p-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-xl text-[var(--maroon-deep)]">Filter by Category</h3>
                <button onClick={() => setFiltersOpen(false)}><X className="w-5 h-5 text-[var(--maroon)]" /></button>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => { setActiveCategory(c); setFiltersOpen(false); }}
                    className={`px-5 py-2.5 rounded-full text-[11px] tracking-[0.18em] uppercase border transition-all ${
                      activeCategory === c
                        ? "bg-[var(--maroon)] text-[var(--ivory)] border-[var(--maroon)]"
                        : "border-[var(--gold)]/40 text-[var(--maroon-deep)]/70"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif-elegant italic text-[var(--maroon)]/50 text-xl">No products found in this category.</p>
            <button onClick={() => setActiveCategory("All")} className="mt-4 text-[11px] uppercase tracking-widest text-[var(--maroon)] underline underline-offset-4">
              Clear filter
            </button>
          </div>
        ) : (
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

                    {p.badge && (
                      <span className={`absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase px-2 py-1 ${
                        p.badge === "SALE" ? "bg-[var(--maroon)] text-[var(--ivory)]" :
                        p.badge === "BRIDAL" ? "bg-[var(--gold)] text-[var(--maroon-deep)]" :
                        "bg-[var(--ivory)] text-[var(--maroon)] border border-[var(--gold)]/40"
                      }`}>
                        {p.badge}
                      </span>
                    )}

                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[var(--ivory)]/90 backdrop-blur grid place-items-center hover:bg-[var(--ivory)] transition-all"
                      aria-label="Wishlist"
                    >
                      <Heart className={`w-4 h-4 ${wished ? "fill-[var(--maroon)] text-[var(--maroon)]" : "text-[var(--maroon-deep)]"}`} />
                    </button>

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
        )}
      </div>

      <Footer />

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
                <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--maroon-deep)]/70 mb-2">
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
                          : "border-[var(--maroon)]/30 hover:border-[var(--maroon)]"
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
                    qvAdded ? "bg-green-600 text-white"
                    : qvSize ? "bg-[var(--maroon)] text-[var(--ivory)] hover:bg-[var(--maroon-deep)]"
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

      {/* Mobile sticky cart */}
      <Link to="/cart" aria-label="Cart" className="lg:hidden fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full bg-[var(--maroon)] text-[var(--ivory)] grid place-items-center shadow-2xl hover:bg-[var(--maroon-deep)]">
        <ShoppingBag className="w-5 h-5" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[var(--gold)] text-[var(--maroon-deep)] text-[10px] rounded-full w-5 h-5 grid place-items-center font-semibold">
            {cartCount > 9 ? "9+" : cartCount}
          </span>
        )}
      </Link>
    </div>
  );
}
