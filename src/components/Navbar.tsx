import { Search, Heart, User, ShoppingBag, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const links: { label: string; href: string }[] = [
  { label: "New Arrivals", href: "/#products" },
  { label: "Kurtis",       href: "/#products" },
  { label: "Sarees",       href: "/#products" },
  { label: "Kurta Sets",   href: "/#products" },
  { label: "Anarkalis",    href: "/#products" },
  { label: "Nightwear",    href: "/#products" },
  { label: "Bridal",       href: "/#collections" },
  { label: "Plus Size",    href: "/#products" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount } = useCart();
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-[var(--ivory)]/95 backdrop-blur-md border-b border-[var(--gold)]/20 shadow-[0_4px_30px_-20px_rgba(120,30,40,0.3)]">
      {/* Search overlay */}
      {searchOpen && (
        <div className="absolute inset-0 bg-[var(--ivory)] z-50 flex items-center px-4 lg:px-8 gap-4">
          <Search className="w-5 h-5 text-[var(--maroon)]/50 flex-shrink-0" />
          <input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for sarees, kurtis, anarkalis…"
            className="flex-1 bg-transparent focus:outline-none text-[var(--maroon-deep)] text-base placeholder:text-[var(--maroon)]/30"
          />
          <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="text-[var(--maroon)] hover:text-[var(--maroon-deep)]">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => setOpen(!open)} className="lg:hidden text-[var(--maroon)]">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-[12px] uppercase tracking-[0.14em] text-[var(--maroon-deep)]/80 flex-1">
            {links.slice(0, 4).map((l) => (
              <a key={l.label} href={l.href} className="hover:text-[var(--maroon)] transition-colors relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[1px] bg-[var(--gold)] transition-all" />
              </a>
            ))}
          </nav>

          <Link to="/" className="flex-shrink-0 text-center">
            <div className="font-logo text-4xl lg:text-5xl leading-none tracking-wide">
              <span className="text-gold-gradient">May</span><span className="text-[var(--maroon)]">bell</span>
            </div>
            <div className="text-[9px] tracking-[0.4em] text-center text-[var(--maroon)]/60 mt-0.5">CHENNAI · ESTD 2009</div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-[12px] uppercase tracking-[0.14em] text-[var(--maroon-deep)]/80 flex-1 justify-end">
            {links.slice(4).map((l) => (
              <a key={l.label} href={l.href} className="hover:text-[var(--maroon)] transition-colors relative group">
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[1px] bg-[var(--gold)] transition-all" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-[var(--maroon)] ml-4">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="hover:text-[var(--gold)] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <button aria-label="Wishlist" className="hover:text-[var(--gold)] transition-colors hidden sm:block">
              <Heart className="w-5 h-5" />
            </button>

            {isAuthenticated ? (
              <div className="relative group hidden sm:block">
                <button aria-label="Account" className="hover:text-[var(--gold)] transition-colors flex items-center gap-1">
                  <User className="w-5 h-5" />
                </button>
                {/* Dropdown */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-[var(--ivory)] border border-[var(--gold)]/25 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  <div className="px-4 py-3 border-b border-[var(--gold)]/20">
                    <p className="text-xs font-medium text-[var(--maroon-deep)] truncate">{user?.name}</p>
                    <p className="text-[10px] text-[var(--maroon)]/60 truncate">{user?.email}</p>
                  </div>
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-2 px-4 py-3 text-xs text-[var(--maroon-deep)] hover:bg-[var(--cream)] transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" aria-label="Account" className="hover:text-[var(--gold)] transition-colors hidden sm:block">
                <User className="w-5 h-5" />
              </Link>
            )}

            <Link to="/cart" aria-label="Cart" className="relative hover:text-[var(--gold)] transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--maroon)] text-[var(--ivory)] text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden mt-4 grid grid-cols-2 gap-3 text-[12px] uppercase tracking-wider text-[var(--maroon-deep)] pt-3 border-t border-[var(--gold)]/20">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="py-1 hover:text-[var(--maroon)] transition-colors" onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <div className="col-span-2 pt-2 border-t border-[var(--gold)]/20 flex gap-4">
              {isAuthenticated ? (
                <button onClick={() => { logout(); setOpen(false); }} className="flex items-center gap-1.5 text-[var(--maroon)] text-xs">
                  <LogOut className="w-3.5 h-3.5" /> Sign Out ({user?.name?.split(" ")[0]})
                </button>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="flex items-center gap-1.5 text-[var(--maroon)] text-xs">
                  <User className="w-3.5 h-3.5" /> Sign In / Register
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
