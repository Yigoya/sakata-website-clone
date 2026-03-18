import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Social */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-bold text-green-600 tracking-wide">SAKATA</span>
              <p className="text-xs text-gray-500 tracking-widest">PASSION in Seed</p>
            </div>
            <div className="flex gap-3 mt-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Information */}
          <div>
            <h3 className="text-pink-600 text-sm font-medium mb-1">Company</h3>
            <h4 className="text-lg font-bold text-gray-900 mb-4">Information</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-600 hover:text-green-600 text-sm">About Us</Link></li>
              <li><Link to="/vegetable-seed" className="text-gray-600 hover:text-green-600 text-sm">Vegetable Seed</Link></li>
              <li><Link to="/flower-seed" className="text-gray-600 hover:text-green-600 text-sm">Flower Seed</Link></li>
              <li><Link to="/growing-info" className="text-gray-600 hover:text-green-600 text-sm">Growing Info</Link></li>
              <li><Link to="/news" className="text-gray-600 hover:text-green-600 text-sm">News</Link></li>
            </ul>
          </div>

          {/* Legal Information */}
          <div>
            <h3 className="text-pink-600 text-sm font-medium mb-1">Legal</h3>
            <h4 className="text-lg font-bold text-gray-900 mb-4">Information</h4>
            <ul className="space-y-2">
              <li><Link to="/terms" className="text-gray-600 hover:text-green-600 text-sm">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="text-gray-600 hover:text-green-600 text-sm">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="text-gray-600 hover:text-green-600 text-sm">Cookie Policy</Link></li>
            </ul>
          </div>

          {/* Contact / Distributor */}
          <div className="bg-pink-600 rounded-2xl p-6 text-white">
            <p className="text-sm mb-1">Contact us or find a</p>
            <h4 className="text-2xl font-bold mb-4">Distributor</h4>
            <Link
              to="/contact"
              className="inline-block px-8 py-3 border-2 border-white rounded-full text-white font-medium hover:bg-white hover:text-pink-600 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-gray-500 text-sm">
            &copy; Copyright {new Date().getFullYear()} Sakata Seed Southern Africa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
