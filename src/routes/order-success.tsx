import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Package, Truck, Home } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/order-success")({
  head: () => ({
    meta: [{ title: "Order Confirmed · Maybell" }],
  }),
  component: OrderSuccessPage,
});

function OrderSuccessPage() {
  const { user } = useAuth();
  // Generate a random order ID
  const orderId = `MBL${Math.floor(100000 + Math.random() * 900000)}`;
  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + 5);
  const dateStr = estimatedDate.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-[var(--cream)] flex flex-col">
      {/* Header */}
      <div className="bg-[var(--ivory)] border-b border-[var(--gold)]/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex justify-center">
          <Link to="/" className="font-logo text-3xl leading-none">
            <Logo variant="dark" size="sm" />
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg text-center">
          {/* Success icon */}
          <div className="relative inline-flex mb-8">
            <div className="w-24 h-24 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full gold-gradient flex items-center justify-center">
              <span className="text-[var(--maroon-deep)] text-sm">✦</span>
            </div>
          </div>

          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Order Confirmed</p>
          <h1 className="font-display text-4xl lg:text-5xl text-[var(--maroon-deep)] mb-3">
            Thank You{user?.name ? `, ${user.name.split(" ")[0]}` : ""}!
          </h1>
          <p className="font-serif-elegant italic text-[var(--maroon)]/70 text-lg mb-8">
            Your order has been placed successfully.
          </p>

          {/* Order details card */}
          <div className="bg-[var(--ivory)] border border-[var(--gold)]/25 p-6 lg:p-8 text-left mb-8 shadow-[0_20px_60px_-40px_rgba(120,30,40,0.3)]">
            <div className="flex items-center justify-between pb-4 border-b border-[var(--gold)]/20 mb-4">
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[var(--maroon)]/60">Order ID</p>
                <p className="font-display text-xl text-[var(--maroon-deep)] mt-0.5">{orderId}</p>
              </div>
              <span className="px-3 py-1 bg-green-50 border border-green-200 text-green-700 text-[10px] tracking-[0.2em] uppercase rounded-full">
                Confirmed
              </span>
            </div>

            {/* Tracking steps */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-50 border-2 border-green-300 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--maroon-deep)]">Order Placed</p>
                  <p className="text-xs text-[var(--maroon)]/60">
                    {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--gold)]/10 border-2 border-[var(--gold)]/40 flex items-center justify-center flex-shrink-0">
                  <Package className="w-5 h-5 text-[var(--gold)]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--maroon-deep)]">Processing & Packing</p>
                  <p className="text-xs text-[var(--maroon)]/60">Within 24 hours</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--cream)] border-2 border-[var(--gold)]/20 flex items-center justify-center flex-shrink-0">
                  <Truck className="w-5 h-5 text-[var(--maroon)]/40" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--maroon-deep)]/70">Out for Delivery</p>
                  <p className="text-xs text-[var(--maroon)]/60">Estimated: {dateStr}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--cream)] border-2 border-[var(--gold)]/20 flex items-center justify-center flex-shrink-0">
                  <Home className="w-5 h-5 text-[var(--maroon)]/40" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--maroon-deep)]/70">Delivered</p>
                  <p className="text-xs text-[var(--maroon)]/60">3–5 business days</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--gold)]/20 text-sm text-[var(--maroon)]/70">
              <p>
                A confirmation email has been sent to{" "}
                <span className="text-[var(--maroon-deep)] font-medium">{user?.email ?? "your email"}</span>.
              </p>
            </div>
          </div>

          {/* Info pills */}
          <div className="grid grid-cols-3 gap-3 mb-8 text-center text-xs">
            <div className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-3">
              <p className="text-[var(--gold)] text-lg mb-1">🚚</p>
              <p className="text-[var(--maroon-deep)] font-medium">Free Shipping</p>
              <p className="text-[var(--maroon)]/60">Across India</p>
            </div>
            <div className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-3">
              <p className="text-[var(--gold)] text-lg mb-1">↩️</p>
              <p className="text-[var(--maroon-deep)] font-medium">Easy Returns</p>
              <p className="text-[var(--maroon)]/60">7-day policy</p>
            </div>
            <div className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-3">
              <p className="text-[var(--gold)] text-lg mb-1">📞</p>
              <p className="text-[var(--maroon-deep)] font-medium">Support</p>
              <p className="text-[var(--maroon)]/60">Mon–Sat 9–7</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="px-10 py-3 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all"
            >
              Continue Shopping
            </Link>
            <a
              href="#"
              className="px-10 py-3 border border-[var(--maroon)] text-[var(--maroon)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon)] hover:text-[var(--ivory)] transition-all"
            >
              Track Order
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
