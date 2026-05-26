
# Maybell-Inspired Indian Ethnic Fashion Store

A single-page premium boutique homepage (frontend only, no backend) with cinematic festive Indian aesthetic, mirroring the reference composition while elevating it with editorial polish.

## Design System

**Palette (CSS tokens in `index.css` + `tailwind.config.ts`)**
- Primary maroon `#7B1E2B`, deep maroon `#5A0F1F`
- Temple gold `#C9A24C`, soft gold `#E6C77A`
- Cream ivory `#FBF6EC`, warm cream `#F4E9D3`
- Royal mustard `#D4982B`, festive orange `#E27C3E`
- Peacock blue `#1F5F6B`, rich purple `#4A1E4F`, dark magenta `#7A1E55`
- Background: soft ivory with subtle paisley/rangoli SVG texture

**Typography**
- Headings: Playfair Display + Cormorant Garamond (italic accents)
- Body: Poppins / Lora
- Buttons: rounded-full, gold border, maroon fill, smooth hover lift

**Motion**: soft fade-up on scroll, gentle image zoom on hover, sticky nav shadow on scroll.

## Page Structure (one route `/`)

1. **Top announcement bar** — rotating festive offers (free shipping India, COD, wedding promo) on maroon strip with gold text
2. **Navbar** — centered script logo "Maybell"; left links (New, Kurtis, Sarees, Kurta Sets, Anarkalis, Nightwear, Bridal, Plus Size); right icons (search, wishlist, account, cart with badge); sticky white with soft shadow
3. **Circular category icons row** — 8 circles with gold rings (Festive, Kurta Sets, Kurtis, Sarees, Nightwear, Bridal, Embroidery, Indo-Western)
4. **Hero** — cinematic banner with temple-arch frame, headline "Celebrate Weddings in Style", sub "From serene vows to sparkling nights", Shop Now + Explore Collection CTAs, generated boutique imagery
5. **Festive Collections** — 4 arched cards (Mehendi, Sangeet, Wedding, Reception) with editorial photography
6. **Decorative rangoli strip** — handcrafted SVG/illustrated motif band
7. **Shop by Categories** — large oval cards in horizontal scroll (Kurtis, Skirt Sets, Kurta Sets, Anarkalis, Nightwear, Sarees) with item counts
8. **Editorial collage** — Pinterest-style grid (Nightwear, Embroidery, Pastels, Indie Prints, Timeless Neutrals)
9. **Product showcase grid** — 8 product cards with image, title, ₹ pricing, ratings, wishlist heart, quick-view on hover, add-to-cart, color swatches, size pills, "NEW"/"SALE" badges
10. **Filter/sort bar** above products — category chips, size, color, price (visual only)
11. **Testimonials** — soft cards with customer photos, 5-star ratings, bridal stories
12. **Why Maybell** — 6 icon features (Quality, Perfect Fit, Secure Payments, Fast Delivery, Easy Returns, COD)
13. **Newsletter** — ivory section, name/email/message + Subscribe
14. **@maybell_india gallery** — horizontal Instagram-style strip
15. **Store locations** — 3 Chennai/Tamil Nadu boutique cards with image, address, phone, "Find the Store"
16. **Footer** — maroon, logo, Shop/Info/Policies columns, socials, payment icons

## Components (in `src/components/`)
- `AnnouncementBar.tsx`
- `Navbar.tsx`
- `CategoryIcons.tsx`
- `Hero.tsx`
- `FestiveCollections.tsx`
- `RangoliDivider.tsx`
- `ShopByCategory.tsx`
- `EditorialCollage.tsx`
- `ProductGrid.tsx` + `ProductCard.tsx` + `QuickViewModal.tsx`
- `Testimonials.tsx`
- `WhyChooseUs.tsx`
- `Newsletter.tsx`
- `InstagramGallery.tsx`
- `StoreLocations.tsx`
- `Footer.tsx`

## Imagery
Generate ~12–15 premium images via the image generator with prompts emphasizing: realistic South Indian / Tamil Nadu women, authentic silk sarees, lehengas, kurta sets, temple jewelry, warm cinematic festive lighting, boutique editorial photography. Saved to `src/assets/` and imported as ES6 modules. Rangoli/paisley motifs as inline SVG.

## Technical Notes
- Update `index.css` with HSL token variables + Google Fonts import (Playfair Display, Cormorant Garamond, Poppins, Lora)
- Extend `tailwind.config.ts` font families and color tokens
- Update `index.html` title/meta + JSON-LD for `Store` schema
- Build as static homepage; all interactive UI (cart, wishlist, quick view, filters) is visual/local state only — no backend
- Responsive: mobile sticky cart button, swipeable category rows, hamburger nav
