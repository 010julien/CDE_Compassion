import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Users, Target, Heart, Calendar, Bell, 
  Plus, Edit, Eye, TrendingUp, Award, MapPin,
  DollarSign, Clock, CheckCircle, Activity, 
  Zap, Star, ArrowUpRight, ArrowDownRight,
  MessageSquare, Settings, Filter, Download
} from 'lucide-react';
import { Link } from 'react-router-dom';
import MotionWrapper, { HoverCard } from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { useAuth } from '../contexts/AuthContext';
import { useCenters } from '../contexts/CentersContext';
import ProjectAuthModal from '../components/Auth/ProjectAuthModal';

const Dashboard = () => {
  const { user, USER_TYPES, isAuthenticated } = useAuth();
  const { projects, centers, getProjectsByCenter } = useCenters();
  const [activeTab, setActiveTab] = useState('overview');
  const [userProjects, setUserProjects] = useState([]);
  const [userStats, setUserStats] = useState({});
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

  useEffect(() => {
    if (user) {
      let stats = {};
      let relatedProjects = [];

      switch (user.type) {
        case USER_TYPES.CENTER_MANAGER:
          relatedProjects = getProjectsByCenter(user.centerId);
          stats = {
            totalProjects: relatedProjects.length,
            activeProjects: relatedProjects.filter(p => p.status === 'active').length,
            totalRaised: relatedProjects.reduce((sum, p) => sum + p.raisedAmount, 0),
            totalBeneficiaries: relatedProjects.reduce((sum, p) => sum + p.beneficiaries, 0)
          };
          break;
        case USER_TYPES.ADMIN:
          stats = {
            totalCenters: centers.length,
            totalProjects: projects.length,
            activeProjects: projects.filter(p => p.status === 'active').length,
            totalRaised: projects.reduce((sum, p) => sum + p.raisedAmount, 0)
          };
          relatedProjects = projects;
          break;
        case USER_TYPES.DONOR:
          stats = {
            totalDonations: 5,
            totalDonated: 150000,
            projectsSupported: 3,
            impactScore: 85
          };
          relatedProjects = projects.slice(0, 3);
          break;
        case USER_TYPES.VOLUNTEER:
          stats = {
            eventsAttended: 12,
            hoursVolunteered: 48,
            projectsJoined: 4,
            badgesEarned: 3
          };
          relatedProjects = projects.slice(0, 4);
          break;
        default:
          stats = {};
          relatedProjects = [];
      }

      setUserStats(stats);
      setUserProjects(relatedProjects);
    }
  }, [user, projects, centers, getProjectsByCenter, USER_TYPES]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
            Accès restreint
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Vous devez être connecté pour accéder au tableau de bord.
          </p>
          <Link to="/" className="btn-primary">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Tableau de bord"
        description="Gérez vos projets, suivez votre impact et collaborez avec la communauté TG-0810."
        keywords="dashboard, projets, gestion, collaboration, impact"
      />
      
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
        {/* Header moderne mais compact */}
        <div className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 pt-20">
          <div className="container py-6">
            <MotionWrapper animation="fade-in-up">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {getGreeting()}, {user.name} !
                  </h1>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                    {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="relative p-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors">
                    <Bell className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                  </button>
                  <button className="p-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors">
                    <Settings className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                  </button>
                  <button onClick={handleNewProjectClick} className="btn-primary btn-sm">
                    <Plus className="w-4 h-4" />
                    <span>Nouveau projet</span>
                  </button>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="container py-6">
          {/* Statistiques compactes */}
          <MotionWrapper animation="fade-in-up">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <HoverCard>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                      <Target className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-neutral-900 dark:text-white">
                        {userStats.totalProjects || userStats.totalCenters || userStats.totalDonations || userStats.eventsAttended || 0}
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <ArrowUpRight className="w-3 h-3" />
                        +12%
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {user.type === USER_TYPES.ADMIN ? 'Centres' :
                       user.type === USER_TYPES.CENTER_MANAGER ? 'Projets' :
                       user.type === USER_TYPES.DONOR ? 'Dons' : 'Événements'}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      {user.type === USER_TYPES.ADMIN ? 'Actifs' :
                       user.type === USER_TYPES.CENTER_MANAGER ? 'Gérés' :
                       user.type === USER_TYPES.DONOR ? 'Effectués' : 'Participés'}
                    </p>
                  </div>
                </div>
              </HoverCard>

              <HoverCard>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-neutral-900 dark:text-white">
                        {userStats.totalRaised ? `${(userStats.totalRaised / 1000).toFixed(0)}k` :
                         userStats.totalDonated ? `${(userStats.totalDonated / 1000).toFixed(0)}k` :
                         userStats.hoursVolunteered ? `${userStats.hoursVolunteered}h` : '0'}
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <ArrowUpRight className="w-3 h-3" />
                        +8%
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {user.type === USER_TYPES.DONOR ? 'Donné' :
                       user.type === USER_TYPES.VOLUNTEER ? 'Heures' : 'Collecté'}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      {user.type === USER_TYPES.VOLUNTEER ? 'Bénévoles' : 'XOF'}
                    </p>
                  </div>
                </div>
              </HoverCard>

              <HoverCard>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-neutral-900 dark:text-white">
                        {userStats.totalBeneficiaries || userStats.projectsSupported || userStats.projectsJoined || 0}
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <ArrowUpRight className="w-3 h-3" />
                        +15%
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {user.type === USER_TYPES.CENTER_MANAGER ? 'Bénéficiaires' :
                       user.type === USER_TYPES.DONOR ? 'Projets soutenus' : 'Projets rejoints'}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">Total</p>
                  </div>
                </div>
              </HoverCard>

              <HoverCard>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                      <Award className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-neutral-900 dark:text-white">
                        {userStats.activeProjects || userStats.impactScore || userStats.badgesEarned || 0}
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                        <ArrowUpRight className="w-3 h-3" />
                        +5%
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {user.type === USER_TYPES.CENTER_MANAGER ? 'Actifs' :
                       user.type === USER_TYPES.DONOR ? 'Score' : 'Badges'}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      {user.type === USER_TYPES.CENTER_MANAGER ? 'Projets' :
                       user.type === USER_TYPES.DONOR ? 'Impact' : 'Gagnés'}
                    </p>
                  </div>
                </div>
              </HoverCard>
            </div>
          </MotionWrapper>

          {/* Actions rapides et activité */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            {/* Actions rapides */}
            <MotionWrapper animation="fade-in-up" delay={200}>
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                      <Zap className="w-5 h-5 text-primary-600" />
                      Actions rapides
                    </h2>
                    <button className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300">
                      <Filter className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <HoverCard>
                      <Link to="/projects" className="group block p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200/50 dark:border-primary-700/50 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Eye className="w-4 h-4 text-white" />
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-primary-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white text-sm mb-1">Voir les projets</h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">Explorer les initiatives</p>
                      </Link>
                    </HoverCard>
                    <HoverCard>
                      <Link to="/centers" className="group block p-4 bg-secondary-50 dark:bg-secondary-900/20 rounded-lg border border-secondary-200/50 dark:border-secondary-700/50 hover:bg-secondary-100 dark:hover:bg-secondary-900/30 transition-colors">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-secondary-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <MapPin className="w-4 h-4 text-white" />
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-secondary-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white text-sm mb-1">Centres partenaires</h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">Découvrir le réseau</p>
                      </Link>
                    </HoverCard>
                    <HoverCard>
                      <Link to="/community" className="group block p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200/50 dark:border-purple-700/50 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <MessageSquare className="w-4 h-4 text-white" />
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-purple-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white text-sm mb-1">Communauté</h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">Échanger et collaborer</p>
                      </Link>
                    </HoverCard>
                    <HoverCard>
                      <Link to="/donate" className="group block p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200/50 dark:border-green-700/50 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Heart className="w-4 h-4 text-white" />
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-green-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white text-sm mb-1">Faire un don</h3>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400">Soutenir les projets</p>
                      </Link>
                    </HoverCard>
                  </div>
                </div>
              </div>
            </MotionWrapper>

            {/* Activité récente */}
            <MotionWrapper animation="fade-in-up" delay={300}>
              <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-primary-600" />
                    Activité récente
                  </h3>
                  <button className="text-primary-600 hover:text-primary-700 text-xs font-medium">
                    Tout voir
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-neutral-900 dark:text-white">Projet validé</p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">Il y a 2h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Users className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-neutral-900 dark:text-white">Nouveau membre</p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">Il y a 4h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <Star className="w-3 h-3 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-neutral-900 dark:text-white">Badge obtenu</p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-400">Hier</p>
                    </div>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          </div>

          {/* Projets récents */}
          {userProjects.length > 0 && (
            <MotionWrapper animation="fade-in-up" delay={400}>
              <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-primary-600" />
                    Projets récents
                  </h2>
                  <div className="flex items-center gap-2">
                    <button className="p-1 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <Link to="/projects" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm flex items-center gap-1">
                      Voir tout
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userProjects.slice(0, 3).map((project, index) => (
                    <HoverCard key={project.id}>
                      <div className="group relative bg-neutral-50 dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-700 p-4 hover:shadow-md transition-all">
                        <div className="absolute top-3 right-3">
                          <div className={`w-2 h-2 rounded-full ${
                            project.status === 'active' ? 'bg-green-500 animate-pulse' : 
                            project.status === 'completed' ? 'bg-blue-500' : 'bg-yellow-500'
                          }`}></div>
                        </div>
                        <div className="mb-3">
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            project.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 
                            project.status === 'completed' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' : 
                            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                          }`}>
                            <Clock className="w-3 h-3" />
                            {project.status === 'active' ? 'En cours' : 
                             project.status === 'completed' ? 'Terminé' : 'En attente'}
                          </div>
                        </div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white text-sm mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400 text-xs mb-3 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                            <div className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              <span>{project.beneficiaries || 0}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <DollarSign className="w-3 h-3" />
                              <span>{project.raisedAmount ? `${(project.raisedAmount / 1000).toFixed(0)}k` : '0'}</span>
                            </div>
                          </div>
                          <Link 
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-xs font-medium group-hover:translate-x-1 transition-transform"
                          >
                            Voir
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </HoverCard>
                  ))}
                </div>
              </div>
            </MotionWrapper>
          )}
        </div>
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

export default Dashboard;
