import nightwear from "@/assets/editorial-nightwear.jpg";
import embroidery from "@/assets/editorial-embroidery.jpg";
import pastel from "@/assets/editorial-pastel.jpg";
import indie from "@/assets/editorial-indie.jpg";
import neutral from "@/assets/editorial-neutral.jpg";

export function EditorialCollage() {
  return (
    <section className="bg-[var(--cream)] py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-12 grid-rows-2 gap-3 lg:gap-4 h-auto lg:h-[640px]">
          {/* Nightwear */}
          <a href="#" className="group col-span-12 lg:col-span-5 lg:row-span-2 relative overflow-hidden rounded-sm">
            <img src={nightwear} alt="Nightwear collection" loading="lazy" className="w-full h-72 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent" />
            <div className="absolute top-6 left-6 text-[var(--ivory)]">
              <h3 className="font-display text-4xl lg:text-5xl">Nightwear</h3>
              <p className="font-serif-elegant italic text-base mt-1">comfort meets style</p>
            </div>
          </a>

          {/* Embroidery */}
          <a href="#" className="group col-span-6 lg:col-span-4 relative overflow-hidden rounded-sm">
            <img src={embroidery} alt="Embroidery collection" loading="lazy" className="w-full h-56 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute bottom-4 left-4 text-[var(--ivory)]">
              <p className="font-serif-elegant italic text-sm">exquisite</p>
              <h3 className="font-display text-2xl lg:text-3xl tracking-wide">EMBROIDERY</h3>
            </div>
          </a>

          {/* Pastel */}
          <a href="#" className="group col-span-6 lg:col-span-3 relative overflow-hidden rounded-sm">
            <img src={pastel} alt="Pastel collection" loading="lazy" className="w-full h-56 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute bottom-4 left-4 text-[var(--ivory)]">
              <p className="font-serif-elegant italic text-sm">soft</p>
              <h3 className="font-display text-2xl lg:text-3xl tracking-wide">PASTEL</h3>
            </div>
          </a>

          {/* Indie */}
          <a href="#" className="group col-span-6 lg:col-span-4 relative overflow-hidden rounded-sm">
            <img src={indie} alt="Indie prints" loading="lazy" className="w-full h-56 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute bottom-4 left-4 text-[var(--ivory)]">
              <p className="font-serif-elegant italic text-sm">charm of</p>
              <h3 className="font-display text-2xl lg:text-3xl tracking-wide">INDIE PRINTS</h3>
            </div>
          </a>

          {/* Neutral */}
          <a href="#" className="group col-span-6 lg:col-span-3 relative overflow-hidden rounded-sm">
            <img src={neutral} alt="Timeless neutrals" loading="lazy" className="w-full h-56 lg:h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
            <div className="absolute bottom-4 left-4 text-[var(--ivory)]">
              <p className="font-serif-elegant italic text-sm">timeless</p>
              <h3 className="font-display text-2xl lg:text-3xl tracking-wide">NEUTRALS</h3>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}