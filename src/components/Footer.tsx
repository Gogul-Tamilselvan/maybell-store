import { Instagram, Facebook, Youtube, Mail, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";

type FooterLink = { label: string; to?: string; href?: string };

const cols: { title: string; links: FooterLink[] }[] = [
  {
    title: "Info",
    links: [
      { label: "About Us",                    href: "#" },
      { label: "Track Order",                  href: "#" },
      { label: "Business Enquiry",             href: "#" },
      { label: "Contact Us",                   href: "mailto:support@maybellindia.com" },
      { label: "Terms of Service",             href: "#" },
      { label: "Refund Policy",                href: "#" },
      { label: "Return & Exchange Policy",     href: "#" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "New Arrivals",  to: "/products" },
      { label: "Sarees",        to: "/products" },
      { label: "Kurtis",        to: "/products" },
      { label: "Anarkalis",     to: "/products" },
      { label: "Kurta Sets",    to: "/products" },
      { label: "Bridal Edit",   to: "/products" },
      { label: "Plus Size",     to: "/products" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "FAQ",                              href: "#" },
      { label: "Privacy Policy",                   href: "#" },
      { label: "Secure Shopping",                  href: "#" },
      { label: "Shipping Policy",                  href: "#" },
      { label: "Return & Exchange Policy",         href: "#" },
      { label: "Refund & Cancellation Policy",     href: "#" },
    ],
  },
];

const socials = [
  { Icon: Instagram, href: "https://instagram.com/maybell_india", label: "Instagram" },
  { Icon: Facebook,  href: "https://facebook.com",                label: "Facebook" },
  { Icon: Youtube,   href: "https://youtube.com",                 label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--maroon-deep)] text-[var(--ivory)]/85 border-t-4 border-[var(--gold)]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <Link to="/" className="inline-block">
            <Logo variant="light" size="lg" />
          </Link>
          <p className="font-body-elegant italic text-[var(--ivory)]/70 mt-5 max-w-sm leading-relaxed">
            A Tamil Nadu luxury house weaving festive ethnic stories — handcrafted silks, embroidered anarkalis and timeless kanjivarams since 2009.
          </p>

          <div className="mt-6 space-y-2 text-sm">
            <a href="mailto:support@maybellindia.com" className="flex items-center gap-2 hover:text-[var(--gold-soft)] transition-colors">
              <Mail className="w-4 h-4 text-[var(--gold)]" /> support@maybellindia.com
            </a>
            <a href="tel:+918952319191" className="flex items-center gap-2 hover:text-[var(--gold-soft)] transition-colors">
              <Phone className="w-4 h-4 text-[var(--gold)]" /> +91 89523 19191 (Mon–Sat 9 AM – 7 PM IST)
            </a>
          </div>

          <div className="flex items-center gap-3 mt-6">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-[var(--gold)]/40 grid place-items-center hover:bg-[var(--gold)] hover:text-[var(--maroon-deep)] transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="text-[11px] tracking-[0.3em] uppercase text-[var(--gold)] mb-5">{c.title}</h4>
            <ul className="space-y-2.5 text-sm">
              {c.links.map((l) =>
                l.to ? (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-[var(--gold-soft)] transition-colors">{l.label}</Link>
                  </li>
                ) : (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-[var(--gold-soft)] transition-colors">{l.label}</a>
                  </li>
                )
              )}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-[var(--gold)]/20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[var(--ivory)]/60">
          <p>© 2026 Maybell India. All rights reserved. Handcrafted with love in Tamil Nadu.</p>
          <div className="flex items-center gap-3 text-[var(--gold-soft)]">
            <span>VISA</span><span>•</span>
            <span>MasterCard</span><span>•</span>
            <span>RuPay</span><span>•</span>
            <span>UPI</span><span>•</span>
            <span>COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
