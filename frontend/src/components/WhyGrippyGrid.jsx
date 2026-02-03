import React from 'react';
import { Grip, Shield, Flag, Zap } from 'lucide-react';
import { whyGrippyGrid } from '../data/mock';

const iconMap = {
  Grip: Grip,
  Shield: Shield,
  Flag: Flag,
  Zap: Zap
};

const WhyGrippyGrid = () => {
  return (
    <section id="why" className="py-20 bg-asphalt-gray relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid-pattern"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-racing-yellow font-bold tracking-widest text-sm uppercase">Performance Features</span>
          </div>
          <h2 className="section-title mb-6">
            WHY<br />
            <span className="text-racing-yellow">GRIPPYGRID?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Not just another phone case. We bring racing technology to your pocket.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyGrippyGrid.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <div 
                key={index}
                className="feature-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="feature-icon-wrapper mb-6">
                  <Icon className="feature-icon" size={32} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Accent Line */}
                <div className="feature-accent"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 pt-12 border-t border-racing-yellow/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="stat-item">
              <div className="text-4xl md:text-5xl font-bold text-racing-yellow mb-2">5,000+</div>
              <div className="text-gray-400 uppercase tracking-wide text-sm">Happy Racers</div>
            </div>
            <div className="stat-item">
              <div className="text-4xl md:text-5xl font-bold text-racing-yellow mb-2">12ft</div>
              <div className="text-gray-400 uppercase tracking-wide text-sm">Drop Protection</div>
            </div>
            <div className="stat-item">
              <div className="text-4xl md:text-5xl font-bold text-racing-yellow mb-2">4.9★</div>
              <div className="text-gray-400 uppercase tracking-wide text-sm">Average Rating</div>
            </div>
            <div className="stat-item">
              <div className="text-4xl md:text-5xl font-bold text-racing-yellow mb-2">100%</div>
              <div className="text-gray-400 uppercase tracking-wide text-sm">MagSafe Ready</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyGrippyGrid;
