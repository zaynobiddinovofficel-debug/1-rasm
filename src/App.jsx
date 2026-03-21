import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ServicesSection from './components/ServicesSection';

function App() {
  return (
    <div className="relative min-h-screen bg-background text-white">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <ServicesSection />
      </main>
      <footer id="contact" className="border-t border-white/5 bg-black/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between text-muted">
          <div className="flex items-center gap-2 text-white">
            <span className="font-display text-xl font-semibold">Noir Atelier</span>
            <span className="text-accent font-semibold">Cuisine</span>
          </div>
          <p className="text-sm text-muted">© 2026 Noir Atelier. Crafted for memorable nights.</p>
          <div className="flex gap-4 text-sm">
            <a href="#menu" className="hover:text-accent">Menu</a>
            <a href="#services" className="hover:text-accent">Services</a>
            <a href="#reservation" className="hover:text-accent">Reservation</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
