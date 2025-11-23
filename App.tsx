import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import Footer from './components/Footer';
import CartModal from './components/CartModal';
import { CATEGORIES } from './constants';
import anime from 'animejs';

function App() {
  const introRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === introRef.current) {
            anime({
              targets: introRef.current.querySelectorAll('.animate-intro-text'),
              scale: [0.9, 1],
              opacity: [0, 1],
              easing: 'easeOutExpo',
              duration: 1200
            });
          }
          if (entry.target === ctaRef.current) {
             anime({
              targets: ctaRef.current.querySelectorAll('.cta-content'),
              translateY: [40, 0],
              opacity: [0, 1],
              delay: anime.stagger(200),
              easing: 'easeOutExpo',
              duration: 1000
            });
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    if (introRef.current) observer.observe(introRef.current);
    if (ctaRef.current) observer.observe(ctaRef.current);

    return () => observer.disconnect();
  }, []);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-banana selection:text-brown">
      <Navbar onCartClick={openCart} />
      
      <main className="flex-grow">
        <Hero onBuyClick={openCart} />
        
        {/* Intro Divider */}
        <section ref={introRef} className="bg-forest py-12 text-center text-cream">
          <div className="max-w-4xl mx-auto px-4 animate-intro-text opacity-0">
            <h2 className="font-serif text-2xl md:text-3xl italic">
              "Whether you're stuck in traffic, hitting the books, or sharing a laugh with family, 
              Banana Bites brings the <span className="text-banana not-italic">crunch</span> to every occasion."
            </h2>
          </div>
        </section>

        {/* Dynamic Categories */}
        <div className="flex flex-col">
          {CATEGORIES.map((category, index) => (
            <CategorySection 
              key={category.id} 
              category={category} 
              index={index} 
            />
          ))}
        </div>

        {/* Final CTA */}
        <section ref={ctaRef} className="bg-banana py-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/food.png')] opacity-10"></div>
          <div className="max-w-3xl mx-auto px-4 relative z-10 cta-content opacity-0">
            <h2 className="font-serif text-5xl font-bold text-brown mb-6">Ready to Snack Smarter?</h2>
            <p className="text-brown/80 text-lg mb-8">
              Join thousands of happy snackers who have switched to the natural goodness of Banana Bites.
            </p>
            <button 
              onClick={openCart}
              className="bg-forest text-white px-10 py-4 rounded-full font-bold text-xl shadow-lg hover:bg-[#2a5a15] transform hover:scale-105 transition-all"
            >
              Order Your Box Today
            </button>
          </div>
        </section>
      </main>

      <Footer />
      <CartModal isOpen={isCartOpen} onClose={closeCart} />
    </div>
  );
}

export default App;