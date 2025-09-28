import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, Phone, Mail, Globe, Users, Target, Calendar, 
  Heart, Award, TrendingUp, ArrowLeft, ExternalLink,
  Facebook, Twitter, Instagram, ChevronLeft, ChevronRight, MessageSquare
} from 'lucide-react';
import HeroSection from '../components/UI/HeroSection';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { useCenters } from '../contexts/CentersContext';
import ChatRoom from '../components/Chat/ChatRoom';

const CenterDetail = () => {
  const { slug } = useParams();
  const { getCenterBySlug, getProjectsByCenter, loading } = useCenters();
  const [center, setCenter] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const centerData = getCenterBySlug(slug);
    if (centerData) {
      setCenter(centerData);
      const centerProjects = getProjectsByCenter(centerData.id);
      setProjects(centerProjects);
    }
  }, [slug, getCenterBySlug, getProjectsByCenter]);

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

  const nextImage = () => {
    if (center?.gallery) {
      setActiveImageIndex((prev) => 
        prev === center.gallery.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (center?.gallery) {
      setActiveImageIndex((prev) => 
        prev === 0 ? center.gallery.length - 1 : prev - 1
      );
    }
  };

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble', icon: Target },
    { id: 'projects', label: 'Projets', icon: Calendar },
    { id: 'team', label: 'Équipe', icon: Users },
    { id: 'messages', label: 'Messagerie', icon: MessageSquare },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600 dark:text-neutral-400">Chargement du centre...</p>
        </div>
      </div>
    );
  }

  if (!center) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Centre non trouvé
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">
            Le centre que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <Link to="/centers" className="btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux centres
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={center.name}
        description={center.description}
        keywords={`${center.name}, ${center.city}, ${center.region}, ${center.specialties.join(', ')}`}
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          subtitle={`${center.city}, ${center.region}`}
          title={center.name}
          description={center.description}
          backgroundImage={center.image}
          size="large"
        >
          <Link to="/contact" className="btn-primary btn-lg group">
            <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Soutenir ce centre</span>
          </Link>
          <Link to="/centers" className="btn-secondary btn-lg group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
            <span>Tous les centres</span>
          </Link>
        </HeroSection>

        {/* Navigation par onglets */}
        <section className="sticky top-20 z-40 bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
          <div className="container">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 font-medium transition-all duration-300 border-b-2 whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                        : 'border-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contenu des onglets */}
        <div className="section bg-white dark:bg-neutral-800">
          <div className="container">
            {/* Vue d'ensemble */}
            {activeTab === 'overview' && (
              <div className="space-y-12">
                {/* Statistiques */}
                <MotionWrapper animation="fade-in-up">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center p-6 bg-primary-50 dark:bg-primary-900/20 rounded-2xl">
                      <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                        {center.stats.beneficiaries}
                      </div>
                      <div className="text-neutral-600 dark:text-neutral-300 font-medium">Bénéficiaires</div>
                    </div>
                    <div className="text-center p-6 bg-secondary-50 dark:bg-secondary-900/20 rounded-2xl">
                      <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
                        {center.stats.projects}
                      </div>
                      <div className="text-neutral-600 dark:text-neutral-300 font-medium">Projets</div>
                    </div>
                    <div className="text-center p-6 bg-accent-50 dark:bg-accent-900/20 rounded-2xl">
                      <div className="text-3xl font-bold text-accent-600 dark:text-accent-400 mb-2">
                        {center.stats.volunteers}
                      </div>
                      <div className="text-neutral-600 dark:text-neutral-300 font-medium">Bénévoles</div>
                    </div>
                    <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded-2xl">
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                        {(center.stats.donations / 1000).toFixed(0)}k
                      </div>
                      <div className="text-neutral-600 dark:text-neutral-300 font-medium">XOF collectés</div>
                    </div>
                  </div>
                </MotionWrapper>

                {/* Description détaillée et galerie */}
                <div className="grid lg:grid-cols-2 gap-12">
                  <MotionWrapper animation="fade-in-left">
                    <div>
                      <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                        À propos du centre
                      </h2>
                      <div className="prose prose-neutral dark:prose-invert max-w-none">
                        <p className="text-lg leading-relaxed mb-6">
                          {center.description}
                        </p>
                        <p className="leading-relaxed mb-6">
                          Établi en {center.established}, le {center.name} s'est imposé comme un acteur majeur 
                          du développement communautaire dans la région {center.region}. Notre approche 
                          participative et notre connaissance approfondie du terrain nous permettent 
                          d'adapter nos interventions aux besoins spécifiques de chaque communauté.
                        </p>
                      </div>

                      {/* Spécialités */}
                      <div className="mb-8">
                        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
                          Domaines d'intervention
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          {center.specialties.map((specialty, index) => (
                            <span
                              key={index}
                              className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full font-medium"
                            >
                              {specialty}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </MotionWrapper>

                  <MotionWrapper animation="fade-in-right">
                    <div>
                      <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                        Galerie photos
                      </h2>
                      {center.gallery && center.gallery.length > 0 && (
                        <div className="relative">
                          <div className="aspect-video rounded-2xl overflow-hidden">
                            <img
                              src={center.gallery[activeImageIndex]}
                              alt={`${center.name} - Image ${activeImageIndex + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          {center.gallery.length > 1 && (
                            <>
                              <button
                                onClick={prevImage}
                                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>
                              <button
                                onClick={nextImage}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors duration-200"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </button>
                              
                              <div className="flex justify-center mt-4 gap-2">
                                {center.gallery.map((_, index) => (
                                  <button
                                    key={index}
                                    onClick={() => setActiveImageIndex(index)}
                                    className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                                      index === activeImageIndex
                                        ? 'bg-primary-600'
                                        : 'bg-neutral-300 dark:bg-neutral-600'
                                    }`}
                                  />
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  </MotionWrapper>
                </div>
              </div>
            )}

            {/* Projets */}
            {activeTab === 'projects' && (
              <MotionWrapper animation="fade-in-up">
                <div>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">
                      Projets du centre
                    </h2>
                    <p className="text-xl text-neutral-600 dark:text-neutral-300">
                      Découvrez les initiatives portées par {center.name}
                    </p>
                  </div>

                  {projects.length === 0 ? (
                    <div className="text-center py-16">
                      <Calendar className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2">
                        Aucun projet pour le moment
                      </h3>
                      <p className="text-neutral-600 dark:text-neutral-300">
                        Ce centre prépare de nouveaux projets. Revenez bientôt !
                      </p>
                    </div>
                  ) : (
                    <div className="grid md:grid-cols-2 gap-8">
                      {projects.map((project, index) => (
                        <div key={project.id} className="card card-hover">
                          <div className="relative h-48 overflow-hidden rounded-t-2xl">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 left-4">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                project.status === 'active' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {project.status === 'active' ? 'En cours' : 'Terminé'}
                              </span>
                            </div>
                          </div>
                          
                          <div className="p-6">
                            <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                              {project.title}
                            </h3>
                            <p className="text-neutral-600 dark:text-neutral-300 mb-4 line-clamp-2">
                              {project.description}
                            </p>
                            
                            <div className="flex items-center justify-between mb-4">
                              <div className="text-sm text-neutral-500 dark:text-neutral-400">
                                <Users className="w-4 h-4 inline mr-1" />
                                {project.beneficiaries} bénéficiaires
                              </div>
                              <div className="text-sm font-medium text-primary-600 dark:text-primary-400">
                                {((project.raisedAmount / project.targetAmount) * 100).toFixed(0)}% financé
                              </div>
                            </div>
                            
                            <Link
                              to={`/projects/${project.slug}`}
                              className="btn-primary btn-sm w-full group"
                            >
                              <span>Voir le projet</span>
                              <ExternalLink className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </MotionWrapper>
            )}

            {/* Messagerie */}
            {activeTab === 'messages' && (
              <MotionWrapper animation="fade-in-up">
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2 font-heading">
                      Messagerie avec {center.name}
                    </h2>
                    <p className="text-neutral-600 dark:text-neutral-300">
                      Discutez directement avec l'équipe du centre pour toute question ou coordination.
                    </p>
                  </div>
                  <ChatRoom roomId={`center_${center.id}`} title={`Chat - ${center.name}`} />
                </div>
              </MotionWrapper>
            )}

            {/* Équipe */}
            {activeTab === 'team' && (
              <MotionWrapper animation="fade-in-up">
                <div>
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">
                      Notre équipe
                    </h2>
                    <p className="text-xl text-neutral-600 dark:text-neutral-300">
                      Les personnes dévouées qui font vivre {center.name}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {center.staff.map((member, index) => (
                      <div key={member.id} className="text-center">
                        <div className="relative w-32 h-32 mx-auto mb-4">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover rounded-full"
                          />
                        </div>
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">
                          {member.name}
                        </h3>
                        <p className="text-primary-600 dark:text-primary-400 font-medium mb-3">
                          {member.role}
                        </p>
                        <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          {member.bio}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </MotionWrapper>
            )}

            {/* Contact */}
            {activeTab === 'contact' && (
              <MotionWrapper animation="fade-in-up">
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">
                      Contactez {center.name}
                    </h2>
                    <p className="text-xl text-neutral-600 dark:text-neutral-300">
                      Nous sommes à votre écoute pour toute question ou collaboration
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Informations de contact */}
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Adresse</h3>
                          <p className="text-neutral-600 dark:text-neutral-300">{center.address}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Phone className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Téléphone</h3>
                          <a
                            href={`tel:${center.phone}`}
                            className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                          >
                            {center.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Mail className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Email</h3>
                          <a
                            href={`mailto:${center.email}`}
                            className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                          >
                            {center.email}
                          </a>
                        </div>
                      </div>

                      {center.website && (
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Globe className="w-6 h-6 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Site web</h3>
                            <a
                              href={center.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                            >
                              Visiter le site
                            </a>
                          </div>
                        </div>
                      )}

                      {/* Réseaux sociaux */}
                      {center.socialMedia && Object.keys(center.socialMedia).length > 0 && (
                        <div>
                          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
                            Suivez-nous
                          </h3>
                          <div className="flex gap-3">
                            {Object.entries(center.socialMedia).map(([platform, url]) => {
                              const Icon = getSocialIcon(platform);
                              return (
                                <a
                                  key={platform}
                                  href={url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="w-10 h-10 flex items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                                >
                                  <Icon className="w-5 h-5" />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Carte ou formulaire de contact */}
                    <div className="bg-neutral-100 dark:bg-neutral-700 rounded-2xl p-8 text-center">
                      <MapPin className="w-16 h-16 text-neutral-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                        Localisation
                      </h3>
                      <p className="text-neutral-600 dark:text-neutral-300 mb-6">
                        Carte interactive disponible prochainement
                      </p>
                      <div className="text-sm text-neutral-500 dark:text-neutral-400">
                        Coordonnées: {center.coordinates.lat}, {center.coordinates.lng}
                      </div>
                    </div>
                  </div>
                </div>
              </MotionWrapper>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CenterDetail;
