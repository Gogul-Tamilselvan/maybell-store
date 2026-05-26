import { Star } from "lucide-react";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

const reviews = [
  { name: "Shreya Iyer", city: "Chennai", img: t1, text: "Wore the Maybell kanjivaram for my wedding — the colours, the weave, the fall of the silk… everything was beyond perfect. It felt like a heirloom from day one.", verified: "Verified bride" },
  { name: "Lavanya R.", city: "Coimbatore", img: t2, text: "The fit is exactly as promised. My anarkali sits like couture — well finished, beautifully lined and the embroidery is breathtaking up close.", verified: "Verified customer" },
  { name: "Priya Iyer", city: "Madurai", img: t3, text: "The softest cotton kurtis I've ever worn. Many thanks for the amazing freshness in every weave — Maybell is now my go-to brand.", verified: "Verified customer" },
];

export function Testimonials() {
  return (
    <section className="bg-[var(--cream)] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Loved by Women Across India</p>
          <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)]">Ratings & Reviews</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-[var(--ivory)] p-7 border border-[var(--gold)]/20 shadow-[0_20px_60px_-40px_rgba(120,30,40,0.3)]">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[var(--gold)] text-[var(--gold)]" />
                ))}
              </div>
              <p className="font-body-elegant italic text-[var(--maroon-deep)] leading-relaxed">"{r.text}"</p>
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-[var(--gold)]/20">
                <img src={r.img} alt={r.name} loading="lazy" className="w-12 h-12 rounded-full object-cover border-2 border-[var(--gold)]/40" />
                <div>
                  <p className="font-display text-base text-[var(--maroon-deep)]">{r.name}</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[var(--maroon)]/55">{r.city} · {r.verified}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}