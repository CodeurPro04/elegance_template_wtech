import React from "react";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";

const Footer = ({ companyInfo, scrollToSection }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              <div>
                <div className="text-xl font-serif font-light">{companyInfo.name}</div>
                <div className="text-gray-400 text-sm font-light">{companyInfo.tagline}</div>
              </div>
            </div>
            <p className="text-gray-400 font-light mb-6 max-w-md">
              Depuis plus de 25 ans, nous créons des pièces d'exception où l'artisanat 
              rencontre l'innovation pour offrir une expérience sensorielle unique.
            </p>
            <div className="flex space-x-4">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif font-light mb-4">Navigation</h3>
            <ul className="space-y-2 text-gray-400 font-light">
              {['accueil', 'collections', 'savoir-faire', 'contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => scrollToSection(item)}
                    className="hover:text-white transition-colors capitalize"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-light mb-4">Contact</h3>
            <div className="space-y-3 text-gray-400 font-light">
              <div className="flex items-center space-x-2">
                <Phone size={16} />
                <span>{companyInfo.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} />
                <span>{companyInfo.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} />
                <span>{companyInfo.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 font-light">
          <p>&copy; 2025 {companyInfo.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;