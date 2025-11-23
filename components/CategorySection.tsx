import React, { useEffect, useRef } from 'react';
import { Category } from '../types';
import { GraduationCap, Sun, Home, Car, Briefcase } from 'lucide-react';
import anime from 'animejs';

interface CategorySectionProps {
  category: Category;
  index: number;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category, index }) => {
  const isEven = index % 2 === 0;
  const sectionRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const timeline = anime.timeline({
              easing: 'easeOutQuad',
              duration: 800
            });
            
            timeline
              .add({
                targets: sectionRef.current?.querySelectorAll('.animate-header'),
                translateY: [30, 0],
                opacity: [0, 1],
                duration: 600
              })
              .add({
                targets: sectionRef.current?.querySelectorAll('.animate-card'),
                translateY: [50, 0],
                opacity: [0, 1],
                delay: anime.stagger(150),
                duration: 800
              }, '-=400');
            
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'school': return <GraduationCap size={32} className="text-forest" />;
      case 'sun': return <Sun size={32} className="text-forest" />;
      case 'home': return <Home size={32} className="text-forest" />;
      case 'car': return <Car size={32} className="text-forest" />;
      case 'briefcase': return <Briefcase size={32} className="text-forest" />;
      default: return <Sun size={32} className="text-forest" />;
    }
  };

  return (
    <div 
      ref={sectionRef}
      className={`py-20 ${isEven ? 'bg-white' : 'bg-cream'}`} 
      id={index === 0 ? "moments" : undefined}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12 animate-header opacity-0">
          <div className="p-4 bg-banana/20 rounded-full">
            {getIcon(category.icon)}
          </div>
          <div>
            <h2 className="font-serif text-4xl font-bold text-brown">{category.title}</h2>
            <div className="h-1 w-20 bg-banana mt-2 rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {category.items.map((item) => (
            <div 
              key={item.id} 
              className="animate-card opacity-0 group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.tagline} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-banana font-bold text-sm tracking-wider uppercase">Perfect Moment</span>
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="font-serif text-xl font-bold text-forest mb-3 leading-snug">
                  {item.tagline}
                </h3>
                <p className="text-brown/80 text-sm leading-relaxed flex-grow">
                  {item.description}
                </p>
                <div className="mt-6 pt-4 border-t border-gray-100">
                  <button className="text-forest font-semibold text-sm hover:text-banana transition-colors flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Shop this vibe &rarr;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;