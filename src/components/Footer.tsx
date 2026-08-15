import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";

type FooterLink = { label: string; to?: string; href?: string };

const cols: { title: string; links: FooterLink[] }[] = [
  {
    title: "Information",
    links: [
      { label: "About Us",                    href: "#" },
      { label: "Track Your Order",            href: "#" },
      { label: "Business Enquiry",             href: "#" },
      { label: "Terms of Service",             href: "#" },
      { label: "Privacy Policy",               href: "#" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "New Arrivals",  to: "/products" },
      { label: "Bridal Trousseau", to: "/products" },
      { label: "Kanjivaram Sarees", to: "/products" },
      { label: "Designer Kurtis", to: "/products" },
      { label: "Anarkali Sets", to: "/products" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "FAQs",                             href: "#" },
      { label: "Shipping & Delivery",              href: "#" },
      { label: "Returns & Exchanges",              href: "#" },
      { label: "Refund Policy",                    href: "#" },
      { label: "Secure Shopping",                  href: "#" },
    ],
  },
];

const socials = [
  { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: Facebook,  href: "https://facebook.com",  label: "Facebook" },
  { Icon: Youtube,   href: "https://youtube.com",   label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--maroon-deep)] text-[var(--ivory)]/80 border-t border-[var(--gold)]/20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-20 lg:pt-32 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 flex flex-col items-start pr-8">
            <Link to="/" className="mb-8 block bg-[var(--ivory)] p-3 rounded-md shadow-sm inline-block">
              <Logo variant="light" size="lg" />
            </Link>
            <p className="font-serif-elegant italic text-[var(--ivory)]/90 text-lg leading-relaxed mb-8">
              A Tamil Nadu luxury house weaving festive ethnic stories — handcrafted silks, embroidered anarkalis, and timeless kanjivarams since 2009.
            </p>
            <div className="flex items-center gap-5">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-[var(--ivory)]/60 hover:text-[var(--gold)] transition-colors hover:-translate-y-1 transform duration-300"
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Links Cols */}
          {cols.map((c) => (
            <div key={c.title} className="lg:col-span-2">
              <h4 className="font-display text-xl text-[var(--ivory)] mb-6">{c.title}</h4>
              <ul className="space-y-4">
                {c.links.map((l) =>
                  l.to ? (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm font-light tracking-wide hover:text-[var(--gold)] transition-colors relative group inline-block">
                        {l.label}
                        <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-[var(--gold)] transition-all duration-300 group-hover:w-full" />
                      </Link>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm font-light tracking-wide hover:text-[var(--gold)] transition-colors relative group inline-block">
                        {l.label}
                        <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-[var(--gold)] transition-all duration-300 group-hover:w-full" />
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}



        </div>

        <div className="pt-8 border-t border-[var(--ivory)]/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs tracking-wider font-light opacity-70 uppercase">
            © 2026 Maybell India. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[var(--ivory)]/40 text-xs tracking-widest font-medium uppercase">
            <span className="hover:text-[var(--gold)] transition-colors cursor-pointer">Visa</span>
            <span className="hover:text-[var(--gold)] transition-colors cursor-pointer">Mastercard</span>
            <span className="hover:text-[var(--gold)] transition-colors cursor-pointer">RuPay</span>
            <span className="hover:text-[var(--gold)] transition-colors cursor-pointer">UPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
