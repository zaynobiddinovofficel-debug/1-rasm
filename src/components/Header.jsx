const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-30">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mt-6 rounded-full backdrop-glass border border-white/5 shadow-glow">
          <nav className="flex items-center justify-between px-6 py-3 text-sm uppercase tracking-[0.08em]">
            <div className="flex items-center gap-2 font-display text-2xl">
              <span className="font-semibold">Noir</span>
              <span className="text-accent font-semibold">Atelier</span>
            </div>
            <div className="hidden md:flex items-center gap-6 text-muted">
              {[
                { label: 'Menu', href: '#menu' },
                { label: 'Services', href: '#services' },
                { label: 'Reservation', href: '#reservation' },
                { label: 'Blog', href: '#blog' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a key={link.label} href={link.href} className="hover:text-white transition-colors duration-200">
                  {link.label}
                </a>
              ))}
            </div>
            <a
              href="#reservation"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-black font-semibold shadow-md hover:-translate-y-0.5 transition duration-200"
            >
              Reserve
            </a>
            <div className="md:hidden">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-xl">≡</div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
