import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import Booking from './components/Booking';
import Footer from './components/Footer';
import Admin from './components/Admin';
import { MenuProvider } from './context/MenuContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#admin');

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdmin(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <MenuProvider>
      <main className="relative min-h-screen bg-background transition-colors duration-500">
        <div className="noise-overlay" style={{ filter: 'url(#noise)' }} />

        {isAdmin ? (
          <Admin />
        ) : (
          <>
            <Navbar />
            <Hero />
            <Philosophy />
            <Protocol />
            <Menu />
            <Testimonials />
            <section id="booking" className="py-40 bg-background transition-colors">
              <div className="max-w-4xl mx-auto px-4">
                <Booking />
              </div>
            </section>
            <Footer />
          </>
        )}
      </main>
    </MenuProvider>
  );
}

export default App;
