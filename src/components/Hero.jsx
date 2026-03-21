const Hero = () => {
  return (
    <section id="menu" className="relative overflow-hidden pt-32 pb-24">
      <div className="noise"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-background to-[#0f0f13]/60" />
      <div className="absolute -left-20 top-32 w-64 h-64 bg-accent/10 blur-3xl rounded-full animate-pulseSoft" />
      <div className="absolute right-0 top-10 w-80 h-80 bg-amber-300/10 blur-3xl rounded-full animate-pulseSoft" />

      <div className="relative mx-auto flex max-w-6xl flex-col-reverse items-center gap-12 px-6 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-6">
          <p className="text-sm tracking-[0.3em] uppercase text-accent">Fine Dining · Crafted Nights</p>
          <h1 className="font-display text-5xl leading-tight sm:text-6xl lg:text-6xl text-white drop-shadow-lg">
            Fresh and Healthy <span className="text-accent">Food</span> Specialties
          </h1>
          <p className="max-w-xl text-lg text-muted">
            A cinematic culinary experience blending seasonal produce, charcoal techniques, and signature sauces—served in an ambient,
            candlelit atelier.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#reservation"
              className="rounded-full bg-accent px-6 py-3 text-black font-semibold shadow-lg hover:-translate-y-1 hover:shadow-2xl transition duration-200"
            >
              Book a Table
            </a>
            <a
              href="#services"
              className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white hover:border-accent hover:text-accent transition duration-200"
            >
              Discover Services
            </a>
          </div>
        </div>

        <div className="relative flex-1">
          <div className="absolute -left-6 -top-8 w-24 h-24 animate-float">
            <img
              src="https://pngimg.com/uploads/basil/basil_PNG11257.png"
              alt="leaf"
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
          <div className="absolute -right-10 bottom-6 w-28 h-28 animate-floatDelay">
            <img
              src="https://pngimg.com/uploads/parsley/parsley_PNG19.png"
              alt="leaf"
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 shadow-glow card-sheen">
            <img
              src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1400&q=80"
              alt="Signature dish"
              className="w-full h-full max-h-[560px] object-cover hover:scale-[1.02] transition duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/50" />
          </div>
          <div className="absolute -left-8 top-1/2 -translate-y-1/2 rotate-[-6deg] rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm uppercase tracking-[0.2em]">
            House Special
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
