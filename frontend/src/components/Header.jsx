import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { cartUtils } from '../data/mock';

const Header = ({ onCartClick }) => {
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    updateCartCount();
    window.addEventListener('cartUpdated', updateCartCount);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const updateCartCount = () => {
    setCartCount(cartUtils.getCartCount());
  };

  const handleScroll = () => {
    setIsScrolled(window.scrollY > 20);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="relative">
              <div className="text-3xl font-bold text-white tracking-tighter">
                GRIPPY<span className="text-racing-yellow">GRID</span>
              </div>
              <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-racing-yellow"></div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('products')} className="nav-link">PRODUCTS</button>
            <button onClick={() => scrollToSection('why')} className="nav-link">WHY US</button>
            <button onClick={() => scrollToSection('dna')} className="nav-link">DNA</button>
            <button onClick={() => scrollToSection('community')} className="nav-link">COMMUNITY</button>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={onCartClick}
              className="relative p-2 text-white hover:text-racing-yellow transition-colors duration-200"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-racing-yellow text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white hover:text-racing-yellow transition-colors duration-200"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-asphalt-gray">
          <nav className="flex flex-col px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('products')} className="mobile-nav-link">PRODUCTS</button>
            <button onClick={() => scrollToSection('why')} className="mobile-nav-link">WHY US</button>
            <button onClick={() => scrollToSection('dna')} className="mobile-nav-link">DNA</button>
            <button onClick={() => scrollToSection('community')} className="mobile-nav-link">COMMUNITY</button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
