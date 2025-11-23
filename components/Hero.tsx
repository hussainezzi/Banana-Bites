import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import anime from 'animejs';

interface HeroProps {
  onBuyClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBuyClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const timeline = anime.timeline({
      easing: 'easeOutExpo',
    });

    timeline
      .add({
        targets: containerRef.current.querySelectorAll('.animate-text'),
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 1200
      })
      .add({
        targets: containerRef.current.querySelectorAll('.animate-image-right'),
        translateX: [100, 0],
        rotate: [15, 3],
        opacity: [0, 1],
        duration: 1500,
        offset: '-=1000'
      })
      .add({
        targets: containerRef.current.querySelectorAll('.animate-image-left'),
        translateX: [-100, 0],
        rotate: [-15, -3],
        opacity: [0, 1],
        duration: 1500,
        offset: '-=1200'
      })
      .add({
        targets: containerRef.current.querySelectorAll('.animate-float'),
        scale: [0, 1],
        opacity: [0, 1],
        duration: 1000,
        offset: '-=1000'
      });
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-yellow-50 to-transparent opacity-50 z-0"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-banana rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-forest rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-6 text-center md:text-left">
          <div className="animate-text opacity-0 inline-block px-4 py-1 rounded-full bg-forest/10 text-forest font-semibold text-sm tracking-wide uppercase mb-2">
            100% Natural • Gluten Free • No Added Sugar
          </div>
          <h1 className="animate-text opacity-0 font-serif text-5xl md:text-7xl font-bold text-brown leading-tight">
            Crunch into <br/>
            <span className="text-banana relative inline-block">
              Happiness
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-forest opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
              </svg>
            </span>
          </h1>
          <p className="animate-text opacity-0 text-lg md:text-xl text-brown/80 max-w-lg mx-auto md:mx-0 font-light">
            From lunchboxes to boardrooms, discover the perfect snack for every moment. 
            Crispy, golden, and packed with natural energy.
          </p>
          
          <div className="animate-text opacity-0 flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <button 
              onClick={onBuyClick}
              className="bg-banana text-brown px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-yellow-400 hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              Buy Now
              <ArrowRight size={20} />
            </button>
            <button className="border-2 border-forest text-forest px-8 py-4 rounded-full font-bold text-lg hover:bg-forest hover:text-white transition-all">
              Explore Flavors
            </button>
          </div>
        </div>

        {/* Hero Image Collage */}
        <div className="relative h-[500px] w-full hidden md:block perspective-1000">
           <div className="animate-image-right opacity-0 absolute top-10 right-10 w-64 h-80 rounded-2xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 z-20">
             <img 
               src="https://res.cloudinary.com/de0cllasz/image/upload/v1763906434/WhatsApp_Image_2025-11-20_at_10.47.00_lackwu.jpg" 
               alt="Picnic" 
               className="w-full h-full object-cover"
             />
           </div>
           <div className="animate-image-left opacity-0 absolute bottom-10 left-10 w-60 h-72 rounded-2xl overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500 z-10 border-4 border-white">
             <img 
               src="https://res.cloudinary.com/de0cllasz/image/upload/v1763906443/Lunchbox_Delights__Sandwich_Juice_Snacks_dbuhpm.png" 
               alt="Lunchbox" 
               className="w-full h-full object-cover"
             />
           </div>
           {/* Floating Chip Element (Abstract representation) */}
           <div className="animate-float opacity-0 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-lg z-30">
              <p className="font-serif text-forest text-xl font-bold">Premium Quality</p>
              <p className="text-xs text-brown">Sourced from the best farms</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;