import React from "react";
import { Clock, Quote } from "lucide-react";
import RatingStars from "./RatingStars";

const SavoirFaire = ({ savoirFaire, testimonials }) => {
  return (
    <section id="savoir-faire" className="py-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
            Notre <span className="italic">Savoir-Faire</span>
          </h1>
          <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
            Un processus artisanal où chaque étape est une promesse d'excellence
          </p>
        </div>

        {/* Processus */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-serif font-light text-gray-900 mb-8">
              L'Excellence en 4 Étapes
            </h2>
            <div className="space-y-8">
              {savoirFaire.map((step, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-purple-600 font-light mb-1">Étape {step.step}</div>
                    <h3 className="text-xl font-serif font-light text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 font-light mb-3 leading-relaxed">{step.description}</p>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Clock size={14} />
                      <span>{step.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chiffres clés */}
          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h3 className="text-2xl font-serif font-light text-gray-900 mb-8 text-center">
              Notre Héritage
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-light text-purple-600 mb-2">25+</div>
                <div className="text-gray-600 font-light">Années d'Expertise</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-purple-600 mb-2">500+</div>
                <div className="text-gray-600 font-light">Créations Uniques</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-purple-600 mb-2">98%</div>
                <div className="text-gray-600 font-light">Clients Satisfaits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-purple-600 mb-2">15</div>
                <div className="text-gray-600 font-light">Artisans Experts</div>
              </div>
            </div>
          </div>
        </div>

        {/* Témoignages */}
        <div>
          <h2 className="text-3xl font-serif font-light text-gray-900 mb-12 text-center">
            Ils Nous Font <span className="italic">Confiance</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="flex mb-4">
                  <RatingStars rating={testimonial.rating} />
                </div>
                <Quote size={24} className="text-purple-200 mb-4" />
                <p className="text-gray-600 font-light mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-serif font-light text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500 font-light">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SavoirFaire;