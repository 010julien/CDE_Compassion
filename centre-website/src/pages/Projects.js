import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Calendar, MapPin, Users, Target, 
  TrendingUp, Heart, Clock, CheckCircle, AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/UI/HeroSection';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { useCenters } from '../contexts/CentersContext';
import { useAuth } from '../contexts/AuthContext';
import ProjectAuthModal from '../components/Auth/ProjectAuthModal';

const Projects = () => {
  const { projects, centers, loading, searchProjects } = useCenters();
  const { isAuthenticated, user, USER_TYPES } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCenter, setSelectedCenter] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [sortBy, setSortBy] = useState('recent');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleNewProjectClick = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
    } else {
      // Si l'utilisateur est connecté, vérifier ses permissions
      if (user.type === USER_TYPES.CENTER_MANAGER || user.type === USER_TYPES.ADMIN) {
        window.location.href = '/submit-project';
      } else {
        setShowAuthModal(true);
      }
    }
  };

  // Catégories de projets
  const categories = [
    { id: 'all', name: 'Tous les projets', icon: Target },
    { id: 'education', name: 'Éducation', icon: Target },
    { id: 'health', name: 'Santé', icon: Heart },
    { id: 'infrastructure', name: 'Infrastructure', icon: Target },
    { id: 'professional', name: 'Formation professionnelle', icon: Users },
    { id: 'social', name: 'Développement social', icon: Users }
  ];

  const statusOptions = [
    { id: 'all', name: 'Tous les statuts', color: 'neutral' },
    { id: 'active', name: 'En cours', color: 'green' },
    { id: 'completed', name: 'Terminés', color: 'blue' },
    { id: 'pending', name: 'En attente', color: 'yellow' }
  ];

  const sortOptions = [
    { id: 'recent', name: 'Plus récents' },
    { id: 'funding', name: 'Financement (croissant)' },
    { id: 'beneficiaries', name: 'Bénéficiaires (décroissant)' },
    { id: 'alphabetical', name: 'Alphabétique' }
  ];

  useEffect(() => {
    let results = searchProjects(searchQuery, {
      centerId: selectedCenter !== 'all' ? selectedCenter : null,
      category: selectedCategory !== 'all' ? selectedCategory : null,
      status: selectedStatus !== 'all' ? selectedStatus : null
    });

    // Tri des résultats
    switch (sortBy) {
      case 'funding':
        results = results.sort((a, b) => (a.raisedAmount / a.targetAmount) - (b.raisedAmount / b.targetAmount));
        break;
      case 'beneficiaries':
        results = results.sort((a, b) => b.beneficiaries - a.beneficiaries);
        break;
      case 'alphabetical':
        results = results.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default: // recent
        results = results.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
    }

    setFilteredProjects(results);
  }, [projects, searchQuery, selectedCategory, selectedStatus, selectedCenter, sortBy, searchProjects]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
      case 'active':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
      default:
        return 'bg-neutral-100 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return CheckCircle;
      case 'active':
        return TrendingUp;
      case 'pending':
        return AlertCircle;
      default:
        return Clock;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'completed':
        return 'Terminé';
      case 'active':
        return 'En cours';
      case 'pending':
        return 'En attente';
      default:
        return status;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const calculateProgress = (raised, target) => {
    return Math.min((raised / target) * 100, 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600 dark:text-neutral-400">Chargement des projets...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Nos Projets"
        description="Découvrez tous les projets portés par le réseau TG-0810. Éducation, santé, infrastructure, formation professionnelle - ensemble pour un impact durable."
        keywords="projets, éducation, santé, infrastructure, formation, développement, Togo"
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          subtitle="Impact Collectif"
          title="Nos Projets"
          description="Découvrez les initiatives concrètes qui transforment les communautés à travers tout le Togo."
          size="medium"
        >
          <button onClick={handleNewProjectClick} className="btn-primary btn-lg group">
            <Target className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Proposer un projet</span>
          </button>
          <Link to="/centers" className="btn-secondary btn-lg group">
            <span>Voir les centres</span>
            <MapPin className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </HeroSection>

        {/* Filtres et Recherche */}
        <section className="section-sm bg-white dark:bg-neutral-800">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="space-y-6">
                {/* Barre de recherche */}
                <div className="relative max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Rechercher un projet par titre, description ou tag..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 border border-neutral-300 dark:border-neutral-600 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white text-lg"
                  />
                </div>

                {/* Filtres */}
                <div className="grid md:grid-cols-4 gap-4">
                  {/* Catégorie */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Catégorie
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                    >
                      {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Statut */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Statut
                    </label>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                    >
                      {statusOptions.map((status) => (
                        <option key={status.id} value={status.id}>
                          {status.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Centre */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Centre
                    </label>
                    <select
                      value={selectedCenter}
                      onChange={(e) => setSelectedCenter(e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                    >
                      <option value="all">Tous les centres</option>
                      {centers.map((center) => (
                        <option key={center.id} value={center.id}>
                          {center.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Tri */}
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Trier par
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-4 py-3 border border-neutral-300 dark:border-neutral-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
                    >
                      {sortOptions.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Résultats */}
                <div className="flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-400">
                  <span>
                    {filteredProjects.length} projet{filteredProjects.length !== 1 ? 's' : ''} trouvé{filteredProjects.length !== 1 ? 's' : ''}
                  </span>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedStatus('all');
                      setSelectedCenter('all');
                      setSortBy('recent');
                    }}
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </section>

        {/* Liste des projets */}
        <section className="section bg-neutral-50 dark:bg-neutral-900">
          <div className="container">
            {filteredProjects.length === 0 ? (
              <MotionWrapper animation="fade-in-up">
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-neutral-100 dark:bg-neutral-700 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="w-12 h-12 text-neutral-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                    Aucun projet trouvé
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 max-w-md mx-auto">
                    Essayez de modifier vos critères de recherche ou de sélectionner d'autres filtres.
                  </p>
                </div>
              </MotionWrapper>
            ) : (
              <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredProjects.map((project, index) => {
                  const StatusIcon = getStatusIcon(project.status);
                  const progress = calculateProgress(project.raisedAmount, project.targetAmount);
                  
                  return (
                    <MotionWrapper key={project.id} animation="fade-in-up" delay={index * 100}>
                      <div className="card card-hover h-full overflow-hidden">
                        {/* Image du projet */}
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-4 left-4">
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                              <StatusIcon className="w-3 h-3" />
                              {getStatusLabel(project.status)}
                            </span>
                          </div>
                          <div className="absolute top-4 right-4">
                            <span className="bg-white/90 text-neutral-800 px-3 py-1 rounded-full text-sm font-medium">
                              {project.category}
                            </span>
                          </div>
                        </div>

                        {/* Contenu */}
                        <div className="p-6">
                          <div className="mb-3">
                            <Link
                              to={`/centers/${centers.find(c => c.id === project.centerId)?.slug}`}
                              className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
                            >
                              {project.centerName}
                            </Link>
                          </div>

                          <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 font-heading line-clamp-2">
                            {project.title}
                          </h3>
                          
                          <p className="text-neutral-600 dark:text-neutral-300 mb-4 line-clamp-2">
                            {project.description}
                          </p>

                          {/* Informations du projet */}
                          <div className="space-y-2 mb-4 text-sm text-neutral-600 dark:text-neutral-400">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 flex-shrink-0" />
                              <span>{project.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 flex-shrink-0" />
                              <span>{project.beneficiaries} bénéficiaires</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 flex-shrink-0" />
                              <span>
                                {new Date(project.startDate).toLocaleDateString('fr-FR', {
                                  year: 'numeric',
                                  month: 'short'
                                })}
                              </span>
                            </div>
                          </div>

                          {/* Barre de progression du financement */}
                          <div className="mb-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span className="text-neutral-600 dark:text-neutral-400">Financement</span>
                              <span className="font-medium text-neutral-900 dark:text-white">
                                {progress.toFixed(0)}%
                              </span>
                            </div>
                            <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${progress}%` }}
                              ></div>
                            </div>
                            <div className="flex items-center justify-between text-sm mt-2">
                              <span className="text-primary-600 dark:text-primary-400 font-medium">
                                {formatCurrency(project.raisedAmount)}
                              </span>
                              <span className="text-neutral-500 dark:text-neutral-400">
                                sur {formatCurrency(project.targetAmount)}
                              </span>
                            </div>
                          </div>

                          {/* Tags */}
                          <div className="mb-6">
                            <div className="flex flex-wrap gap-2">
                              {project.tags?.slice(0, 3).map((tag, idx) => (
                                <span
                                  key={idx}
                                  className="bg-accent-100 dark:bg-accent-900/30 text-accent-700 dark:text-accent-300 px-2 py-1 rounded-full text-xs font-medium"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-3">
                            <Link
                              to={`/projects/${project.slug}`}
                              className="btn-primary btn-sm flex-1 group"
                            >
                              <span>Découvrir</span>
                              <Target className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                            </Link>
                            {project.status === 'active' && (
                              <Link
                                to="/donate"
                                className="btn-accent btn-sm group"
                              >
                                <Heart className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </MotionWrapper>
                  );
                })}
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
                  Vous avez un projet ?
                </h2>
                <p className="text-xl mb-8 opacity-90 leading-relaxed">
                  Rejoignez notre réseau et donnez vie à vos idées pour transformer votre communauté. 
                  Nous vous accompagnons de la conception à la réalisation.
                </p>
              </div>
            </MotionWrapper>
            
            <MotionWrapper animation="fade-in-up" delay={200}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={handleNewProjectClick} className="btn-accent btn-lg group">
                  <Target className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Soumettre un projet</span>
                </button>
                <Link to="/contact" className="btn-secondary btn-lg group">
                  <span>Nous contacter</span>
                  <Users className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </MotionWrapper>
          </div>
        </section>
      </div>

      {/* Modal d'authentification */}
      <ProjectAuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        redirectTo="/submit-project"
      />
    </>
  );
};

export default Projects;
