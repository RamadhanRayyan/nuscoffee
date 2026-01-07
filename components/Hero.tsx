
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with multiple layers for a luxury feel */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop" 
          alt="Coffee Ambience" 
          className="w-full h-full object-cover scale-105 transition-transform duration-1000"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <h2 className="text-white text-xl md:text-2xl tracking-[0.3em] uppercase mb-4 opacity-90 font-light">
          Experience the Heritage
        </h2>
        <h1 className="text-5xl md:text-8xl text-white font-elegant mb-8 leading-tight">
          Nuscoffee <span className="italic block md:inline">Classic</span>
        </h1>
        <p className="text-white/80 max-w-2xl mx-auto text-lg md:text-xl font-serif-body italic mb-12">
          "Where Indonesian coffee culture meets timeless elegance. A sanctuary for the senses, crafted with passion."
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <a href="#menu" className="px-10 py-4 bg-[#3E2723] text-white border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#3E2723] transition-all duration-500 uppercase tracking-widest text-sm font-semibold">
            Explore Menu
          </a>
          <a href="#about" className="px-10 py-4 bg-white/10 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-[#3E2723] transition-all duration-500 uppercase tracking-widest text-sm font-semibold">
            About Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
