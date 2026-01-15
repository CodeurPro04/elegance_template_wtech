import React from "react";
import { ArrowRight } from "lucide-react";

const Collections = ({ collections, scrollToSection, onCollectionSelect }) => {
  return (
    <section id="collections" className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
            Nos <span className="italic">Collections</span>
          </h1>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            Découvrez l'excellence à travers nos créations exclusives
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {collections.map((collection) => (
            <div key={collection.id} className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
              <div className="relative h-80 bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
                <div className="text-8xl transform group-hover:scale-110 transition-transform duration-500">
                  {collection.image}
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-light text-gray-700">
                    {collection.items} pièces
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="text-sm text-purple-600 font-light mb-2">
                  {collection.category}
                </div>
                <h3 className="text-2xl font-serif font-light text-gray-900 mb-4">
                  {collection.name}
                </h3>
                <p className="text-gray-600 font-light mb-6 leading-relaxed">
                  {collection.description}
                </p>
                <button 
                  onClick={() => onCollectionSelect(collection)}
                  className="text-purple-600 font-light hover:text-purple-700 transition-colors flex items-center space-x-2 group"
                >
                  <span>Découvrir la collection</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-serif font-light text-gray-900 mb-4">
              Collection Sur Mesure
            </h3>
            <p className="text-gray-600 font-light mb-8 max-w-2xl mx-auto">
              Créons ensemble une pièce unique qui reflète votre personnalité et votre style
            </p>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-light hover:shadow-xl transition-all duration-300"
            >
              Demander une Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collections;