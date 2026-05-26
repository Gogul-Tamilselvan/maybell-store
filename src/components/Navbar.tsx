import { Search, Heart, User, ShoppingBag, Menu } from "lucide-react";
import { useState } from "react";

const links = [
  "New Arrivals",
  "Kurtis",
  "Sarees",
  "Kurta Sets",
  "Anarkalis",
  "Nightwear",
  "Bridal",
  "Plus Size",
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-[var(--ivory)]/95 backdrop-blur-md border-b border-[var(--gold)]/20 shadow-[0_4px_30px_-20px_rgba(120,30,40,0.3)]">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => setOpen(!open)} className="lg:hidden text-[var(--maroon)]">
            <Menu className="w-6 h-6" />
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-[12px] uppercase tracking-[0.14em] text-[var(--maroon-deep)]/80 flex-1">
            {links.slice(0, 4).map((l) => (
              <a key={l} href="#" className="hover:text-[var(--maroon)] transition-colors relative group">
                {l}
                <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[1px] bg-[var(--gold)] transition-all" />
              </a>
            ))}
          </nav>

          <a href="#" className="flex-shrink-0">
            <div className="font-display italic text-3xl lg:text-4xl text-[var(--maroon)] tracking-wide">
              <span className="text-gold-gradient">May</span>bell
            </div>
            <div className="text-[9px] tracking-[0.4em] text-center text-[var(--maroon)]/60 -mt-1">CHENNAI · ESTD 2009</div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-[12px] uppercase tracking-[0.14em] text-[var(--maroon-deep)]/80 flex-1 justify-end">
            {links.slice(4).map((l) => (
              <a key={l} href="#" className="hover:text-[var(--maroon)] transition-colors">
                {l}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-[var(--maroon)] ml-4">
            <button aria-label="Search" className="hover:text-[var(--gold)] transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button aria-label="Wishlist" className="hover:text-[var(--gold)] transition-colors hidden sm:block">
              <Heart className="w-5 h-5" />
            </button>
            <button aria-label="Account" className="hover:text-[var(--gold)] transition-colors hidden sm:block">
              <User className="w-5 h-5" />
            </button>
            <button aria-label="Cart" className="relative hover:text-[var(--gold)] transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 bg-[var(--maroon)] text-[var(--ivory)] text-[10px] rounded-full w-4 h-4 flex items-center justify-center">3</span>
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden mt-4 grid grid-cols-2 gap-3 text-[12px] uppercase tracking-wider text-[var(--maroon-deep)] pt-3 border-t border-[var(--gold)]/20">
            {links.map((l) => (
              <a key={l} href="#" className="py-1">{l}</a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}