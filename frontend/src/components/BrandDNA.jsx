import React from 'react';
import { logoElements } from '../data/mock';

const BrandDNA = () => {
  return (
    <section id="dna" className="py-20 bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1699393990401-d05c1bca53f1"
          alt="Racing"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-racing-yellow font-bold tracking-widest text-sm uppercase">Brand Story</span>
          </div>
          <h2 className="section-title mb-6">
            RACING<br />
            <span className="text-racing-yellow">DNA</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-12">
            Born from motorsport passion. Every element of our brand tells a racing story.
          </p>
        </div>

        {/* Logo Philosophy */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">THE LOGO STORY</h3>
            <p className="text-gray-400">Four elements. One powerful identity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {logoElements.map((element, index) => (
              <div 
                key={index}
                className="dna-card"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="mb-6">
                  <div className="text-6xl font-bold text-racing-yellow/20 mb-2">
                    0{index + 1}
                  </div>
                  <div className="text-sm text-racing-yellow font-bold tracking-widest uppercase">
                    {element.element}
                  </div>
                </div>
                
                <h4 className="text-xl font-bold text-white mb-3 tracking-wide">
                  {element.meaning}
                </h4>
                
                <p className="text-gray-400 leading-relaxed">
                  {element.description}
                </p>

                <div className="dna-accent"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Brand Values */}
        <div className="bg-asphalt-gray p-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-racing-yellow"></div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">OUR MISSION</h3>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                To bring the thrill, precision, and performance of motorsport to everyday life. 
                Every GrippyGrid case is a tribute to racing culture—designed for those who live fast, 
                grip hard, and never settle.
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-16 h-1 bg-racing-yellow"></div>
                <span className="text-racing-yellow font-bold tracking-wider">SPEED • STYLE • PROTECTION</span>
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white mb-6">RACING HERITAGE</h3>
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                Inspired by F1 steering wheels, MotoGP handlebars, and pit crew precision. 
                We study racing grip technology and translate it into phone protection that performs 
                under pressure.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black p-4">
                  <div className="text-3xl font-bold text-racing-yellow mb-1">F1</div>
                  <div className="text-sm text-gray-400">INSPIRED</div>
                </div>
                <div className="bg-black p-4">
                  <div className="text-3xl font-bold text-racing-yellow mb-1">MOTO</div>
                  <div className="text-sm text-gray-400">GP STYLE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandDNA;
