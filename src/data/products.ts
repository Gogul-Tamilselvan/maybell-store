import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";
import p5 from "@/assets/product-5.jpg";
import p6 from "@/assets/product-6.jpg";
import p7 from "@/assets/product-7.jpg";
import p8 from "@/assets/product-8.jpg";

export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  mrp: string;
  rating: number;
  reviews: number;
  badge?: "NEW" | "SALE" | "BRIDAL";
  img: string;
  colors: string[];
  description: string;
  fabric: string;
  occasion: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Marigold Cotton Kurti",
    category: "Kurtis",
    price: "₹1,299",
    mrp: "₹2,499",
    rating: 4.8,
    reviews: 142,
    badge: "NEW",
    img: p1,
    colors: ["#D4982B", "#7B1E2B", "#1F5F6B"],
    description:
      "A breezy marigold cotton kurti with delicate block-print detailing. Perfect for daily wear and casual outings. Breathable fabric keeps you comfortable all day.",
    fabric: "100% Pure Cotton",
    occasion: "Casual / Daily Wear",
  },
  {
    id: 2,
    name: "Maroon Kanjivaram Silk Saree",
    category: "Sarees",
    price: "₹6,499",
    mrp: "₹9,999",
    rating: 4.9,
    reviews: 286,
    badge: "BRIDAL",
    img: p2,
    colors: ["#7B1E2B", "#4A1E4F", "#0d0d0d"],
    description:
      "A timeless Kanjivaram silk saree in deep maroon with gold zari border. Handwoven by master weavers in Kanchipuram. A true heirloom piece for your most special occasions.",
    fabric: "Pure Kanjivaram Silk",
    occasion: "Bridal / Wedding",
  },
  {
    id: 3,
    name: "Royal Blue Embroidered Anarkali",
    category: "Anarkalis",
    price: "₹3,499",
    mrp: "₹5,299",
    rating: 4.7,
    reviews: 98,
    badge: "SALE",
    img: p3,
    colors: ["#1F5F6B", "#7A1E55", "#5A0F1F"],
    description:
      "Regal royal blue anarkali with intricate thread embroidery on the yoke and hem. Comes with matching churidar and dupatta. A showstopper for festive evenings.",
    fabric: "Georgette with Silk Lining",
    occasion: "Festive / Party",
  },
  {
    id: 4,
    name: "Crimson Bridal Lehenga",
    category: "Bridal",
    price: "₹14,999",
    mrp: "₹22,000",
    rating: 5.0,
    reviews: 64,
    badge: "BRIDAL",
    img: p4,
    colors: ["#7B1E2B", "#C9A24C"],
    description:
      "A breathtaking crimson bridal lehenga adorned with hand-embroidered zardozi work. The flared skirt, embellished blouse and sheer dupatta make this a complete bridal ensemble.",
    fabric: "Raw Silk with Zardozi Embroidery",
    occasion: "Bridal / Wedding",
  },
  {
    id: 5,
    name: "Sage Embroidered Kurta Set",
    category: "Kurta Sets",
    price: "₹2,899",
    mrp: "₹4,199",
    rating: 4.6,
    reviews: 73,
    img: p5,
    colors: ["#87a878", "#FBF6EC", "#D4982B"],
    description:
      "A serene sage green kurta set with delicate floral embroidery. Includes kurta, palazzo pants and a printed dupatta. Effortlessly elegant for festive gatherings.",
    fabric: "Chanderi Silk",
    occasion: "Festive / Semi-Formal",
  },
  {
    id: 6,
    name: "Rose Cape Indo-Western Dress",
    category: "Indo-Western",
    price: "₹2,499",
    mrp: "₹3,999",
    rating: 4.5,
    reviews: 51,
    badge: "NEW",
    img: p6,
    colors: ["#c17c74", "#7A1E55"],
    description:
      "A contemporary rose-hued cape dress blending Indian embroidery with a modern silhouette. Perfect for cocktail parties and sangeet nights.",
    fabric: "Crepe with Embroidered Cape",
    occasion: "Sangeet / Cocktail",
  },
  {
    id: 7,
    name: "Peacock Banarasi Silk Saree",
    category: "Sarees",
    price: "₹4,999",
    mrp: "₹7,499",
    rating: 4.8,
    reviews: 124,
    img: p7,
    colors: ["#1F5F6B", "#4A1E4F", "#7B1E2B"],
    description:
      "A stunning peacock-teal Banarasi silk saree with intricate brocade weave. The rich pallu and golden border make it a statement piece for weddings and festivals.",
    fabric: "Pure Banarasi Silk",
    occasion: "Wedding / Festival",
  },
  {
    id: 8,
    name: "Ivory Mirror-Work Anarkali",
    category: "Anarkalis",
    price: "₹4,299",
    mrp: "₹6,500",
    rating: 4.7,
    reviews: 89,
    badge: "SALE",
    img: p8,
    colors: ["#FBF6EC", "#C9A24C"],
    description:
      "An ethereal ivory anarkali adorned with hand-stitched mirror work and silver thread embroidery. The floor-length flare and matching dupatta create a dreamy festive look.",
    fabric: "Georgette with Mirror Embroidery",
    occasion: "Festive / Mehendi",
  },
];

export const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
