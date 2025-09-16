import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Home } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-700 to-blue-600 rounded-lg flex items-center justify-center">
                <Home className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold">Believe Properties</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Creating sustainable communities and helping families invest in their dream properties 
              across Pune with transparency, security, and excellence.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/believepropertiesllp" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors duration-300 flex items-center justify-center"
              >
                <span className="text-sm font-bold">f</span>
              </a>
              <a 
                href="https://www.instagram.com/believepropertiesllp/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-600 rounded-lg hover:bg-pink-500 transition-colors duration-300 flex items-center justify-center"
              >
                <span className="text-sm font-bold">@</span>
              </a>
              <a 
                href="https://www.linkedin.com/company/believe-properties/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-700 rounded-lg hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center"
              >
                <span className="text-sm font-bold">in</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Projects', path: '/projects' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <p className="text-gray-400 text-sm">
                  S.NO.262/3, Kirti Gate, Near Laxmi Chowk,<br />
                  Marunji, Maharashtra 411057
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <a href="tel:+917775027000" className="text-gray-400 hover:text-white transition-colors">
                  +91 77750 27000
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:marketing@believeproperties.in" className="text-gray-400 hover:text-white transition-colors">
                  marketing@believeproperties.in
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 Believe Properties. All rights reserved. 
            <span className="text-blue-400 hover:text-blue-300 cursor-pointer ml-1">
              powered by Tartaria Technologies
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;