import React, { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const CTASection = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Welcome to the Grid! Check your inbox.');
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1742744652734-d5ec6598b5da"
          alt="Racing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Racing Flag Divider */}
        <div className="flex items-center justify-center mb-8">
          <div className="h-1 w-20 bg-racing-yellow"></div>
          <div className="h-1 w-20 bg-white mx-2"></div>
          <div className="h-1 w-20 bg-racing-yellow"></div>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          READY TO<br />
          <span className="text-racing-yellow">JOIN THE GRID?</span>
        </h2>

        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Get exclusive access to new releases, racing content, and special offers. 
          First 1,000 subscribers get <span className="text-racing-yellow font-bold">15% OFF</span>.
        </p>

        {/* Email Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-12">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="newsletter-input"
              />
            </div>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="racing-cta group whitespace-nowrap"
            >
              <span className="relative z-10 flex items-center justify-center">
                {isSubmitting ? 'JOINING...' : 'JOIN NOW'}
                <ArrowRight size={18} className="ml-2" />
              </span>
              <div className="racing-cta-bg"></div>
            </button>
          </div>
        </form>

        {/* Trust Indicators */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-400">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-racing-yellow rounded-full mr-2"></div>
            Free Shipping on Orders $50+
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-racing-yellow rounded-full mr-2"></div>
            30-Day Money Back Guarantee
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-racing-yellow rounded-full mr-2"></div>
            Lifetime Warranty
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
