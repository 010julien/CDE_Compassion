import React, { useState } from 'react';
import { BookOpen, Stethoscope, Users, Briefcase, Filter, Calendar, MapPin, ArrowRight, Target, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/UI/HeroSection';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';

const Activities = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'Toutes les activités', icon: Filter },
    { id: 'education', name: 'Éducation', icon: BookOpen },
    { id: 'health', name: 'Santé', icon: Stethoscope },
    { id: 'social', name: 'Développement Social', icon: Users },
    { id: 'professional', name: 'Formation Professionnelle', icon: Briefcase },
  ];

  const projects = [
    {
      id: 1,
      title: 'Programme d\'Alphabétisation Adulte',
      category: 'education',
      description: 'Formation en lecture et écriture pour 50 adultes de la communauté locale.',
      image: '/api/placeholder/400/300',
      date: 'Janvier 2024',
      location: 'Centre Communautaire',
      status: 'En cours',
      beneficiaries: 50,
      details: 'Ce programme vise à réduire l\'analphabétisme dans notre communauté en offrant des cours gratuits aux adultes qui n\'ont pas eu la chance d\'apprendre à lire et écrire.',
      results: ['45 participants actifs', '80% de taux de réussite', '30 certificats délivrés']
    },
    {
      id: 2,
      title: 'Campagne de Vaccination',
      category: 'health',
      description: 'Campagne de vaccination gratuite pour les enfants de 0 à 5 ans.',
      image: '/api/placeholder/400/300',
      date: 'Mars 2024',
      location: 'Villages environnants',
      status: 'Terminé',
      beneficiaries: 200,
      details: 'En partenariat avec le ministère de la santé, nous avons organisé une campagne de vaccination pour protéger les enfants contre les maladies évitables.',
      results: ['200 enfants vaccinés', '5 villages couverts', '100% de couverture vaccinale']
    },
    {
      id: 3,
      title: 'Construction de Puits',
      category: 'social',
      description: 'Construction de 3 puits d\'eau potable dans les villages ruraux.',
      image: '/api/placeholder/400/300',
      date: 'Février 2024',
      location: 'Villages ruraux',
      status: 'Terminé',
      beneficiaries: 300,
      details: 'Projet d\'accès à l\'eau potable pour améliorer les conditions de vie et réduire les maladies hydriques.',
      results: ['3 puits construits', '300 personnes bénéficiaires', 'Réduction de 70% des maladies hydriques']
    },
    {
      id: 4,
      title: 'Formation en Couture',
      category: 'professional',
      description: 'Formation professionnelle en couture pour 30 jeunes femmes.',
      image: '/api/placeholder/400/300',
      date: 'Avril 2024',
      location: 'Centre de Formation',
      status: 'En cours',
      beneficiaries: 30,
      details: 'Programme de formation de 6 mois en couture moderne avec remise d\'équipements pour favoriser l\'entrepreneuriat féminin.',
      results: ['30 femmes en formation', '20 machines à coudre fournies', '15 micro-entreprises créées']
    },
    {
      id: 5,
      title: 'Sensibilisation VIH/SIDA',
      category: 'health',
      description: 'Campagne de sensibilisation et de dépistage gratuit du VIH/SIDA.',
      image: '/api/placeholder/400/300',
      date: 'Mai 2024',
      location: 'Centres de santé',
      status: 'Planifié',
      beneficiaries: 150,
      details: 'Campagne de sensibilisation avec dépistage gratuit et confidentiel pour lutter contre la propagation du VIH/SIDA.',
      results: ['Campagne à venir', 'Objectif: 150 dépistages', 'Sensibilisation prévue']
    },
    {
      id: 6,
      title: 'Bibliothèque Mobile',
      category: 'education',
      description: 'Service de bibliothèque mobile pour les écoles rurales.',
      image: '/api/placeholder/400/300',
      date: 'Juin 2024',
      location: 'Écoles rurales',
      status: 'En cours',
      beneficiaries: 400,
      details: 'Initiative pour améliorer l\'accès aux livres et ressources éducatives dans les zones rurales éloignées.',
      results: ['8 écoles visitées', '400 élèves touchés', '1000 livres distribués']
    },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Terminé':
        return 'bg-green-100 text-green-800';
      case 'En cours':
        return 'bg-blue-100 text-blue-800';
      case 'Planifié':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      <SEO 
        title="Nos Activités"
        description="Découvrez les projets et initiatives du TG-0810 Centre d'Aide Communautaire pour créer un impact positif dans notre communauté."
        keywords="activités, projets, éducation, santé, développement social, formation professionnelle"
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          subtitle="Nos Projets"
          title="Nos Activités"
          description="Découvrez les projets et initiatives que nous menons pour créer un impact positif dans notre communauté."
          size="medium"
        >
          <Link to="/contact" className="btn-primary btn-lg group">
            <Target className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Participer</span>
          </Link>
          <Link to="/about" className="btn-secondary btn-lg group">
            <span>Notre mission</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </HeroSection>

        {/* Filter Section */}
        <section className="section-sm bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="text-center mb-12">
                <h2 className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">
                  Filtrer par Catégorie
                </h2>
                <p className="text-neutral-600 dark:text-neutral-300">
                  Explorez nos différents domaines d'intervention
                </p>
              </div>
            </MotionWrapper>
            
            <MotionWrapper animation="fade-in-up" delay={200}>
              <div className="flex flex-wrap justify-center gap-4">
                {categories.map((category, index) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveFilter(category.id)}
                      className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
                        activeFilter === category.id
                          ? 'bg-primary-600 text-white shadow-soft'
                          : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-600'
                      }`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </MotionWrapper>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section bg-neutral-50 dark:bg-neutral-900">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                  Nos Projets en Action
                </h2>
                <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
                  Découvrez les initiatives concrètes qui transforment notre communauté
                </p>
              </div>
            </MotionWrapper>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <MotionWrapper key={project.id} animation="fade-in-up" delay={index * 100}>
                  <div className="card card-hover overflow-hidden h-full">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 font-heading">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-2" />
                      {project.date}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="w-4 h-4 mr-2" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="w-4 h-4 mr-2" />
                      {project.beneficiaries} bénéficiaires
                    </div>
                  </div>

                    <button className="w-full btn-primary text-sm">
                      Voir les détails
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        </section>

      {/* Impact Summary */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 font-heading">
              Impact Global de Nos Activités
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ensemble, nos projets créent un impact significatif et durable dans la communauté.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">450+</div>
              <div className="text-gray-600">Personnes formées</div>
            </div>
            
            <div className="text-center animate-slide-up animation-delay-200">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Stethoscope className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">350+</div>
              <div className="text-gray-600">Soins prodigués</div>
            </div>
            
            <div className="text-center animate-slide-up animation-delay-400">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">600+</div>
              <div className="text-gray-600">Vies améliorées</div>
            </div>
            
            <div className="text-center animate-slide-up animation-delay-600">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">45+</div>
              <div className="text-gray-600">Emplois créés</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial from beneficiary */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="card p-8 lg:p-12">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              <blockquote className="text-xl lg:text-2xl text-gray-700 italic mb-6 leading-relaxed">
                "Grâce au programme d'alphabétisation, j'ai pu apprendre à lire et écrire. 
                Aujourd'hui, je peux aider mes enfants avec leurs devoirs et même gérer 
                un petit commerce. Cette formation a changé ma vie."
              </blockquote>
              <div className="flex items-center justify-center space-x-4">
                <img 
                  src="/api/placeholder/60/60" 
                  alt="Marie Kouassi"
                  className="w-12 h-12 rounded-full"
                />
                <div className="text-left">
                  <div className="font-semibold text-gray-900">Marie Kouassi</div>
                  <div className="text-sm text-gray-600">Bénéficiaire du programme d'alphabétisation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Call to Action */}
        <section className="section gradient-primary">
          <div className="container text-center">
            <MotionWrapper animation="fade-in-up">
              <div className="max-w-4xl mx-auto text-white">
                <h2 className="text-3xl lg:text-5xl font-bold mb-6 font-heading">
                  Participez à Nos Projets
                </h2>
                <p className="text-xl mb-8 opacity-90 leading-relaxed">
                  Votre soutien nous permet de continuer et d'étendre nos activités. 
                  Rejoignez-nous dans notre mission pour un impact encore plus grand.
                </p>
              </div>
            </MotionWrapper>
            
            <MotionWrapper animation="fade-in-up" delay={200}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/donate" className="btn-accent btn-lg group">
                  <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Soutenir nos projets</span>
                </Link>
                <Link to="/contact" className="btn-secondary btn-lg group">
                  <span>Devenir bénévole</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            </MotionWrapper>
          </div>
        </section>
      </div>
    </>
  );
};

export default Activities;
