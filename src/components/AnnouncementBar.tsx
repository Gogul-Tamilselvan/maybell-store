const messages = [
  "USE CODE • MAY30 • Shop above ₹2499 & Get Flat ₹300 Off",
  "✦ Free Shipping Across India ✦ COD Available",
  "Wedding Edit Live — Bridal Lehengas from ₹4,999",
  "USE CODE • SAREE10 • Extra 10% Off Silk Sarees",
];

export function AnnouncementBar() {
  const loop = [...messages, ...messages];
  return (
    <div className="bg-[var(--maroon-deep)] text-[var(--gold-soft)] text-[11px] tracking-[0.18em] uppercase overflow-hidden border-b border-[var(--gold)]/30">
      <div className="flex animate-marquee whitespace-nowrap py-2">
        {loop.map((m, i) => (
          <span key={i} className="px-10 flex items-center gap-3">
            <span className="text-[var(--gold)]">◆</span>
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}