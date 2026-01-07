
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Coffee', 'Non-Coffee', 'Main', 'Pastry'];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-elegant text-brown-deep mb-4">Le Menu Exquis</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm uppercase tracking-widest font-semibold transition-all duration-300 ${
                  activeCategory === cat ? 'text-[#D4AF37] border-b-2 border-[#D4AF37]' : 'text-[#3E2723]/60 hover:text-[#3E2723]'
                } pb-1`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredItems.map(item => (
            <div key={item.id} className="group flex flex-col items-center text-center">
              <div className="relative overflow-hidden mb-6 w-full aspect-[4/5] border border-[#D4AF37]/20">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 border-[12px] border-white/0 group-hover:border-white/20 transition-all duration-500"></div>
              </div>
              <h3 className="text-2xl font-elegant text-brown-deep mb-2">{item.name}</h3>
              <p className="text-[#3E2723]/60 font-serif-body italic mb-4 line-clamp-2 max-w-[80%]">
                {item.description}
              </p>
              <span className="text-[#D4AF37] font-bold tracking-widest">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
