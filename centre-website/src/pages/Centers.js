import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Users, Target, Calendar, Search, Filter, Globe, Facebook, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/UI/HeroSection';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { useCenters } from '../contexts/CentersContext';

const Centers = () => {
  const { centers, loading, searchCenters, getCentersByRegion } = useCenters();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [filteredCenters, setFilteredCenters] = useState([]);

  // Régions disponibles
  const regions = ['Maritime', 'Plateaux', 'Centrale', 'Kara', 'Savanes'];

  useEffect(() => {
    let results = centers;

    // Filtrer par recherche
    if (searchQuery) {
      results = searchCenters(searchQuery);
    }

    // Filtrer par région
    if (selectedRegion !== 'all') {
      results = results.filter(center => center.region === selectedRegion);
    }

    setFilteredCenters(results);
  }, [centers, searchQuery, selectedRegion, searchCenters]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleRegionChange = (region) => {
    setSelectedRegion(region);
  };

  const getSocialIcon = (platform) => {
    switch (platform) {
      case 'facebook':
        return Facebook;
      case 'twitter':
        return Twitter;
      case 'instagram':
        return Instagram;
      default:
        return Globe;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600 dark:text-neutral-400">Chargement des centres...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Nos Centres Partenaires"
        description="Découvrez tous les centres TG-0810 à travers le Togo. Chaque centre œuvre pour améliorer les conditions de vie de sa communauté locale."
        keywords="centres, partenaires, Togo, régions, communauté, développement local"
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          subtitle="Réseau National"
          title="Nos Centres Partenaires"
          description="Découvrez notre réseau de centres à travers le Togo, chacun adapté aux besoins spécifiques de sa région."
          size="medium"
        >
          <Link to="/contact" className="btn-primary btn-lg group">
            <Target className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Contacter-nous</span>
          </Link>
          <Link to="/projects" className="btn-secondary btn-lg group">
            <span>Voir les projets</span>
            <Calendar className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </HeroSection>

        {/* Filtres et Recherche */}
        <section className="section-sm bg-white dark:bg-neutral-800">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="max-w-4xl mx-auto">
                {/* Barre de recherche */}
                <div className="relative mb-8">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un centre par nom, ville ou spécialité..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pl-12 pr-4 py-4 border border-neutral-300 dark:border-neutral-600 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-lg"
                  />
                </div>

                {/* Filtres par région */}
                <div className="flex flex-wrap gap-3 justify-center">
                  <button
                    onClick={() => handleRegionChange('all')}
                    className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                      selectedRegion === 'all'
                        ? 'bg-primary-600 text-white shadow-soft'
                        : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
                    }`}
                  >
                    <Filter className="w-4 h-4 inline mr-2" />
                    Toutes les régions
                  </button>
                  {regions.map((region) => (
                    <button
                      key={region}
                      onClick={() => handleRegionChange(region)}
                      className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                        selectedRegion === region
                          ? 'bg-primary-600 text-white shadow-soft'
                          : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
                      }`}
                    >
                      {region}
                    </button>
                  ))}
                </div>
              </div>
            </MotionWrapper>
          </div>
        </section>

        {/* Statistiques globales */}
        <section className="section-sm bg-neutral-50 dark:bg-neutral-900">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {centers.length}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Centres actifs</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
                    {centers.reduce((total, center) => total + center.stats.beneficiaries, 0)}+
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Bénéficiaires</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent-600 dark:text-accent-400 mb-2">
                    {centers.reduce((total, center) => total + center.stats.projects, 0)}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Projets actifs</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">
                    {regions.length}
                  </div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Régions couvertes</div>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </section>

        {/* Liste des centres */}
        <section className="section bg-white dark:bg-neutral-800">
          <div className="container">
            {filteredCenters.length === 0 ? (
              <MotionWrapper animation="fade-in-up">
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-neutral-100 dark:bg-neutral-700 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-12 h-12 text-neutral-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                    Aucun centre trouvé
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 max-w-md mx-auto">
                    Essayez de modifier vos critères de recherche ou de sélectionner une autre région.
                  </p>
                </div>
              </MotionWrapper>
            ) : (
              <div className="grid lg:grid-cols-2 gap-8">
                {filteredCenters.map((center, index) => (
                  <MotionWrapper key={center.id} animation="fade-in-up" delay={index * 100}>
                    <div className="card card-hover h-full overflow-hidden">
                      {/* Image du centre */}
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={center.image}
                          alt={center.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {center.region}
                          </span>
                        </div>
                        <div className="absolute top-4 right-4">
                          <span className="bg-white/90 text-neutral-800 px-3 py-1 rounded-full text-sm font-medium">
                            Depuis {center.established}
                          </span>
                        </div>
                      </div>

                      {/* Contenu */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 font-heading">
                          {center.name}
                        </h3>
                        
                        <p className="text-neutral-600 dark:text-neutral-300 mb-4 line-clamp-2">
                          {center.description}
                        </p>

                        {/* Informations de contact */}
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                            <MapPin className="w-4 h-4 flex-shrink-0" />
                            <span>{center.city}, {center.region}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            <span>{center.phone}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-neutral-600 dark:text-neutral-400">
                            <Mail className="w-4 h-4 flex-shrink-0" />
                            <span>{center.email}</span>
                          </div>
                        </div>

                        {/* Spécialités */}
                        <div className="mb-4">
                          <div className="flex flex-wrap gap-2">
                            {center.specialties.slice(0, 3).map((specialty, idx) => (
                              <span
                                key={idx}
                                className="bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 px-3 py-1 rounded-full text-xs font-medium"
                              >
                                {specialty}
                              </span>
                            ))}
                            {center.specialties.length > 3 && (
                              <span className="text-neutral-500 dark:text-neutral-400 text-xs">
                                +{center.specialties.length - 3} autres
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Statistiques */}
                        <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-neutral-50 dark:bg-neutral-700 rounded-xl">
                          <div className="text-center">
                            <div className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              {center.stats.beneficiaries}
                            </div>
                            <div className="text-xs text-neutral-600 dark:text-neutral-400">Bénéficiaires</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-secondary-600 dark:text-secondary-400">
                              {center.stats.projects}
                            </div>
                            <div className="text-xs text-neutral-600 dark:text-neutral-400">Projets</div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between">
                          <Link
                            to={`/centers/${center.slug}`}
                            className="btn-primary btn-sm group"
                          >
                            <span>Découvrir</span>
                            <Target className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                          </Link>

                          {/* Réseaux sociaux */}
                          <div className="flex items-center gap-2">
                            {Object.entries(center.socialMedia || {}).map(([platform, url]) => {
                              const Icon = getSocialIcon(platform);
                              return (
                                <a
                                  key={platform}
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-8 h-8 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-600 text-neutral-600 dark:text-neutral-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                                >
                                  <Icon className="w-4 h-4" />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="section gradient-primary">
          <div className="container text-center">
            <MotionWrapper animation="fade-in-up">
              <div className="max-w-4xl mx-auto text-white">
                <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-heading">
                  Rejoignez Notre Réseau
                </h2>
                <p className="text-xl mb-8 opacity-90 leading-relaxed">
                  Vous souhaitez créer un centre TG-0810 dans votre région ? 
                  Contactez-nous pour découvrir comment rejoindre notre réseau de solidarité.
                </p>
              </div>
            </MotionWrapper>
            
            <MotionWrapper animation="fade-in-up" delay={200}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-accent btn-lg group">
                  <Users className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Créer un centre</span>
                </Link>
                <Link to="/about" className="btn-secondary btn-lg group">
                  <span>Notre mission</span>
                  <Target className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </MotionWrapper>
          </div>
        </section>
      </div>
    </>
  );
};

export default Centers;
