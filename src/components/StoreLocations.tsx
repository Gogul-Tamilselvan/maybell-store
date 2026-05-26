import s1 from "@/assets/store-1.jpg";
import s2 from "@/assets/store-2.jpg";
import s3 from "@/assets/store-3.jpg";

const stores = [
  { name: "Maybell Express Avenue", img: s1, addr: "Lower Ground Floor, Express Avenue Mall, Whites Road, Royapettah, Chennai – 600014, Tamil Nadu", phone: "044-49751818 / 7338182558" },
  { name: "Maybell Ashok Nagar", img: s2, addr: "20/13 12th Avenue, Ashok Nagar, Chennai – 600083, Tamil Nadu", phone: "044-24717271 / 7338214558" },
  { name: "Maybell Anna Nagar", img: s3, addr: "AP/241, 11th Main Road, 4th Avenue, Shanthi Colony, Tamil Nadu, Chennai – 600040", phone: "044-43094762 / 7338318558" },
];

export function StoreLocations() {
  return (
    <section className="bg-[var(--cream)] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Visit Our Boutiques</p>
          <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)]">Find a Maybell Store</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {stores.map((s) => (
            <div key={s.name} className="bg-[var(--ivory)] border border-[var(--gold)]/20 overflow-hidden shadow-[0_30px_70px_-50px_rgba(120,30,40,0.4)] hover:-translate-y-1 transition-all">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.img} alt={s.name} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6 text-center">
                <h3 className="font-display text-xl text-[var(--maroon-deep)]">{s.name}</h3>
                <p className="text-sm text-[var(--maroon)]/70 leading-relaxed mt-3 font-body-elegant">{s.addr}</p>
                <p className="text-sm text-[var(--maroon)] mt-3 font-medium">📞 {s.phone}</p>
                <a href="#" className="inline-block mt-4 text-[10px] tracking-[0.3em] uppercase border-b border-[var(--gold)] pb-1 text-[var(--maroon)] hover:text-[var(--gold)]">
                  Find the Store →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}