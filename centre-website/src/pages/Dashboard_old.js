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

const Dashboard = () => {
  const { user, USER_TYPES } = useAuth();
  const { projects, centers, getProjectsByCenter } = useCenters();
  const [activeTab, setActiveTab] = useState('overview');
  const [userProjects, setUserProjects] = useState([]);
  const [userStats, setUserStats] = useState({});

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
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Accès restreint
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">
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
        {/* Header */}
        <div className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 pt-20">
          <div className="container py-8">
            <MotionWrapper animation="fade-in-up">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-neutral-900 dark:text-white font-heading">
                    {getGreeting()}, {user.name} !
                  </h1>
                  <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                    Bienvenue sur votre tableau de bord
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {(user.type === USER_TYPES.CENTER_MANAGER || user.type === USER_TYPES.ADMIN) && (
                    <Link to="/submit-project" className="btn-primary btn-sm group">
                      <Plus className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                      <span>Nouveau projet</span>
                    </Link>
                  )}
                  <div className="relative">
                    <button className="w-10 h-10 bg-neutral-100 dark:bg-neutral-700 rounded-full flex items-center justify-center">
                      <Bell className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                    </button>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="container py-8">
          {/* Statistiques */}
          <MotionWrapper animation="fade-in-up">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {userStats.totalProjects || userStats.totalCenters || userStats.totalDonations || userStats.eventsAttended || 0}
                  </span>
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white">
                  {user.type === USER_TYPES.ADMIN ? 'Centres' :
                   user.type === USER_TYPES.CENTER_MANAGER ? 'Projets' :
                   user.type === USER_TYPES.DONOR ? 'Dons' : 'Événements'}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {user.type === USER_TYPES.ADMIN ? 'Actifs' :
                   user.type === USER_TYPES.CENTER_MANAGER ? 'Gérés' :
                   user.type === USER_TYPES.DONOR ? 'Effectués' : 'Participés'}
                </p>
              </div>

              <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {userStats.totalRaised ? `${(userStats.totalRaised / 1000).toFixed(0)}k` :
                     userStats.totalDonated ? `${(userStats.totalDonated / 1000).toFixed(0)}k` :
                     userStats.hoursVolunteered ? `${userStats.hoursVolunteered}h` : '0'}
                  </span>
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white">
                  {user.type === USER_TYPES.DONOR ? 'Donné' :
                   user.type === USER_TYPES.VOLUNTEER ? 'Heures' : 'Collecté'}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {user.type === USER_TYPES.VOLUNTEER ? 'Bénévoles' : 'XOF'}
                </p>
              </div>

              <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                  </div>
                  <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {userStats.totalBeneficiaries || userStats.projectsSupported || userStats.projectsJoined || 0}
                  </span>
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white">
                  {user.type === USER_TYPES.CENTER_MANAGER ? 'Bénéficiaires' :
                   user.type === USER_TYPES.DONOR ? 'Projets soutenus' : 'Projets rejoints'}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Total</p>
              </div>

              <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-soft">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/30 rounded-xl flex items-center justify-center">
                    <Award className="w-6 h-6 text-secondary-600 dark:text-secondary-400" />
                  </div>
                  <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {userStats.activeProjects || userStats.impactScore || userStats.badgesEarned || 0}
                  </span>
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white">
                  {user.type === USER_TYPES.CENTER_MANAGER ? 'Actifs' :
                   user.type === USER_TYPES.DONOR ? 'Score' : 'Badges'}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {user.type === USER_TYPES.CENTER_MANAGER ? 'Projets' :
                   user.type === USER_TYPES.DONOR ? 'Impact' : 'Gagnés'}
                </p>
              </div>
            </div>
          </MotionWrapper>

          {/* Actions rapides */}
          <MotionWrapper animation="fade-in-up" delay={200}>
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 mb-8">
              <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6">
                Actions rapides
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                <Link to="/projects" className="flex items-center gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors duration-200">
                  <Eye className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  <div>
                    <h3 className="font-semibold text-neutral-900 dark:text-white">Voir les projets</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Explorer les initiatives</p>
                  </div>
                </Link>
                <Link to="/centers" className="flex items-center gap-3 p-4 bg-secondary-50 dark:bg-secondary-900/20 rounded-xl hover:bg-secondary-100 dark:hover:bg-secondary-900/30 transition-colors duration-200">
                  <MapPin className="w-8 h-8 text-secondary-600 dark:text-secondary-400" />
                  <div>
                    <h3 className="font-semibold text-neutral-900 dark:text-white">Centres partenaires</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Découvrir le réseau</p>
                  </div>
                </Link>
                <Link to="/contact" className="flex items-center gap-3 p-4 bg-accent-50 dark:bg-accent-900/20 rounded-xl hover:bg-accent-100 dark:hover:bg-accent-900/30 transition-colors duration-200">
                  <Heart className="w-8 h-8 text-accent-600 dark:text-accent-400" />
                  <div>
                    <h3 className="font-semibold text-neutral-900 dark:text-white">Nous contacter</h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">Obtenir de l'aide</p>
                  </div>
                </Link>
              </div>
            </div>
          </MotionWrapper>

          {/* Projets récents */}
          {userProjects.length > 0 && (
            <MotionWrapper animation="fade-in-up" delay={400}>
              <div className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-xl rounded-3xl border border-white/20 dark:border-neutral-700/50 shadow-2xl p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white flex items-center gap-3">
                    <BarChart3 className="w-6 h-6 text-primary-600" />
                    Projets récents
                  </h2>
                  <div className="flex items-center gap-3">
                    <button className="p-2 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <Link to="/projects" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold flex items-center gap-1">
                      Voir tout
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userProjects.slice(0, 3).map((project, index) => (
                    <HoverCard key={project.id}>
                      <div className="group relative bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-800 dark:to-neutral-900 rounded-2xl border border-neutral-200/50 dark:border-neutral-700/50 p-6 hover:shadow-xl transition-all duration-300">
                        <div className="absolute top-4 right-4">
                          <div className={`w-3 h-3 rounded-full ${
                            project.status === 'active' ? 'bg-green-500 animate-pulse' : 
                            project.status === 'completed' ? 'bg-blue-500' : 'bg-yellow-500'
                          }`}></div>
                        </div>
                        <div className="mb-4">
                          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                            project.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 
                            project.status === 'completed' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' : 
                            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
                          }`}>
                            <Clock className="w-3 h-3" />
                            {project.status === 'active' ? 'En cours' : 
                             project.status === 'completed' ? 'Terminé' : 'En attente'}
                          </div>
                        </div>
                        <h3 className="font-bold text-neutral-900 dark:text-white text-lg mb-3 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4 line-clamp-3">
                          {project.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-neutral-500 dark:text-neutral-400">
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
                            className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-semibold group-hover:translate-x-1 transition-transform"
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
    </>
  );
};

export default Dashboard;
