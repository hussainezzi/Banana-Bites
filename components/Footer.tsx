import React from 'react';
import { Instagram, Facebook, Twitter, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-cream pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <span className="font-serif text-3xl font-bold tracking-tight text-white">
              Banana<span className="text-banana">Bites</span>
            </span>
            <p className="mt-4 text-cream/70 text-sm leading-relaxed">
              Snack smarter with nature's candy. Crispy, delicious, and always wholesome.
            </p>
            <div className="flex space-x-4 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="bg-white/10 p-2 rounded-full hover:bg-banana hover:text-brown transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-banana mb-4 uppercase text-sm tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><a href="#" className="hover:text-white transition-colors">Original Crisp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Spicy Chili</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Salted Caramel</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Variety Packs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-banana mb-4 uppercase text-sm tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Health Benefits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-banana mb-4 uppercase text-sm tracking-wider">Stay Pealed</h4>
            <p className="text-sm text-cream/70 mb-4">Get the latest crunch news and discounts.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/50 focus:outline-none focus:border-banana"
              />
              <button className="bg-banana text-brown font-bold py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/50">
          <p>&copy; 2024 Banana Bites. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-2 md:mt-0">
            <span>Made with</span>
            <Heart size={12} className="text-banana fill-current" />
            <span>for healthy snacking.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;