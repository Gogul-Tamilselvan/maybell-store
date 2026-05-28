import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [{ title: "Your Cart · Maybell" }],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const shipping = cartTotal > 0 && cartTotal < 999 ? 99 : 0;
  const grandTotal = cartTotal + shipping;

  function handleCheckout() {
    if (!isAuthenticated) {
      navigate({ to: "/login" });
    } else {
      navigate({ to: "/checkout" });
    }
  }

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      {/* Header */}
      <div className="bg-[var(--ivory)] border-b border-[var(--gold)]/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-[var(--maroon)]/70 hover:text-[var(--maroon)] text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <Link to="/" className="font-logo text-3xl leading-none">
            <span className="text-gold-gradient">May</span><span className="text-[var(--maroon)]">bell</span>
          </Link>
          <div className="flex items-center gap-2 text-[var(--maroon-deep)]/70 text-sm">
            <ShoppingBag className="w-4 h-4" />
            <span>{items.length} item{items.length !== 1 ? "s" : ""}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10">
        <div className="mb-8">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-1">Review</p>
          <h1 className="font-display text-4xl text-[var(--maroon-deep)]">Your Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <ShoppingBag className="w-16 h-16 text-[var(--maroon)]/20 mx-auto mb-4" />
            <h2 className="font-display text-2xl text-[var(--maroon-deep)] mb-2">Your cart is empty</h2>
            <p className="text-[var(--maroon)]/60 mb-8 font-serif-elegant italic">
              Discover our festive collection and add something beautiful.
            </p>
            <Link
              to="/"
              className="inline-block px-10 py-3 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-4 lg:p-6 flex gap-4 lg:gap-6"
                >
                  <Link to={`/product/${item.product.id}`}>
                    <img
                      src={item.product.img}
                      alt={item.product.name}
                      className="w-24 h-32 lg:w-28 lg:h-36 object-cover flex-shrink-0 hover:opacity-90 transition-opacity"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)]/55">
                          {item.product.category}
                        </p>
                        <Link to={`/product/${item.product.id}`}>
                          <h3 className="font-display text-lg text-[var(--maroon-deep)] mt-0.5 hover:text-[var(--maroon)] transition-colors">
                            {item.product.name}
                          </h3>
                        </Link>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-[var(--maroon)]/40 hover:text-[var(--maroon)] transition-colors flex-shrink-0"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-4 mt-3 text-xs text-[var(--maroon-deep)]/70">
                      <span>
                        Size: <span className="font-medium text-[var(--maroon-deep)]">{item.size}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        Color:{" "}
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[var(--maroon)]/20 inline-block"
                          style={{ background: item.color }}
                        />
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-[var(--gold)]/30">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)
                          }
                          className="w-8 h-8 flex items-center justify-center text-[var(--maroon)] hover:bg-[var(--cream)] transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center text-sm font-medium text-[var(--maroon-deep)]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)
                          }
                          className="w-8 h-8 flex items-center justify-center text-[var(--maroon)] hover:bg-[var(--cream)] transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-display text-xl text-[var(--maroon)]">
                          ₹{(
                            parseInt(item.product.price.replace(/[₹,]/g, ""), 10) * item.quantity
                          ).toLocaleString("en-IN")}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-xs text-[var(--maroon)]/50">
                            {item.product.price} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo code */}
              <div className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-5">
                <p className="text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-3">
                  Promo Code
                </p>
                <div className="flex gap-3">
                  <input
                    placeholder="Enter code (e.g. MAY30)"
                    className="flex-1 border-b border-[var(--gold)]/40 bg-transparent py-2 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 text-sm"
                  />
                  <button className="px-5 py-2 border border-[var(--maroon)] text-[var(--maroon)] text-[11px] tracking-[0.2em] uppercase hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all">
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-6 sticky top-24">
                <h2 className="font-display text-xl text-[var(--maroon-deep)] mb-6 pb-4 border-b border-[var(--gold)]/20">
                  Order Summary
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-[var(--maroon-deep)]/80">
                    <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                    <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-[var(--maroon-deep)]/80">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                      {shipping === 0 ? "FREE" : `₹${shipping}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-[var(--maroon)]/50">
                      Add ₹{(999 - cartTotal).toLocaleString("en-IN")} more for free shipping
                    </p>
                  )}
                  <div className="border-t border-[var(--gold)]/20 pt-3 flex justify-between font-display text-xl text-[var(--maroon-deep)]">
                    <span>Total</span>
                    <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full mt-6 py-4 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>

                <div className="mt-4 space-y-2 text-xs text-[var(--maroon)]/60 text-center">
                  <p>✦ Secure Checkout · SSL Encrypted</p>
                  <p>✦ COD Available · 7-Day Returns</p>
                </div>

                <div className="mt-4 pt-4 border-t border-[var(--gold)]/20 flex justify-center gap-3 text-[10px] text-[var(--maroon)]/50 tracking-wider">
                  <span>VISA</span><span>•</span><span>MasterCard</span><span>•</span>
                  <span>UPI</span><span>•</span><span>COD</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
