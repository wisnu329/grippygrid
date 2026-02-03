import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-asphalt-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-3xl font-bold text-white tracking-tighter mb-4">
              GRIPPY<span className="text-racing-yellow">GRID</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Premium phone cases inspired by F1 & MotoGP racing culture. 
              Built for speed. Designed for grip. Made for winners.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="footer-social-icon">
                <Facebook size={20} />
              </a>
              <a href="#" className="footer-social-icon">
                <Twitter size={20} />
              </a>
              <a href="#" className="footer-social-icon">
                <Instagram size={20} />
              </a>
              <a href="#" className="footer-social-icon">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide">QUICK LINKS</h4>
            <ul className="space-y-2">
              <li><a href="#products" className="footer-link">Products</a></li>
              <li><a href="#why" className="footer-link">Why Us</a></li>
              <li><a href="#dna" className="footer-link">Brand DNA</a></li>
              <li><a href="#community" className="footer-link">Community</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4 tracking-wide">SUPPORT</h4>
            <ul className="space-y-2">
              <li><a href="#" className="footer-link">Contact Us</a></li>
              <li><a href="#" className="footer-link">Shipping Info</a></li>
              <li><a href="#" className="footer-link">Returns</a></li>
              <li><a href="#" className="footer-link">Warranty</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-asphalt-gray pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © {currentYear} GrippyGrid. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
            <a href="#" className="footer-link">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
