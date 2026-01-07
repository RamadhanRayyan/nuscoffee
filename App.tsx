import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import MenuSection from "./components/MenuSection";

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 transition-all duration-500 border-b ${
          isScrolled
            ? "bg-[#1a120f] border-[#D4AF37]/40 shadow-2xl py-3"
            : "bg-transparent border-transparent py-6"
        }`}
      >
        <div
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-8 h-8 bg-[#3E2723] rounded-full flex items-center justify-center border border-[#D4AF37]">
            <span className="text-[#D4AF37] font-elegant text-lg italic">
              N
            </span>
          </div>
          <h1 className="text-white font-elegant text-2xl tracking-widest uppercase">
            Nuscoffee
          </h1>
        </div>

        <div className="hidden md:flex gap-10 text-white uppercase text-xs tracking-[0.2em] font-semibold">
          <a
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            Home
          </a>
          <a href="#menu" className="hover:text-[#D4AF37] transition-colors">
            Menu
          </a>
          <a href="#about" className="hover:text-[#D4AF37] transition-colors">
            About
          </a>
        </div>

        <button
          className={`px-6 py-2 uppercase text-[10px] tracking-widest font-bold transition-all duration-300 ${
            isScrolled
              ? "bg-[#D4AF37] text-[#3E2723] hover:bg-white"
              : "bg-white/10 backdrop-blur-sm text-white border border-white/30 hover:bg-[#D4AF37] hover:text-[#3E2723]"
          }`}
        >
          Order Now
        </button>
      </nav>

      <main>
        <Hero />

        {/* Detailed About Section */}
        <section id="about" className="py-24 bg-cream overflow-hidden">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto">
              <span className="text-[#D4AF37] text-sm uppercase tracking-[0.4em] font-bold block mb-4">
                Discover Our Legacy
              </span>
              <h2 className="text-4xl md:text-6xl font-elegant text-[#3E2723] mb-12 leading-tight italic">
                Cultivating Tradition, <br />
                Sip by Sip.
              </h2>

              <div className="relative inline-block">
                <div className="absolute -top-6 -left-6 w-12 h-12 border-t-2 border-l-2 border-[#D4AF37]/40"></div>
                <div className="absolute -bottom-6 -right-6 w-12 h-12 border-b-2 border-r-2 border-[#D4AF37]/40"></div>

                <div className="space-y-8 text-xl text-gray-700 font-serif-body leading-relaxed p-8 bg-white/30 shadow-sm border border-[#D4AF37]/5">
                  <p>
                    Nuscoffee was born from a deep reverence for Indonesia's
                    rich coffee heritage. From the misty highlands of Sumatra to
                    the volcanic slopes of Java, we hand-select only the finest
                    beans that embody the soul of the archipelago.
                  </p>
                  <p>
                    Our master roasters employ time-honored techniques, ensuring
                    that every batch preserves the unique aromatic profile and
                    complex flavors that make Indonesian coffee legendary.
                  </p>
                  <p className="italic font-light text-[#3E2723]">
                    "Kami percaya bahwa setiap cangkir kopi adalah perayaan atas
                    tanah air, sebuah jembatan antara masa lalu yang agung dan
                    masa depan yang penuh keanggunan."
                  </p>
                </div>
              </div>

              <div className="mt-16 flex flex-col items-center justify-center gap-4">
                <div className="h-[1px] w-24 bg-[#D4AF37]"></div>
                <span className="font-elegant text-2xl italic text-[#3E2723]">
                  The Founders
                </span>
              </div>
            </div>
          </div>
        </section>

        <MenuSection />

        {/* Gallery / Mood Section */}
        <section className="grid grid-cols-1 md:grid-cols-4 h-[600px]">
          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&auto=format"
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              alt="Cafe Detail"
            />
          </div>
          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=800&auto=format"
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              alt="Coffee Pour"
            />
          </div>
          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1481833761820-0509d3217039?w=800&auto=format"
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              alt="Interior"
            />
          </div>
          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format"
              className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              alt="Beans"
            />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#3E2723] text-white pt-24 pb-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-white/10 pb-20">
          <div>
            <h2 className="font-elegant text-3xl mb-6 italic">Nuscoffee</h2>
            <p className="text-white/60 font-serif-body italic mb-8">
              "Fine coffee is more than a drink; it's a conversation with
              history."
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-all cursor-pointer">
                IG
              </div>
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-all cursor-pointer">
                FB
              </div>
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-all cursor-pointer">
                YT
              </div>
            </div>
          </div>

          <div>
            <h4 className="uppercase tracking-widest text-sm font-bold mb-8 text-[#D4AF37]">
              Location
            </h4>
            <p className="text-white/60 mb-2">Jl. Heritage No. 12, Senayan</p>
            <p className="text-white/60 mb-6">Jakarta Selatan, Indonesia</p>
            <p className="text-white/60">Phone: +62 21 555 1234</p>
            <p className="text-white/60">Email: hello@nuscoffee.com</p>
          </div>

          <div>
            <h4 className="uppercase tracking-widest text-sm font-bold mb-8 text-[#D4AF37]">
              Hours
            </h4>
            <div className="flex justify-between border-b border-white/10 py-2 mb-2">
              <span className="text-white/60">Mon - Fri</span>
              <span>08:00 - 22:00</span>
            </div>
            <div className="flex justify-between border-b border-white/10 py-2 mb-2">
              <span className="text-white/60">Sat - Sun</span>
              <span>07:00 - 23:00</span>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-6 pt-12 text-center text-white/40 text-[10px] uppercase tracking-[0.5em]">
          &copy; {new Date().getFullYear()} Nuscoffee Classic Heritage. All
          Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
