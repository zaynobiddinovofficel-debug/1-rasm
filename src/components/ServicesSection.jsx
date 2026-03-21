const ServicesSection = () => {
  return (
    <section id="reservation" className="relative py-20 pb-24">
      <div className="absolute inset-0 bg-gradient-to-r from-black via-[#0c0c12] to-black/60" />
      <div className="noise"></div>
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Experience</p>
            <h2 className="font-display text-4xl">Private Dining & Curated Services</h2>
            <p className="text-muted leading-relaxed">
              From chef’s table tastings to intimate celebrations, Noir Atelier crafts bespoke menus, sommelier pairings, and candlelit scenes with meticulous detail.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Seasonal Chef’s Menu', 'Wine Pairing', 'Chef at Home', 'Corporate Nights'].map((tag) => (
                <span key={tag} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-4 pt-4">
              <a
                href="tel:+18005551234"
                className="rounded-full bg-accent px-6 py-3 text-black font-semibold shadow-lg hover:-translate-y-1 transition duration-200"
              >
                Call to Reserve
              </a>
              <a
                href="mailto:reservations@noiratelier.com"
                className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:border-accent hover:text-accent transition duration-200"
              >
                Email Concierge
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-10 -top-10 h-28 w-28 animate-float">
              <img
                src="https://pngimg.com/uploads/parsley/parsley_PNG61.png"
                alt="herb"
                className="h-full w-full object-contain drop-shadow-lg"
              />
            </div>
            <div className="overflow-hidden rounded-3xl border border-white/10 card-sheen shadow-glow">
              <img
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80"
                alt="Dining room"
                className="h-full w-full object-cover hover:scale-[1.02] transition duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            </div>
            <div className="absolute -right-6 bottom-6 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em]">
              Est. 2008
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
