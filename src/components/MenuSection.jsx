import menu from '../data/menu';

const MenuSection = () => {
  return (
    <section className="relative py-20" id="services">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/25 to-black/60" />
      <div className="noise"></div>
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Signature plates</p>
            <h2 className="font-display text-4xl text-white">Featured Menu</h2>
          </div>
          <a
            href="#menu"
            className="rounded-full border border-accent px-4 py-2 text-accent font-semibold hover:bg-accent hover:text-black transition duration-200"
          >
            See all
          </a>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {menu.map((item, idx) => (
            <article
              key={item.name + idx}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-card/70 card-sheen shadow-card transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="absolute -top-10 right-6 h-24 w-24">
                <div className="h-full w-full rounded-full bg-accent/10 blur-2xl" />
              </div>
              <div className="flex flex-col items-center px-6 pt-10 pb-6 text-center space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 to-transparent" />
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-28 rounded-full object-cover shadow-lg hover:scale-105 transition duration-300"
                  />
                </div>
                <h3 className="font-display text-2xl">{item.name}</h3>
                <p className="text-muted text-sm">
                  Charcoal-kissed, herb-finished, plated with smoked citrus dust and microgreens.
                </p>
                <div className="flex items-center justify-between w-full">
                  <span className="text-accent font-semibold text-lg">{item.price}</span>
                  <button className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:border-accent hover:text-accent transition duration-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
