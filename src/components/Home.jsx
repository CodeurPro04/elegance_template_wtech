import React from "react";
import { ChevronRight, Play } from "lucide-react";

const Home = ({ features, scrollToSection }) => {
  return (
    <>
      {/* Hero Section */}
      <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-6xl md:text-8xl font-serif font-light text-gray-900 mb-6 tracking-tight">
            L'Art de <span className="italic">l'Élégance</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto font-light">
            Découvrez un univers où le raffinement rencontre l'excellence,
            créant des expériences uniques et mémorables.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollToSection('collections')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-light hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
            >
              <span>Explorer la Collection</span>
              <ChevronRight size={20} />
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full font-light hover:border-purple-600 hover:text-purple-600 transition-all duration-300 flex items-center space-x-2">
              <Play size={20} />
              <span>Voir la Vidéo</span>
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
              Notre <span className="italic">Signature</span>
            </h2>
            <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
              Une approche unique qui définit notre excellence et notre
              engagement envers la perfection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group text-center p-8 hover:transform hover:scale-105 transition-all duration-500"
              >
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-serif font-light text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;