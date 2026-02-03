import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1699393990394-9b5e12e4cc2d"
          alt="Racing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Speed Lines Decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="speed-line" style={{ top: '20%', animationDelay: '0s' }}></div>
        <div className="speed-line" style={{ top: '40%', animationDelay: '0.3s' }}></div>
        <div className="speed-line" style={{ top: '60%', animationDelay: '0.6s' }}></div>
        <div className="speed-line" style={{ top: '80%', animationDelay: '0.9s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Racing Flag Accent */}
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-1 h-12 bg-racing-yellow"></div>
            <span className="text-racing-yellow font-bold tracking-widest text-sm">MOTORSPORT PROTECTION</span>
          </div>

          {/* Main Heading */}
          <h1 className="hero-title mb-6">
            GRIP IT.<br />
            FLIP IT.<br />
            <span className="text-racing-yellow">RACE IT.</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light tracking-wide">
            Premium phone cases inspired by <span className="text-white font-semibold">F1 & MotoGP</span> racing culture.
            <br />Built for speed. Designed for grip. Made for winners.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={scrollToProducts} className="racing-cta group">
              <span className="relative z-10">SHOP THE GRID</span>
              <div className="racing-cta-bg"></div>
            </button>
            <button onClick={() => document.getElementById('dna')?.scrollIntoView({ behavior: 'smooth' })} 
                    className="secondary-cta">
              DISCOVER DNA
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-racing-yellow/30">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-racing-yellow mb-1">100%</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">MagSafe</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-racing-yellow mb-1">12FT</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Drop Tested</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-racing-yellow mb-1">24/7</div>
              <div className="text-sm text-gray-400 uppercase tracking-wide">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <ChevronDown className="text-racing-yellow" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
