import { Award, Ruler, ShieldCheck, Truck, RotateCcw, Banknote } from "lucide-react";

const features = [
  { icon: Award, title: "Assured Quality", sub: "Hand-finished by Indian artisans" },
  { icon: Ruler, title: "Perfect Fit", sub: "Tailored size guide for every body" },
  { icon: ShieldCheck, title: "Secure Payments", sub: "100% safe checkout" },
  { icon: Truck, title: "Fast Delivery", sub: "Across India in 3–5 days" },
  { icon: RotateCcw, title: "Easy Returns", sub: "7-day no-question returns" },
  { icon: Banknote, title: "COD Available", sub: "Pay when it reaches you" },
];

export function WhyChooseUs() {
  return (
    <section className="bg-[var(--ivory)] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">The Maybell Promise</p>
          <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)]">Why Maybell?</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
          {features.map((f) => (
            <div key={f.title} className="text-center p-6 border border-[var(--gold)]/20 hover:border-[var(--gold)] hover:shadow-[0_20px_50px_-30px_rgba(120,30,40,0.4)] hover:-translate-y-1 transition-all bg-[var(--ivory)]">
              <div className="w-14 h-14 mx-auto rounded-full grid place-items-center bg-[var(--maroon)]/5 border border-[var(--gold)]/30">
                <f.icon className="w-6 h-6 text-[var(--maroon)]" />
              </div>
              <h3 className="font-display text-base text-[var(--maroon-deep)] mt-4">{f.title}</h3>
              <p className="text-xs text-[var(--maroon)]/60 mt-1.5 leading-relaxed">{f.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}