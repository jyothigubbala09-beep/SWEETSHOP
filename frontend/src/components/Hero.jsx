import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Hero({ setActiveCategory }) {
  const navigate = useNavigate();

  const handleExploreClick = (e) => {
    e.preventDefault();
    if (setActiveCategory) {
      setActiveCategory("All");
    }
    navigate("/products");
  };

  return (
    <section id="hero" className="relative overflow-hidden py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Subtle glowing elements */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#DDB743]/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-[#DDB743]/5 blur-[150px] pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Premium Brand Messaging */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
          
          {/* Heritage Logos Bar */}
          <div className="flex flex-wrap items-center gap-4 bg-[#2C052B]/40 border border-[#DDB743]/20 rounded-2xl p-3 w-full max-w-lg text-left">
            <div className="flex items-center space-x-3 shrink-0">
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812968/ChatGPT_Image_Jun_30_2026_03_18_10_PM_wqkzti.png" 
                alt="Since 1922 Heritage Logo" 
                className="h-10 md:h-12 w-auto object-contain bg-white/5 rounded p-1 border border-[#DDB743]/10"
              />
              <img 
                src="https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812880/ChatGPT_Image_Jun_30_2026_03_13_55_PM_whotma.png" 
                alt="100 Years Anniversary Logo" 
                className="h-10 md:h-12 w-auto object-contain bg-white/5 rounded p-1 border border-[#DDB743]/10"
              />
            </div>
            <div className="flex-1 min-w-[150px] text-left">
              <span className="font-cinzel text-[9px] text-[#DDB743] font-bold tracking-widest block uppercase">Heritage of Purity</span>
              <p className="font-serif text-[10px] md:text-[11px] text-[#F4EFE3]/90 font-semibold tracking-wider leading-snug mt-0.5">
                Serving Delicious Sweets Since 1922 – 100+ Years of Tradition
              </p>
            </div>
          </div>

          {/* Main Heading Stack */}
          <h2 className="font-cinzel text-4xl md:text-6xl lg:text-7xl font-bold tracking-wide text-white leading-[1.1] select-none">
            <span className="block">TRADITION OF</span>
            <span className="block text-[#DDB743] drop-shadow-[0_2px_10px_rgba(221,183,67,0.15)]">
              PURITY,
            </span>
            <span className="flex flex-wrap items-baseline gap-x-3">
              <span>TASTE OF</span>
              <span className="font-script text-[#DDB743] font-normal tracking-normal capitalize text-5xl md:text-7xl lowercase italic">
                Heritage
              </span>
            </span>
          </h2>

          {/* Description Subtext */}
          <p className="font-serif text-base md:text-lg leading-relaxed text-[#F4EFE3]/80 max-w-xl">
            Serving authentic Mysore sweets since 1922 with premium ingredients, 
            time-honoured recipes, and the warmth of Karnataka's rich culinary heritage.
          </p>

          {/* CTA Button Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-4">
            <a
              href="/products"
              onClick={handleExploreClick}
              className="gold-button-gradient inline-flex items-center justify-center space-x-2 px-8 py-3.5 rounded-full text-[#3C0A3B] font-bold text-sm tracking-wider uppercase shadow-md transition-transform active:scale-95"
            >
              <span>Order Now</span>
              <ArrowRight size={16} />
            </a>
            
            <a
              href="/products"
              onClick={handleExploreClick}
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-full border border-[#DDB743] text-[#DDB743] font-bold text-sm tracking-wider uppercase hover:bg-[#DDB743] hover:text-[#3C0A3B] transition-all duration-300 active:scale-95"
            >
              Explore Products
            </a>
          </div>
        </div>

        {/* Right Column: Premium Sweet Box Showcase Image */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <div className="relative p-2 rounded-3xl border border-[#DDB743]/20 bg-[#3C0A3B]/40 backdrop-blur-sm shadow-2xl max-w-md w-full overflow-hidden gold-glow-hover">
            {/* Inner Border Frame */}
            <div className="border border-[#DDB743]/30 rounded-2xl overflow-hidden aspect-square bg-[#3C0A3B]/80 relative group">
              <img
                src="/sweet_box.png"
                alt="Sri Manjunatha Sweets Luxury Purple and Gold Assorted Box containing Mysore Pak and Kaju Katli"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              {/* Overlay sheen highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#3C0A3B]/40 via-transparent to-transparent opacity-60"></div>
            </div>
            
            {/* Small decorative corner graphics */}
            <div className="absolute top-4 left-4 w-3 h-3 border-t-2 border-l-2 border-[#DDB743]"></div>
            <div className="absolute top-4 right-4 w-3 h-3 border-t-2 border-r-2 border-[#DDB743]"></div>
            <div className="absolute bottom-4 left-4 w-3 h-3 border-b-2 border-l-2 border-[#DDB743]"></div>
            <div className="absolute bottom-4 right-4 w-3 h-3 border-b-2 border-r-2 border-[#DDB743]"></div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
