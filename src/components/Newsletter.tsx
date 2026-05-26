export function Newsletter() {
  return (
    <section className="bg-[var(--cream)] py-16 lg:py-24 bg-paisley">
      <div className="max-w-3xl mx-auto px-4 lg:px-8 text-center">
        <p className="text-[var(--gold)] tracking-[0.3em] text-xs uppercase mb-2">Join the Maybell Family</p>
        <h2 className="font-display text-3xl lg:text-5xl text-[var(--maroon-deep)]">Subscribe for Festive Updates</h2>
        <p className="font-serif-elegant italic text-[var(--maroon)]/70 mt-3">
          Be the first to receive bridal lookbooks, early sales and artisan stories — straight from our boutique.
        </p>

        <form
          onSubmit={(e) => { e.preventDefault(); }}
          className="mt-8 bg-[var(--ivory)] p-6 lg:p-8 border border-[var(--gold)]/25 shadow-[0_30px_80px_-50px_rgba(120,30,40,0.4)] space-y-4 text-left"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input required placeholder="Name *" className="w-full border-b border-[var(--gold)]/30 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/40" />
            <input required type="email" placeholder="Email *" className="w-full border-b border-[var(--gold)]/30 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/40" />
          </div>
          <textarea rows={3} placeholder="Message (optional)" className="w-full border-b border-[var(--gold)]/30 bg-transparent py-3 focus:outline-none focus:border-[var(--maroon)] text-[var(--maroon-deep)] placeholder:text-[var(--maroon)]/40 resize-none" />
          <button className="w-full sm:w-auto px-10 py-3 bg-[var(--maroon)] text-[var(--ivory)] text-[11px] tracking-[0.25em] uppercase hover:bg-[var(--maroon-deep)] transition-all">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}