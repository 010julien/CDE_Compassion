import React, { useState } from 'react';
import { 
  MessageSquare, Users, Calendar, FileText, Heart, 
  Plus, Search, Filter, Bookmark, Share2, ThumbsUp,
  MessageCircle, Eye, Clock, Tag, ArrowRight, Lightbulb,
  Globe, Target, Award, TrendingUp, MapPin
} from 'lucide-react';
import { Link } from 'react-router-dom';
import MotionWrapper, { HoverCard } from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { useAuth } from '../contexts/AuthContext';
import ChatRoom from '../components/Chat/ChatRoom';

const Community = () => {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('discussions');
  const [searchQuery, setSearchQuery] = useState('');

  // Données simulées pour l'espace collaboratif
  const discussions = [
    {
      id: 1,
      title: 'Nouvelle initiative d\'alphabétisation numérique',
      author: 'Marie Kouassi',
      authorRole: 'Gestionnaire Centre Lomé',
      avatar: '/api/placeholder/40/40',
      category: 'Éducation',
      replies: 12,
      likes: 24,
      views: 156,
      lastActivity: '2h',
      excerpt: 'Je propose de lancer un programme d\'alphabétisation numérique pour les adultes. Qui serait intéressé pour collaborer ?',
      tags: ['éducation', 'numérique', 'collaboration']
    },
    {
      id: 2,
      title: 'Partage de ressources pour projets de santé',
      author: 'Dr. Amina Koffi',
      authorRole: 'Directrice Centre Principal',
      avatar: '/api/placeholder/40/40',
      category: 'Santé',
      replies: 8,
      likes: 18,
      views: 89,
      lastActivity: '4h',
      excerpt: 'J\'ai compilé une liste de ressources médicales gratuites. Comment pouvons-nous les partager efficacement ?',
      tags: ['santé', 'ressources', 'partage']
    },
    {
      id: 3,
      title: 'Coordination inter-centres pour projet d\'eau',
      author: 'Fatima Ouattara',
      authorRole: 'Coordinatrice Kara',
      avatar: '/api/placeholder/40/40',
      category: 'Infrastructure',
      replies: 15,
      likes: 31,
      views: 203,
      lastActivity: '6h',
      excerpt: 'Recherche partenaires pour un projet de puits d\'eau dans plusieurs régions. Budget partagé possible.',
      tags: ['eau', 'infrastructure', 'partenariat']
    }
  ];

  const events = [
    {
      id: 1,
      title: 'Webinaire: Gestion de projets communautaires',
      date: '2024-04-15',
      time: '14:00',
      type: 'En ligne',
      participants: 45,
      organizer: 'TG-0810 Formation',
      description: 'Formation gratuite sur les meilleures pratiques de gestion de projets.'
    },
    {
      id: 2,
      title: 'Rencontre inter-centres Région Maritime',
      date: '2024-04-20',
      time: '09:00',
      type: 'Présentiel - Lomé',
      participants: 23,
      organizer: 'Centre Principal Lomé',
      description: 'Échange d\'expériences et planification de collaborations.'
    }
  ];

  const resources = [
    {
      id: 1,
      title: 'Guide de rédaction de projets',
      type: 'PDF',
      size: '2.3 MB',
      downloads: 156,
      author: 'Équipe TG-0810',
      category: 'Formation'
    },
    {
      id: 2,
      title: 'Modèles de budget projet',
      type: 'Excel',
      size: '1.1 MB',
      downloads: 89,
      author: 'Service Financier',
      category: 'Outils'
    },
    {
      id: 3,
      title: 'Checklist évaluation d\'impact',
      type: 'PDF',
      size: '856 KB',
      downloads: 67,
      author: 'Département Suivi',
      category: 'Évaluation'
    }
  ];

  const ideas = [
    {
      id: 1,
      title: 'Application mobile pour suivi des bénéficiaires',
      author: 'Jean-Baptiste Mensah',
      votes: 34,
      status: 'En discussion',
      category: 'Technologie',
      description: 'Développer une app pour faciliter le suivi des bénéficiaires de nos programmes.'
    },
    {
      id: 2,
      title: 'Programme d\'échange entre centres',
      author: 'Kofi Asante',
      votes: 28,
      status: 'Planification',
      category: 'Collaboration',
      description: 'Organiser des échanges de personnel entre centres pour partager les expertises.'
    }
  ];

  const tabs = [
    { id: 'discussions', label: 'Discussions', icon: MessageSquare, count: discussions.length },
    { id: 'chat', label: 'Chat', icon: MessageCircle, count: 0 },
    { id: 'events', label: 'Événements', icon: Calendar, count: events.length },
    { id: 'resources', label: 'Ressources', icon: FileText, count: resources.length },
    { id: 'ideas', label: 'Idées', icon: Lightbulb, count: ideas.length }
  ];

  const getCategoryColor = (category) => {
    const colors = {
      'Éducation': 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
      'Santé': 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
      'Infrastructure': 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400',
      'Technologie': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400',
      'Collaboration': 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400'
    };
    return colors[category] || 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-400';
  };

  return (
    <>
      <SEO 
        title="Espace Collaboratif"
        description="Rejoignez notre communauté pour échanger, collaborer et partager des idées pour améliorer l'impact de nos actions."
        keywords="communauté, collaboration, forum, échange, projets"
      />
      
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 ">
        {/* Hero Section */}
        <section className="gradient-primary py-16">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="text-center text-white max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
                  <Users className="w-4 h-4" />
                  <span className="text-sm font-medium">Espace Collaboratif</span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold mb-6 font-heading">
                  Construisons ensemble
                  <span className="block text-gradient-secondary">un avenir meilleur</span>
                </h1>
                <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed">
                  Rejoignez notre communauté pour échanger des idées, collaborer sur des projets 
                  et partager vos expériences avec d'autres acteurs du changement.
                </p>
                {!isAuthenticated && (
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="btn-secondary btn-lg">
                      <Users className="w-5 h-5" />
                      Rejoindre la communauté
                    </button>
                    <Link to="/about" className="btn-accent btn-lg">
                      <ArrowRight className="w-5 h-5" />
                      En savoir plus
                    </Link>
                  </div>
                )}
              </div>
            </MotionWrapper>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white dark:bg-neutral-800">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 gradient-primary rounded-2xl flex items-center justify-center">
                    <MessageSquare className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">150+</div>
                  <div className="text-neutral-600 dark:text-neutral-400">Discussions</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">85</div>
                  <div className="text-neutral-600 dark:text-neutral-400">Membres actifs</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <Lightbulb className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">42</div>
                  <div className="text-neutral-600 dark:text-neutral-400">Idées partagées</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">28</div>
                  <div className="text-neutral-600 dark:text-neutral-400">Projets collaboratifs</div>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="container">
            {/* Search and Actions */}
            <MotionWrapper animation="fade-in-up">
              <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center mb-8">
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Rechercher dans la communauté..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="btn-secondary">
                    <Filter className="w-4 h-4" />
                    Filtrer
                  </button>
                  {isAuthenticated && (
                    <button className="btn-primary">
                      <Plus className="w-4 h-4" />
                      Nouvelle discussion
                    </button>
                  )}
                </div>
              </div>
            </MotionWrapper>

            {/* Tabs */}
            <MotionWrapper animation="fade-in-up" delay={100}>
              <div className="flex flex-wrap gap-2 mb-8 border-b border-neutral-200 dark:border-neutral-700">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-3 rounded-t-xl font-medium transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border-b-2 border-primary-600 dark:border-primary-400'
                          : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.label}</span>
                      <span className="bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400 text-xs px-2 py-1 rounded-full">
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </MotionWrapper>

            {/* Content based on active tab */}
            <div className="space-y-6">
              {/* Chat Tab */}
              {activeTab === 'chat' && (
                <MotionWrapper animation="fade-in-up">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <ChatRoom roomId="general" title="Chat général de la communauté" />
                    </div>
                    <div className="space-y-4">
                      <div className="card p-6">
                        <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Règles de convivialité</h3>
                        <ul className="text-sm text-neutral-600 dark:text-neutral-300 list-disc pl-5 space-y-1">
                          <li>Respect et bienveillance envers tous.</li>
                          <li>Pas de spams ni de contenus offensants.</li>
                          <li>Restez sur des sujets liés à la communauté.</li>
                        </ul>
                      </div>
                      <div className="card p-6">
                        <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">Conseils</h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-300">Identifiez-vous pour personnaliser votre expérience de chat.</p>
                      </div>
                    </div>
                  </div>
                </MotionWrapper>
              )}
              {/* Discussions Tab */}
              {activeTab === 'discussions' && (
                <div className="space-y-4">
                  {discussions.map((discussion, index) => (
                    <MotionWrapper key={discussion.id} animation="fade-in-up" delay={index * 100}>
                      <HoverCard className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
                        <div className="flex items-start gap-4">
                          <img
                            src={discussion.avatar}
                            alt={discussion.author}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-1">
                                  {discussion.title}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                                  <span>{discussion.author}</span>
                                  <span>•</span>
                                  <span>{discussion.authorRole}</span>
                                  <span>•</span>
                                  <span>{discussion.lastActivity}</span>
                                </div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(discussion.category)}`}>
                                {discussion.category}
                              </span>
                            </div>
                            <p className="text-neutral-700 dark:text-neutral-300 mb-4">
                              {discussion.excerpt}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                                <div className="flex items-center gap-1">
                                  <ThumbsUp className="w-4 h-4" />
                                  <span>{discussion.likes}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <MessageCircle className="w-4 h-4" />
                                  <span>{discussion.replies}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Eye className="w-4 h-4" />
                                  <span>{discussion.views}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {discussion.tags.map((tag, tagIndex) => (
                                  <span
                                    key={tagIndex}
                                    className="px-2 py-1 bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400 text-xs rounded-full"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </HoverCard>
                    </MotionWrapper>
                  ))}
                </div>
              )}

              {/* Events Tab */}
              {activeTab === 'events' && (
                <div className="grid md:grid-cols-2 gap-6">
                  {events.map((event, index) => (
                    <MotionWrapper key={event.id} animation="fade-in-up" delay={index * 100}>
                      <HoverCard className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                              {event.title}
                            </h3>
                            <div className="space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
                              <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                <span>{event.date} à {event.time}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{event.type}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                <span>{event.participants} participants</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-neutral-700 dark:text-neutral-300 mb-4">
                          {event.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-neutral-600 dark:text-neutral-400">
                            Organisé par {event.organizer}
                          </span>
                          <button className="btn-primary btn-sm">
                            Participer
                          </button>
                        </div>
                      </HoverCard>
                    </MotionWrapper>
                  ))}
                </div>
              )}

              {/* Resources Tab */}
              {activeTab === 'resources' && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {resources.map((resource, index) => (
                    <MotionWrapper key={resource.id} animation="fade-in-up" delay={index * 100}>
                      <HoverCard className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                            <FileText className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                              {resource.title}
                            </h3>
                            <div className="space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
                              <div>Type: {resource.type} • {resource.size}</div>
                              <div>Par {resource.author}</div>
                              <div>{resource.downloads} téléchargements</div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(resource.category)}`}>
                            {resource.category}
                          </span>
                          <button className="btn-primary btn-sm">
                            Télécharger
                          </button>
                        </div>
                      </HoverCard>
                    </MotionWrapper>
                  ))}
                </div>
              )}

              {/* Ideas Tab */}
              {activeTab === 'ideas' && (
                <div className="space-y-4">
                  {ideas.map((idea, index) => (
                    <MotionWrapper key={idea.id} animation="fade-in-up" delay={index * 100}>
                      <HoverCard className="bg-white dark:bg-neutral-800 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-700">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                            <Lightbulb className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-1">
                                  {idea.title}
                                </h3>
                                <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                                  <span>Proposé par {idea.author}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(idea.category)}`}>
                                  {idea.category}
                                </span>
                                <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400 text-xs font-medium rounded-full">
                                  {idea.status}
                                </span>
                              </div>
                            </div>
                            <p className="text-neutral-700 dark:text-neutral-300 mb-4">
                              {idea.description}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <button className="flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                                  <ThumbsUp className="w-4 h-4" />
                                  <span>{idea.votes}</span>
                                </button>
                                <button className="flex items-center gap-1 text-neutral-600 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300">
                                  <Share2 className="w-4 h-4" />
                                  Partager
                                </button>
                              </div>
                              <button className="btn-secondary btn-sm">
                                Contribuer
                              </button>
                            </div>
                          </div>
                        </div>
                      </HoverCard>
                    </MotionWrapper>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        {!isAuthenticated && (
          <section className="py-16 gradient-primary">
            <div className="container text-center">
              <MotionWrapper animation="fade-in-up">
                <div className="max-w-3xl mx-auto text-white">
                  <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-heading">
                    Rejoignez notre communauté
                  </h2>
                  <p className="text-xl mb-8 opacity-90">
                    Connectez-vous avec d'autres acteurs du changement et participez 
                    à la construction d'un avenir meilleur pour notre communauté.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="btn-secondary btn-lg">
                      <Users className="w-5 h-5" />
                      S'inscrire maintenant
                    </button>
                    <Link to="/contact" className="btn-accent btn-lg">
                      <MessageSquare className="w-5 h-5" />
                      Nous contacter
                    </Link>
                  </div>
                </div>
              </MotionWrapper>
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default Community;
