import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Leaf } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <Leaf className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">SAKATA</span>
                <p className="text-xs text-gray-400 tracking-widest">PASSION in Seed</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Global leader in producing top-quality seeds with scientific excellence and expert support.
            </p>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-pink-600 hover:to-rose-600 transition-all transform hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-700 rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-red-600 hover:to-rose-600 transition-all transform hover:scale-110">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-green-600 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>About Us</Link></li>
              <li><Link to="/vegetable-seed" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-green-600 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>Vegetable Seeds</Link></li>
              <li><Link to="/flower-seed" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-green-600 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>Flower Seeds</Link></li>
              <li><Link to="/growing-info" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-green-600 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>Growing Info</Link></li>
              <li><Link to="/news" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-green-600 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>News & Events</Link></li>
              <li><Link to="/careers" className="text-gray-400 hover:text-green-400 text-sm transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 bg-green-600 rounded-full group-hover:w-2 group-hover:h-2 transition-all"></span>Careers</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>123 Seed Street, Agricultural District, Johannesburg, South Africa</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                <a href="tel:+27123456789" className="hover:text-green-400 transition-colors">+27 12 345 6789</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0" />
                <a href="mailto:info@sakata.co.za" className="hover:text-green-400 transition-colors">info@sakata.co.za</a>
              </li>
            </ul>
          </div>

          {/* CTA Box */}
          <div className="bg-gradient-to-br from-pink-600 to-rose-600 rounded-2xl p-6 shadow-2xl">
            <h4 className="text-xl font-bold mb-2">Find a Distributor</h4>
            <p className="text-pink-100 text-sm mb-6">
              Connect with our network of trusted distributors
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-white text-pink-600 rounded-xl font-semibold hover:bg-gray-100 transition-all shadow-lg transform hover:scale-105"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Sakata Seed Southern Africa. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/terms" className="text-gray-400 hover:text-green-400 text-sm transition-colors">Terms</Link>
              <Link to="/privacy" className="text-gray-400 hover:text-green-400 text-sm transition-colors">Privacy</Link>
              <Link to="/cookies" className="text-gray-400 hover:text-green-400 text-sm transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
