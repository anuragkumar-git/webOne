import React from 'react';
import Hero from './components/Hero';
import Experiences from './components/Experiences';
import MobileBottomNav from './components/MobileBottomNav';

function App() {
  return (
    <div className="relative min-h-screen pb-20 md:pb-0">
      {/* 
        Sticky header under 64px. Minimalist. 
      */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between bg-sand/90 px-6 backdrop-blur-md">
        <div className="group flex cursor-pointer items-center gap-2">
          {/* <span className="text-2xl transition-transform duration-300 ease-premium group-hover:scale-110">🌱</span> */}
          <span className="font-serif text-xl font-bold text-forest">Van Vaatika</span>
        </div>
        <nav className="hidden gap-8 text-sm font-medium md:flex">
          <a href="#experiences" className="hover:text-forest transition-colors">Experiences</a>
          <a href="#care" className="hover:text-forest transition-colors">Plant Care</a>
          <a href="#contact" className="hover:text-forest transition-colors">Contact</a>
        </nav>
      </header>

      <main>
        <Hero />
        <Experiences />
      </main>

      <MobileBottomNav />
    </div>
  );
}

export default App;