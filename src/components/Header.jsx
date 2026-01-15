import React from "react";
import { Menu, X } from "lucide-react";

const Header = ({ companyInfo, isMenuOpen, setIsMenuOpen, activeSection, scrollToSection }) => {
  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'collections', label: 'Collections' },
    { id: 'savoir-faire', label: 'Savoir-Faire' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold text-gray-900">
                {companyInfo.name}
              </h1>
              <p className="text-sm text-gray-600 font-light">
                {companyInfo.tagline}
              </p>
            </div>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-light transition-colors duration-300 ${
                  activeSection === item.id 
                    ? 'text-purple-600' 
                    : 'text-gray-700 hover:text-purple-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-light hover:shadow-lg transition-all duration-300"
            >
              Prendre Rendez-vous
            </button>
          </nav>

          {/* Menu Mobile Toggle */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-200/50">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left text-lg font-light py-2 transition-colors ${
                    activeSection === item.id 
                      ? 'text-purple-600' 
                      : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-full font-light mt-4"
              >
                Prendre Rendez-vous
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;