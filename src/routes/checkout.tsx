import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [{ title: "Checkout · Maybell" }],
  }),
  component: CheckoutPage,
});

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Puducherry",
];

function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [loading, setLoading] = useState(false);
  const [orderSummaryOpen, setOrderSummaryOpen] = useState(false);

  // Address form
  const [form, setForm] = useState({
    firstName: user?.name?.split(" ")[0] ?? "",
    lastName: user?.name?.split(" ").slice(1).join(" ") ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    address: "",
    city: "",
    state: "Tamil Nadu",
    pincode: "",
  });

  // Payment
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const shipping = cartTotal > 0 && cartTotal < 999 ? 99 : 0;
  const grandTotal = cartTotal + shipping;

  function handleAddressSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    setLoading(false);
    navigate({ to: "/order-success" });
  }

  function updateForm(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--cream)] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-display text-2xl text-[var(--maroon-deep)] mb-4">Your cart is empty</h2>
          <Link to="/" className="inline-block px-8 py-3 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all">
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      {/* Header */}
      <div className="bg-[var(--ivory)] border-b border-[var(--gold)]/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <Link
            to={step === 1 ? "/cart" : "/checkout"}
            onClick={() => step === 2 && setStep(1)}
            className="flex items-center gap-2 text-[var(--maroon)]/70 hover:text-[var(--maroon)] text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 1 ? "Back to Cart" : "Back to Address"}
          </Link>
          <Link to="/" className="font-logo text-3xl leading-none">
            <span className="text-gold-gradient">May</span><span className="text-[var(--maroon)]">bell</span>
          </Link>
          <div className="text-xs text-[var(--maroon)]/50 tracking-wider">
            Secure Checkout 🔒
          </div>
        </div>
      </div>

      {/* Progress steps */}
      <div className="bg-[var(--ivory)] border-b border-[var(--gold)]/15">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase">
          <span className={`flex items-center gap-2 ${step >= 1 ? "text-[var(--maroon)]" : "text-[var(--maroon)]/40"}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 1 ? "bg-[var(--maroon)] text-[var(--ivory)]" : "border border-[var(--maroon)]/30 text-[var(--maroon)]/40"}`}>1</span>
            Address
          </span>
          <span className="flex-1 h-px bg-[var(--gold)]/30 max-w-16" />
          <span className={`flex items-center gap-2 ${step >= 2 ? "text-[var(--maroon)]" : "text-[var(--maroon)]/40"}`}>
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= 2 ? "bg-[var(--maroon)] text-[var(--ivory)]" : "border border-[var(--maroon)]/30 text-[var(--maroon)]/40"}`}>2</span>
            Payment
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main form */}
          <div className="lg:col-span-2">
            {step === 1 ? (
              <form onSubmit={handleAddressSubmit} className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-6 lg:p-8">
                <h2 className="font-display text-2xl text-[var(--maroon-deep)] mb-6">Delivery Address</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">First Name *</label>
                    <input required value={form.firstName} onChange={(e) => updateForm("firstName", e.target.value)}
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30"
                      placeholder="First name" />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">Last Name *</label>
                    <input required value={form.lastName} onChange={(e) => updateForm("lastName", e.target.value)}
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30"
                      placeholder="Last name" />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">Email *</label>
                    <input required type="email" value={form.email} onChange={(e) => updateForm("email", e.target.value)}
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30"
                      placeholder="you@example.com" />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">Phone *</label>
                    <input required type="tel" value={form.phone} onChange={(e) => updateForm("phone", e.target.value)}
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30"
                      placeholder="+91 98765 43210" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">Address *</label>
                    <input required value={form.address} onChange={(e) => updateForm("address", e.target.value)}
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30"
                      placeholder="House no., Street, Area" />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">City *</label>
                    <input required value={form.city} onChange={(e) => updateForm("city", e.target.value)}
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30"
                      placeholder="City" />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">Pincode *</label>
                    <input required value={form.pincode} onChange={(e) => updateForm("pincode", e.target.value)}
                      pattern="[0-9]{6}"
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30"
                      placeholder="6-digit pincode" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] tracking-[0.25em] uppercase text-[var(--maroon-deep)]/70 mb-2">State *</label>
                    <select required value={form.state} onChange={(e) => updateForm("state", e.target.value)}
                      className="w-full border-b border-[var(--gold)]/40 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)]">
                      {indianStates.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
                <button type="submit" className="mt-8 w-full py-4 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all">
                  Continue to Payment
                </button>
              </form>
            ) : (
              <form onSubmit={handlePlaceOrder} className="bg-[var(--ivory)] border border-[var(--gold)]/20 p-6 lg:p-8">
                <h2 className="font-display text-2xl text-[var(--maroon-deep)] mb-2">Payment</h2>
                <p className="text-sm text-[var(--maroon)]/60 mb-6 font-serif-elegant italic">
                  All transactions are secure and encrypted.
                </p>

                {/* Delivery address summary */}
                <div className="mb-6 p-4 bg-[var(--cream)] border border-[var(--gold)]/20 text-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-[var(--maroon-deep)]">{form.firstName} {form.lastName}</p>
                      <p className="text-[var(--maroon)]/70 mt-1">{form.address}, {form.city}, {form.state} – {form.pincode}</p>
                      <p className="text-[var(--maroon)]/70">{form.phone}</p>
                    </div>
                    <button type="button" onClick={() => setStep(1)} className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)] border-b border-[var(--gold)] hover:text-[var(--gold)] transition-colors">
                      Edit
                    </button>
                  </div>
                </div>

                {/* Payment methods */}
                <div className="space-y-3">
                  {/* UPI */}
                  <label className={`flex items-start gap-4 p-4 border cursor-pointer transition-all ${paymentMethod === "upi" ? "border-[var(--maroon)] bg-[var(--maroon)]/5" : "border-[var(--gold)]/25 hover:border-[var(--gold)]"}`}>
                    <input type="radio" name="payment" value="upi" checked={paymentMethod === "upi"} onChange={() => setPaymentMethod("upi")} className="mt-1 accent-[var(--maroon)]" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[var(--maroon-deep)]">UPI / Net Banking</p>
                      <p className="text-xs text-[var(--maroon)]/60 mt-0.5">Pay via GPay, PhonePe, Paytm or any UPI app</p>
                      {paymentMethod === "upi" && (
                        <input
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="yourname@upi"
                          className="mt-3 w-full border-b border-[var(--gold)]/40 bg-transparent py-2 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 text-sm"
                        />
                      )}
                    </div>
                  </label>

                  {/* Card */}
                  <label className={`flex items-start gap-4 p-4 border cursor-pointer transition-all ${paymentMethod === "card" ? "border-[var(--maroon)] bg-[var(--maroon)]/5" : "border-[var(--gold)]/25 hover:border-[var(--gold)]"}`}>
                    <input type="radio" name="payment" value="card" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} className="mt-1 accent-[var(--maroon)]" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[var(--maroon-deep)]">Credit / Debit Card</p>
                      <p className="text-xs text-[var(--maroon)]/60 mt-0.5">Visa, MasterCard, RuPay</p>
                      {paymentMethod === "card" && (
                        <div className="mt-3 space-y-3">
                          <input value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Name on card"
                            className="w-full border-b border-[var(--gold)]/40 bg-transparent py-2 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 text-sm" />
                          <input value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="Card number"
                            maxLength={19}
                            className="w-full border-b border-[var(--gold)]/40 bg-transparent py-2 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 text-sm" />
                          <div className="grid grid-cols-2 gap-3">
                            <input value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} placeholder="MM / YY"
                              maxLength={7}
                              className="w-full border-b border-[var(--gold)]/40 bg-transparent py-2 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 text-sm" />
                            <input value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} placeholder="CVV"
                              maxLength={4} type="password"
                              className="w-full border-b border-[var(--gold)]/40 bg-transparent py-2 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/30 text-sm" />
                          </div>
                        </div>
                      )}
                    </div>
                  </label>

                  {/* COD */}
                  <label className={`flex items-start gap-4 p-4 border cursor-pointer transition-all ${paymentMethod === "cod" ? "border-[var(--maroon)] bg-[var(--maroon)]/5" : "border-[var(--gold)]/25 hover:border-[var(--gold)]"}`}>
                    <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} className="mt-1 accent-[var(--maroon)]" />
                    <div>
                      <p className="text-sm font-medium text-[var(--maroon-deep)]">Cash on Delivery</p>
                      <p className="text-xs text-[var(--maroon)]/60 mt-0.5">Pay when your order arrives. COD charges may apply.</p>
                    </div>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-8 w-full py-4 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[var(--ivory)]/40 border-t-[var(--ivory)] rounded-full animate-spin" />
                      Processing…
                    </>
                  ) : (
                    `Place Order · ₹${grandTotal.toLocaleString("en-IN")}`
                  )}
                </button>
                <p className="text-center text-xs text-[var(--maroon)]/50 mt-3">
                  🔒 Your payment information is secure and encrypted
                </p>
              </form>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--ivory)] border border-[var(--gold)]/20 sticky top-24">
              <button
                onClick={() => setOrderSummaryOpen(!orderSummaryOpen)}
                className="w-full flex items-center justify-between p-5 lg:cursor-default"
              >
                <h2 className="font-display text-lg text-[var(--maroon-deep)]">
                  Order Summary ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </h2>
                <span className="lg:hidden text-[var(--maroon)]">
                  {orderSummaryOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </span>
              </button>

              <div className={`${orderSummaryOpen ? "block" : "hidden"} lg:block px-5 pb-5`}>
                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-3">
                      <div className="relative flex-shrink-0">
                        <img src={item.product.img} alt={item.product.name} className="w-14 h-18 object-cover" style={{ height: "4.5rem" }} />
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[var(--maroon)] text-[var(--ivory)] text-[10px] rounded-full flex items-center justify-center font-bold">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[var(--maroon-deep)] font-medium leading-tight truncate">{item.product.name}</p>
                        <p className="text-xs text-[var(--maroon)]/60 mt-0.5">Size: {item.size}</p>
                        <p className="text-sm text-[var(--maroon)] font-display mt-1">
                          ₹{(parseInt(item.product.price.replace(/[₹,]/g, ""), 10) * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[var(--gold)]/20 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-[var(--maroon-deep)]/80">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-[var(--maroon-deep)]/80">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                      {shipping === 0 ? "FREE" : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="border-t border-[var(--gold)]/20 pt-2 flex justify-between font-display text-xl text-[var(--maroon-deep)]">
                    <span>Total</span>
                    <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
