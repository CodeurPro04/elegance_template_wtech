import React, { useState } from "react";
import {
  ArrowLeft,
  Heart,
  Share2,
  ShoppingBag,
  Star,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

const CollectionDetail = ({ collection, onBack, companyInfo }) => {
  const [isLiked, setIsLiked] = useState(false);

  // Données simulées pour les produits de la collection
  const products = [
    {
      id: 1,
      name: "Robe Soirée Émeraude",
      price: 1250,
      description: "Robe longue en soie naturelle avec broderies artisanales",
      image: "👗",
      inStock: true,
      rating: 4.9,
      reviews: 47,
    },
    {
      id: 2,
      name: "Collier Diamant Étoilé",
      price: 3200,
      description: "Collier en or blanc sertie de diamants VS1",
      image: "💎",
      inStock: true,
      rating: 5.0,
      reviews: 23,
    },
    {
      id: 3,
      name: "Service à Thé Impérial",
      price: 2800,
      description: "Service complet en porcelaine de Limoges et cristal",
      image: "🍵",
      inStock: false,
      rating: 4.8,
      reviews: 18,
    },
  ];

  const features = [
    { icon: "🎨", text: "Design exclusif et unique" },
    { icon: "🛠️", text: "Fait main par nos artisans" },
    { icon: "💎", text: "Matériaux de première qualité" },
    { icon: "📦", text: "Livraison personnalisée" },
    { icon: "🔒", text: "Certificat d'authenticité" },
    { icon: "🎁", text: "Emballage cadeau premium" },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50/30 flex flex-col">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors group"
            >
              <ArrowLeft
                size={20}
                className="group-hover:-translate-x-1 transition-transform"
              />
              <span className="font-light">Retour aux collections</span>
            </button>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-2 rounded-full transition-all duration-300 ${
                  isLiked
                    ? "bg-red-50 text-red-500"
                    : "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500"
                }`}
              >
                <Heart size={20} className={isLiked ? "fill-current" : ""} />
              </button>
              <button className="p-2 bg-gray-100 text-gray-600 rounded-full hover:bg-purple-50 hover:text-purple-600 transition-all duration-300">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* En-tête de la collection */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-light mb-4">
              <span>Collection</span>
              <span>•</span>
              <span>{collection.category}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-light text-gray-900 mb-4">
              {collection.name}
            </h1>
            <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
              {collection.description}
            </p>
          </div>

          {/* Statistiques de la collection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-light text-purple-600 mb-2">
                {collection.items}
              </div>
              <div className="text-gray-600 font-light">Pièces uniques</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-light text-purple-600 mb-2">
                4.9
              </div>
              <div className="text-gray-600 font-light">Note moyenne</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-light text-purple-600 mb-2">
                98%
              </div>
              <div className="text-gray-600 font-light">Clients satisfaits</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-light text-purple-600 mb-2">
                24h
              </div>
              <div className="text-gray-600 font-light">Livraison express</div>
            </div>
          </div>

          {/* Produits phares */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-serif font-light text-gray-900">
                Pièces <span className="italic">Phares</span>
              </h2>
              {/* Voir tout 
              <div className="flex items-center space-x-2 text-purple-600 font-light">
                <span>Voir tout</span>
                <ArrowRight size={16} />
              </div> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group"
                >
                  <div className="relative h-80 bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
                    <div className="text-6xl transform group-hover:scale-110 transition-transform duration-500">
                      {product.image}
                    </div>
                    {!product.inStock && (
                      <div className="absolute top-4 left-4 bg-gray-500 text-white px-3 py-1 rounded-full text-sm font-light">
                        Rupture de stock
                      </div>
                    )}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-purple-600 hover:text-white transition-all duration-300">
                        <ShoppingBag size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-serif font-light text-gray-900">
                        {product.name}
                      </h3>
                      <div className="text-lg font-light text-purple-600">
                        {product.price.toLocaleString()} €
                      </div>
                    </div>

                    <p className="text-gray-600 font-light mb-4 text-sm leading-relaxed">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {renderStars(product.rating)}
                        </div>
                        <span className="text-sm text-gray-500">
                          ({product.reviews})
                        </span>
                      </div>
                      <div
                        className={`text-xs px-2 py-1 rounded-full ${
                          product.inStock
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {product.inStock ? "En stock" : "Rupture"}
                      </div>
                    </div>

                    <button
                      className={`w-full py-3 rounded-2xl font-light transition-all duration-300 flex items-center justify-center space-x-2 ${
                        product.inStock
                          ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-xl"
                          : "bg-gray-200 text-gray-500 cursor-not-allowed"
                      }`}
                      disabled={!product.inStock}
                    >
                      <ShoppingBag size={18} />
                      <span>
                        {product.inStock
                          ? "Ajouter au panier"
                          : "Rupture de stock"}
                      </span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features de la collection */}
          <div className="bg-white rounded-3xl p-8 md:p-12 mb-16">
            <h2 className="text-3xl font-serif font-light text-gray-900 mb-8 text-center">
              L'Excellence dans <span className="italic">chaque détail</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-purple-50/50 transition-all duration-300 group"
                >
                  <div className="text-2xl transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <span className="text-gray-700 font-light">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Final */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-center text-white mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-light mb-4">
              Prêt à découvrir l'excellence ?
            </h2>
            <p className="text-purple-100 font-light mb-8 max-w-2xl mx-auto text-lg">
              Prenez rendez-vous avec notre conseiller personnel pour une
              expérience shopping exclusive et sur mesure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-4 rounded-2xl font-light hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-2">
                <ShoppingBag size={20} />
                <span>Prendre rendez-vous</span>
              </button>
              <button className="border border-white/30 text-white px-8 py-4 rounded-2xl font-light hover:bg-white/10 transition-all duration-300">
                Demander le catalogue
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">L</span>
                </div>
                <div>
                  <div className="text-xl font-serif font-light">
                    {companyInfo.name}
                  </div>
                  <div className="text-gray-400 text-sm font-light">
                    {companyInfo.tagline}
                  </div>
                </div>
              </div>
              <p className="text-gray-400 font-light mb-6 max-w-md">
                Depuis plus de 25 ans, nous créons des pièces d'exception où
                l'artisanat rencontre l'innovation pour offrir une expérience
                sensorielle unique.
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
                {["accueil", "collections", "savoir-faire", "contact"].map(
                  (item) => (
                    <li key={item}>
                      <button
                        onClick={onBack}
                        className="hover:text-white transition-colors capitalize"
                      >
                        {item}
                      </button>
                    </li>
                  )
                )}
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
    </div>
  );
};

export default CollectionDetail;
