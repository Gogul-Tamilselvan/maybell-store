import catKurti from "@/assets/cat-kurti.jpg";
import catSkirt from "@/assets/cat-skirt.jpg";
import catKurtaSet from "@/assets/cat-kurta-set.jpg";
import catAnarkali from "@/assets/cat-anarkali.jpg";
import catSaree from "@/assets/cat-saree.jpg";
import editorialNightwear from "@/assets/editorial-nightwear.jpg";
import collectionWedding from "@/assets/collection-wedding.jpg";
import editorialEmbroidery from "@/assets/editorial-embroidery.jpg";

const cats = [
  { name: "Festive", img: collectionWedding },
  { name: "Kurta Sets", img: catKurtaSet },
  { name: "Kurtis", img: catKurti },
  { name: "Sarees", img: catSaree },
  { name: "Anarkalis", img: catAnarkali },
  { name: "Bridal", img: collectionWedding },
  { name: "Nightwear", img: editorialNightwear },
  { name: "Embroidery", img: editorialEmbroidery },
  { name: "Skirt Set", img: catSkirt },
];

export function CategoryIcons() {
  return (
    <section className="bg-[var(--ivory)] border-b border-[var(--gold)]/15">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        <div className="flex gap-5 lg:gap-9 overflow-x-auto scroll-hide justify-start lg:justify-center">
          {cats.map((c) => (
            <a key={c.name} href="#" className="flex flex-col items-center gap-2 group flex-shrink-0">
              <div className="relative w-16 h-16 lg:w-20 lg:h-20 rounded-full p-[2px] gold-gradient">
                <div className="w-full h-full rounded-full overflow-hidden bg-[var(--ivory)] p-[2px]">
                  <img src={c.img} alt={c.name} className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                </div>
              </div>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[var(--maroon-deep)]/80 group-hover:text-[var(--maroon)]">{c.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}