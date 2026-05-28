import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Heart, ShoppingBag, Star, ArrowLeft, Truck, RotateCcw, ShieldCheck, ChevronDown, ChevronUp } from "lucide-react";
import { products, sizes } from "@/data/products";
import { useCart } from "@/context/CartContext";

export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const product = products.find((p) => p.id === parseInt(params.id));
    return {
      meta: [{ title: product ? `${product.name} · Maybell` : "Product · Maybell" }],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { id } = Route.useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [pincodeMsg, setPincodeMsg] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(true);

  if (!product) {
    return (
      <div className="min-h-screen bg-[var(--cream)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl text-[var(--maroon-deep)] mb-4">Product not found</h2>
          <Link to="/" className="inline-block px-8 py-3 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isWished = wishlist.includes(product.id);
  const discount = Math.round(
    ((parseInt(product.mrp.replace(/[₹,]/g, ""), 10) - parseInt(product.price.replace(/[₹,]/g, ""), 10)) /
      parseInt(product.mrp.replace(/[₹,]/g, ""), 10)) *
      100
  );

  function handleAddToCart() {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  function handleBuyNow() {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, selectedColor);
    navigate({ to: "/cart" });
  }

  function checkPincode() {
    if (pincode.length === 6) {
      setPincodeMsg("✓ Delivery available by " + new Date(Date.now() + 5 * 86400000).toLocaleDateString("en-IN", { day: "numeric", month: "short" }));
    } else {
      setPincodeMsg("Please enter a valid 6-digit pincode.");
    }
  }

  // Related products (same category, excluding current)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      {/* Header */}
      <div className="bg-[var(--ivory)] border-b border-[var(--gold)]/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <button onClick={() => navigate({ to: "/" })} className="flex items-center gap-2 text-[var(--maroon)]/70 hover:text-[var(--maroon)] text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <Link to="/" className="font-logo text-3xl leading-none">
            <span className="text-gold-gradient">May</span><span className="text-[var(--maroon)]">bell</span>
          </Link>
          <Link to="/cart" className="flex items-center gap-2 text-[var(--maroon)]/70 hover:text-[var(--maroon)] text-sm transition-colors">
            <ShoppingBag className="w-4 h-4" /> Cart
          </Link>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3">
        <nav className="flex items-center gap-2 text-xs text-[var(--maroon)]/60">
          <Link to="/" className="hover:text-[var(--maroon)] transition-colors">Home</Link>
          <span>/</span>
          <span className="hover:text-[var(--maroon)] cursor-pointer transition-colors">{product.category}</span>
          <span>/</span>
          <span className="text-[var(--maroon-deep)]">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Product image */}
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden bg-[var(--cream)] border border-[var(--gold)]/20">
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.badge && (
              <span className={`absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 ${
                product.badge === "SALE" ? "bg-[var(--maroon)] text-[var(--ivory)]" :
                product.badge === "BRIDAL" ? "bg-[var(--gold)] text-[var(--maroon-deep)]" :
                "bg-[var(--ivory)] text-[var(--maroon)] border border-[var(--gold)]/40"
              }`}>
                {product.badge}
              </span>
            )}
            <button
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--ivory)]/90 backdrop-blur grid place-items-center hover:bg-[var(--ivory)] transition-all shadow-md"
              aria-label="Add to wishlist"
            >
              <Heart className={`w-5 h-5 ${isWished ? "fill-[var(--maroon)] text-[var(--maroon)]" : "text-[var(--maroon-deep)]"}`} />
            </button>
          </div>

          {/* Product info */}
          <div className="py-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--gold)] mb-2">{product.category}</p>
            <h1 className="font-display text-3xl lg:text-4xl text-[var(--maroon-deep)] leading-tight">{product.name}</h1>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--gold)]/30"}`} />
                ))}
              </div>
              <span className="text-sm text-[var(--maroon)]/70">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="font-display text-4xl text-[var(--maroon)]">{product.price}</span>
              <span className="text-[var(--maroon)]/40 line-through text-lg">{product.mrp}</span>
              <span className="text-green-600 text-sm font-medium bg-green-50 px-2 py-0.5 rounded-full">
                {discount}% off
              </span>
            </div>
            <p className="text-xs text-[var(--maroon)]/50 mt-1">Inclusive of all taxes</p>

            {/* Color */}
            <div className="mt-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--maroon-deep)]/70 mb-3">
                Color: <span className="text-[var(--maroon-deep)] font-medium">{selectedColor}</span>
              </p>
              <div className="flex gap-2.5">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(c)}
                    className={`w-9 h-9 rounded-full border-2 transition-all ${selectedColor === c ? "border-[var(--maroon)] scale-110" : "border-transparent hover:border-[var(--gold)]"}`}
                    style={{ background: c }}
                    aria-label={`Color ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <p className={`text-[11px] tracking-[0.2em] uppercase ${sizeError ? "text-red-500" : "text-[var(--maroon-deep)]/70"}`}>
                  {sizeError ? "Please select a size" : "Select Size"}
                </p>
                <button className="text-xs text-[var(--maroon)] underline underline-offset-2 hover:text-[var(--gold)] transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSelectedSize(s); setSizeError(false); }}
                    className={`w-12 h-12 border text-sm transition-all ${
                      selectedSize === s
                        ? "border-[var(--maroon)] bg-[var(--maroon)] text-[var(--ivory)]"
                        : "border-[var(--maroon)]/30 text-[var(--maroon-deep)] hover:border-[var(--maroon)] hover:bg-[var(--maroon)]/5"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--maroon-deep)]/70 mb-3">Quantity</p>
              <div className="flex items-center border border-[var(--gold)]/30 w-fit">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-[var(--maroon)] hover:bg-[var(--cream)] transition-colors"
                >
                  −
                </button>
                <span className="w-12 text-center text-sm font-medium text-[var(--maroon-deep)]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-[var(--maroon)] hover:bg-[var(--cream)] transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Pincode check */}
            <div className="mt-6 flex items-center gap-2 border border-[var(--gold)]/30 p-3">
              <input
                value={pincode}
                onChange={(e) => { setPincode(e.target.value); setPincodeMsg(""); }}
                placeholder="Enter pincode to check delivery"
                maxLength={6}
                className="flex-1 bg-transparent focus:outline-none text-[var(--maroon-deep)] text-sm placeholder:text-[var(--maroon)]/30"
              />
              <button onClick={checkPincode} className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)] font-medium hover:text-[var(--gold)] transition-colors">
                Check
              </button>
            </div>
            {pincodeMsg && (
              <p className={`text-xs mt-1.5 ${pincodeMsg.startsWith("✓") ? "text-green-600" : "text-red-500"}`}>
                {pincodeMsg}
              </p>
            )}

            {/* CTA buttons */}
            <div className="mt-6 flex gap-3">
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-4 text-[11px] tracking-[0.25em] uppercase transition-all flex items-center justify-center gap-2 ${
                  addedToCart
                    ? "bg-green-600 text-white"
                    : "bg-[var(--maroon)] text-[var(--ivory)] hover:bg-[var(--maroon-deep)]"
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                {addedToCart ? "Added to Cart ✓" : "Add to Cart"}
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className="px-5 border border-[var(--maroon)] text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all"
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWished ? "fill-current" : ""}`} />
              </button>
            </div>
            <button
              onClick={handleBuyNow}
              className="mt-3 w-full py-4 border-2 border-[var(--maroon)] text-[var(--maroon)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all"
            >
              Buy Now
            </button>

            {/* Trust badges */}
            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="flex flex-col items-center gap-1.5 text-[var(--maroon)]/70">
                <Truck className="w-5 h-5 text-[var(--maroon)]" />
                <span>Free Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-[var(--maroon)]/70">
                <RotateCcw className="w-5 h-5 text-[var(--maroon)]" />
                <span>7-Day Returns</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 text-[var(--maroon)]/70">
                <ShieldCheck className="w-5 h-5 text-[var(--maroon)]" />
                <span>Secure Pay</span>
              </div>
            </div>

            {/* Product details accordion */}
            <div className="mt-8 border-t border-[var(--gold)]/20">
              <button
                onClick={() => setDetailsOpen(!detailsOpen)}
                className="w-full flex items-center justify-between py-4 text-[11px] tracking-[0.2em] uppercase text-[var(--maroon-deep)]"
              >
                Product Details
                {detailsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {detailsOpen && (
                <div className="pb-4 space-y-3 text-sm text-[var(--maroon-deep)]/80">
                  <p className="leading-relaxed">{product.description}</p>
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="bg-[var(--cream)] p-3">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)]/60 mb-1">Fabric</p>
                      <p className="font-medium text-[var(--maroon-deep)]">{product.fabric}</p>
                    </div>
                    <div className="bg-[var(--cream)] p-3">
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)]/60 mb-1">Occasion</p>
                      <p className="font-medium text-[var(--maroon-deep)]">{product.occasion}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <div className="text-center mb-8">
              <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">You May Also Like</p>
              <h2 className="font-display text-3xl text-[var(--maroon-deep)]">Similar Styles</h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <Link key={p.id} to={`/product/${p.id}`} className="group">
                  <div className="relative overflow-hidden bg-[var(--cream)] aspect-[3/4]">
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    {p.badge && (
                      <span className={`absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase px-2 py-1 ${
                        p.badge === "SALE" ? "bg-[var(--maroon)] text-[var(--ivory)]" :
                        p.badge === "BRIDAL" ? "bg-[var(--gold)] text-[var(--maroon-deep)]" :
                        "bg-[var(--ivory)] text-[var(--maroon)] border border-[var(--gold)]/40"
                      }`}>{p.badge}</span>
                    )}
                  </div>
                  <div className="pt-3 text-center">
                    <h3 className="font-display text-base text-[var(--maroon-deep)] group-hover:text-[var(--maroon)] transition-colors">{p.name}</h3>
                    <div className="mt-1 flex items-center justify-center gap-2">
                      <span className="font-display text-lg text-[var(--maroon)]">{p.price}</span>
                      <span className="text-xs text-[var(--maroon)]/40 line-through">{p.mrp}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
