import { Instagram, Facebook, Youtube, Mail, Phone } from "lucide-react";

const cols = [
  { title: "Info", links: ["About Us", "Track Order", "Store Locator", "Business Enquiry", "Contact Us", "MaybellExchange", "Terms of Service", "Refund Policy", "Return & Exchange Policy"] },
  { title: "Shop", links: ["Ethnic Wear", "Nightwear", "Kids", "Eastern Wear", "Maternity Wear", "Plus Size", "New Arrivals", "Bridal Edit"] },
  { title: "Policies", links: ["FAQ", "Privacy Policy", "Secure Shopping", "Terms & Conditions", "Shipping Policy", "Return & Exchange Policy", "Refund & Cancellation Policy"] },
];

export function Footer() {
  return (
    <footer className="bg-[var(--maroon-deep)] text-[var(--ivory)]/85 border-t-4 border-[var(--gold)]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <div className="font-logo text-5xl leading-none">
            <span className="text-gold-gradient">May</span><span className="text-[var(--ivory)]">bell</span>
          </div>
          <p className="text-[10px] tracking-[0.4em] text-[var(--gold-soft)] mt-1">CHENNAI · ESTD 2009</p>
          <p className="font-body-elegant italic text-[var(--ivory)]/70 mt-5 max-w-sm leading-relaxed">
            A Tamil Nadu luxury house weaving festive ethnic stories — handcrafted silks, embroidered anarkalis and timeless kanjivarams since 2009.
          </p>

          <div className="mt-6 space-y-2 text-sm">
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[var(--gold)]" /> support@maybellindia.com</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[var(--gold)]" /> +91 89523 19191 (Mon–Sat 9:00 AM – 7:00 PM IST)</p>
          </div>

          <div className="flex items-center gap-3 mt-6">
            {[Instagram, Facebook, Youtube].map((I, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-[var(--gold)]/40 grid place-items-center hover:bg-[var(--gold)] hover:text-[var(--maroon-deep)] transition-all">
                <I className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-[11px] tracking-[0.3em] uppercase text-[var(--gold)] mb-5">{c.title}</h4>
            <ul className="space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="hover:text-[var(--gold-soft)] transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--gold)]/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--ivory)]/60">
          <p>© 2026 Maybell India. All rights reserved. Handcrafted with love in Tamil Nadu.</p>
          <div className="flex items-center gap-3 text-[var(--gold-soft)]">
            <span>VISA</span>
            <span>•</span>
            <span>MasterCard</span>
            <span>•</span>
            <span>RuPay</span>
            <span>•</span>
            <span>UPI</span>
            <span>•</span>
            <span>COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}