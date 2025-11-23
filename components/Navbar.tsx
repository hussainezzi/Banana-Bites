import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  onCartClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <span className={`font-serif text-2xl md:text-3xl font-bold tracking-tight ${isScrolled ? 'text-forest' : 'text-forest'}`}>
              Banana<span className="text-banana drop-shadow-sm">Bites</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {['Moments', 'Health Benefits', 'Our Story'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-brown font-semibold hover:text-forest transition-colors"
              >
                {item}
              </a>
            ))}
            <button 
              onClick={onCartClick}
              className="bg-banana text-brown px-6 py-2 rounded-full font-bold shadow-md hover:bg-yellow-400 transform hover:scale-105 transition-all flex items-center gap-2"
            >
              <ShoppingBag size={18} />
              Shop Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brown focus:outline-none"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-cream absolute w-full shadow-xl border-b border-banana/20">
          <div className="px-4 pt-2 pb-6 space-y-4 flex flex-col items-center">
             {['Moments', 'Health Benefits', 'Our Story'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '-')}`} 
                className="text-brown font-semibold text-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button 
              onClick={() => {
                onCartClick();
                setIsMobileMenuOpen(false);
              }}
              className="bg-banana text-brown px-8 py-3 rounded-full font-bold shadow-md w-full max-w-xs flex justify-center items-center gap-2"
            >
              <ShoppingBag size={20} />
              Shop Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;