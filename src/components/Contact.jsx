import React from "react";
import { Phone, Mail, MapPin, Calendar } from "lucide-react";

const Contact = ({ companyInfo }) => {
  return (
    <section id="contact" className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-6">
              Une <span className="italic">Rencontre</span> Exclusive
            </h1>
            <p className="text-xl text-gray-600 font-light mb-8 leading-relaxed">
              Discutons de votre projet dans l'intimité de notre showroom parisien. 
              Chaque collaboration commence par un échange personnalisé.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Phone size={24} className="text-white" />
                </div>
                <div>
                  <div className="font-serif font-light text-gray-900 text-lg">{companyInfo.phone}</div>
                  <div className="text-gray-600 font-light">Téléphone</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Mail size={24} className="text-white" />
                </div>
                <div>
                  <div className="font-serif font-light text-gray-900 text-lg">{companyInfo.email}</div>
                  <div className="text-gray-600 font-light">Email</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                  <MapPin size={24} className="text-white" />
                </div>
                <div>
                  <div className="font-serif font-light text-gray-900 text-lg">{companyInfo.address}</div>
                  <div className="text-gray-600 font-light">Showroom Parisien</div>
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div className="mt-8 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
              <h3 className="font-serif font-light text-gray-900 mb-4">Horaires de Visite</h3>
              <div className="space-y-2 text-gray-600 font-light">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span>10h - 18h</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span>11h - 17h</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span>Sur rendez-vous</span>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire de contact */}
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <h2 className="text-3xl font-serif font-light text-gray-900 mb-6">
              Prendre <span className="italic">Rendez-vous</span>
            </h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-light text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                    placeholder="Votre prénom"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-light text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                    placeholder="Votre nom"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  Email *
                </label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                  placeholder="votre@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  Téléphone
                </label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                  placeholder="+33 1 23 45 67 89"
                />
              </div>
              <div>
                <label className="block text-sm font-light text-gray-700 mb-2">
                  Votre Projet *
                </label>
                <textarea 
                  rows="6"
                  className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light resize-none"
                  placeholder="Décrivez-nous votre projet, vos inspirations et vos attentes..."
                  required
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-full font-light hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Calendar size={20} />
                <span>Demander un Rendez-vous</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;