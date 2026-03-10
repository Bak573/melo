import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuHighlights from './components/MenuHighlights';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Footer from './components/Footer';
import { AntiGravityCanvas } from './components/ui/particle-effect-for-hero';

export default function App() {
  return (
    <div className="min-h-screen text-slate-900 selection:bg-primary selection:text-white relative">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <AntiGravityCanvas />
      </div>
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <MenuHighlights />
          <Features />
          <Gallery />
          <Reservation />
        </main>
        <Footer />
      </div>
    </div>
  );
}
