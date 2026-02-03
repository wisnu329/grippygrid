import React from 'react';
import { Star } from 'lucide-react';
import { communityImages, testimonials } from '../data/mock';

const Community = () => {
  return (
    <section id="community" className="py-20 bg-asphalt-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="text-racing-yellow font-bold tracking-widest text-sm uppercase">Join The Grid</span>
          </div>
          <h2 className="section-title mb-6">
            RACING<br />
            <span className="text-racing-yellow">COMMUNITY</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            More than customers—we're a crew. Share your racing moments with #GrippyGrid
          </p>
        </div>

        {/* Community Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {communityImages.map((image, index) => (
            <div 
              key={index}
              className="community-image-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img 
                src={image}
                alt={`Community ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="community-overlay">
                <div className="text-racing-yellow font-bold text-lg">#GRIPPYGRID</div>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-12">
            WHAT RACERS SAY
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="testimonial-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Stars */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-racing-yellow fill-current" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="border-t border-racing-yellow/20 pt-4">
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social CTA */}
        <div className="bg-black p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="checkered-pattern"></div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              SHOW US YOUR <span className="text-racing-yellow">RACING STYLE</span>
            </h3>
            <p className="text-gray-400 mb-8 text-lg">
              Tag us @grippygrid on Instagram for a chance to be featured
            </p>
            <button className="racing-cta group">
              <span className="relative z-10">FOLLOW ON INSTAGRAM</span>
              <div className="racing-cta-bg"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;
