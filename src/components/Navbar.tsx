import { Search, Heart, User, ShoppingBag, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/Logo";

const links: { label: string; to: string }[] = [
  { label: "New Arrivals", to: "/products" },
  { label: "Kurtis",       to: "/products" },
  { label: "Sarees",       to: "/products" },
  { label: "Kurta Sets",   to: "/products" },
  { label: "Anarkalis",    to: "/products" },
  { label: "Nightwear",    to: "/products" },
  { label: "Bridal",       to: "/products" },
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
          <Search className="w-5 h-5 text-[var(--c-nav)]/50 flex-shrink-0" />
          <input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for sarees, kurtis, anarkalis…"
            className="flex-1 bg-transparent focus:outline-none text-[var(--c-nav)] text-base placeholder:text-[var(--c-nav)]/30"
          />
          <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="text-[var(--c-nav)] hover:text-[var(--c-nav)]">
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="flex-1 flex items-center justify-start">
            <button onClick={() => setOpen(!open)} className="lg:hidden text-[var(--c-nav)]">
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <nav className="hidden lg:flex items-center gap-7 text-[12px] uppercase tracking-[0.14em] text-[var(--c-nav)]">
              {links.slice(0, 4).map((l) => (
                <Link key={l.label} to={l.to} className="hover:text-[var(--c-nav)] transition-colors relative group">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[1px] bg-[var(--gold)] transition-all" />
                </Link>
              ))}
            </nav>
          </div>

          {/* Center Logo */}
          <Link to="/" className="flex-shrink-0 text-center px-4">
            <Logo variant="dark" size="lg" />
          </Link>

          {/* Right Side */}
          <div className="flex-1 flex items-center justify-end">
            <nav className="hidden lg:flex items-center gap-7 text-[12px] uppercase tracking-[0.14em] text-[var(--c-nav)]">
              {links.slice(4).map((l) => (
                <Link key={l.label} to={l.to} className="hover:text-[var(--c-nav)] transition-colors relative group">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[1px] bg-[var(--gold)] transition-all" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4 text-[var(--c-nav)] ml-7">
              <button
                aria-label="Search"
                onClick={() => setSearchOpen(true)}
                className="hover:text-[var(--gold)] transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link to="/products" aria-label="Wishlist" className="hover:text-[var(--gold)] transition-colors hidden sm:block">
                <Heart className="w-5 h-5" />
              </Link>

              {isAuthenticated ? (
                <div className="relative group hidden sm:block">
                  <button aria-label="Account" className="hover:text-[var(--gold)] transition-colors flex items-center gap-1">
                    <User className="w-5 h-5" />
                  </button>
                  {/* Dropdown */}
                  <div className="absolute right-0 top-full mt-2 w-48 bg-[var(--ivory)] border border-[var(--gold)]/25 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <div className="px-4 py-3 border-b border-[var(--gold)]/20">
                      <p className="text-xs font-medium text-[var(--c-nav)] truncate">{user?.name}</p>
                      <p className="text-[10px] text-[var(--c-nav)]/60 truncate">{user?.email}</p>
                    </div>
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-4 py-3 text-xs text-[var(--c-nav)] hover:bg-[var(--cream)] transition-colors"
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
        </div>

        {open && (
          <nav className="lg:hidden mt-4 grid grid-cols-2 gap-3 text-[12px] uppercase tracking-wider text-[var(--c-nav)] pt-3 border-t border-[var(--gold)]/20">
            {links.map((l) => (
              <Link key={l.label} to={l.to} className="py-1 hover:text-[var(--c-nav)] transition-colors" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
            <div className="col-span-2 pt-2 border-t border-[var(--gold)]/20 flex gap-4">
              {isAuthenticated ? (
                <button onClick={() => { logout(); setOpen(false); }} className="flex items-center gap-1.5 text-[var(--c-nav)] text-xs">
                  <LogOut className="w-3.5 h-3.5" /> Sign Out ({user?.name?.split(" ")[0]})
                </button>
              ) : (
                <Link to="/login" onClick={() => setOpen(false)} className="flex items-center gap-1.5 text-[var(--c-nav)] text-xs">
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
