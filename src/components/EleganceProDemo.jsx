import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import Collections from "./Collections";
import SavoirFaire from "./SavoirFaire";
import Contact from "./Contact";
import CollectionDetail from "./CollectionDetail";
import { companyInfo } from "../data/companyInfo";
import { collections } from "../data/collections";
import { savoirFaire } from "../data/savoirFaire";
import { testimonials } from "../data/testimonials";
import { features } from "../data/features";

const EleganceProDemo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");
  const [selectedCollection, setSelectedCollection] = useState(null);

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleCollectionSelect = (collection) => {
    setSelectedCollection(collection);
  };

  const handleBackToCollections = () => {
    setSelectedCollection(null);
    setActiveSection("collections");
  };

  // Si une collection est sélectionnée, afficher la page détaillée
  if (selectedCollection) {
    return (
      <CollectionDetail 
        collection={selectedCollection} 
        onBack={handleBackToCollections}
        companyInfo={companyInfo}
      />
    );
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'accueil':
        return <Home features={features} scrollToSection={scrollToSection} />;
      case 'collections':
        return (
          <Collections 
            collections={collections} 
            scrollToSection={scrollToSection}
            onCollectionSelect={handleCollectionSelect}
          />
        );
      case 'savoir-faire':
        return <SavoirFaire savoirFaire={savoirFaire} testimonials={testimonials} />;
      case 'contact':
        return <Contact companyInfo={companyInfo} />;
      default:
        return <Home features={features} scrollToSection={scrollToSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header 
        companyInfo={companyInfo}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />
      
      <main>
        {renderSection()}
      </main>

      <Footer companyInfo={companyInfo} scrollToSection={scrollToSection} />
    </div>
  );
};

export default EleganceProDemo;