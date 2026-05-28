import { createFileRoute, Link } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { CategoryIcons } from "@/components/CategoryIcons";
import { Hero } from "@/components/Hero";
import { FestiveCollections } from "@/components/FestiveCollections";
import { RangoliDivider } from "@/components/RangoliDivider";
import { ShopByCategory } from "@/components/ShopByCategory";
import { EditorialCollage } from "@/components/EditorialCollage";
import { ProductGrid } from "@/components/ProductGrid";
import { Testimonials } from "@/components/Testimonials";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Newsletter } from "@/components/Newsletter";
import { InstagramGallery } from "@/components/InstagramGallery";
import { StoreLocations } from "@/components/StoreLocations";
import { Footer } from "@/components/Footer";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maybell · Premium Indian Ethnic Wear · Tamil Nadu Boutique" },
      { name: "description", content: "Maybell — luxury Indian ethnic fashion from Tamil Nadu. Shop kanjivaram silk sarees, bridal lehengas, anarkalis, kurta sets and festive wear. Free shipping across India." },
      { property: "og:title", content: "Maybell · Premium Indian Ethnic Wear" },
      { property: "og:description", content: "Luxury wedding, festive and daily ethnic wear from Tamil Nadu's premier boutique." },
    ],
  }),
  component: Index,
});

function Index() {
  const { cartCount } = useCart();
  return (
    <main className="min-h-screen bg-[var(--ivory)] text-[var(--maroon-deep)]">
      <AnnouncementBar />
      <Navbar />
      <CategoryIcons />
      <Hero />
      <FestiveCollections />
      <RangoliDivider />
      <ShopByCategory />
      <EditorialCollage />
      <ProductGrid />
      <Testimonials />
      <WhyChooseUs />
      <Newsletter />
      <InstagramGallery />
      <StoreLocations />
      <Footer />

      {/* Mobile sticky cart */}
      <Link to="/cart" aria-label="Cart" className="lg:hidden fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full bg-[var(--maroon)] text-[var(--ivory)] grid place-items-center shadow-2xl hover:bg-[var(--maroon-deep)]">
        <ShoppingBag className="w-5 h-5" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[var(--gold)] text-[var(--maroon-deep)] text-[10px] rounded-full w-5 h-5 grid place-items-center font-semibold">
            {cartCount > 9 ? "9+" : cartCount}
          </span>
        )}
      </Link>
    </main>
  );
}
