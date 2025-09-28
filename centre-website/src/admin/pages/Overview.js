import React, { useState, useEffect } from 'react';
import { useCenters } from '../../contexts/CentersContext';
import { useAuth } from '../../contexts/AuthContext';
import { useStats, useCenters as useApiCenters, useProjects, useDonations } from '../../hooks/useApi';
import MotionWrapper, { HoverCard } from '../../components/Animation/MotionWrapper';
import { 
  Users, Target, Building2, MessageSquare, Plus, Edit, Settings, Eye, 
  AlertTriangle, CheckCircle, Clock, TrendingUp, Activity, Zap, 
  ArrowUpRight, ArrowDownRight, BarChart3, PieChart, Calendar,
  Bell, Filter, Download, Star, Award, DollarSign, RefreshCw, Heart
} from 'lucide-react';

const Overview = () => {
  const { centers, projects, getTotalStats } = useCenters();
  const { user } = useAuth();
  const totals = getTotalStats();

  // Utiliser les nouveaux hooks API pour récupérer les données du backend
  const { stats: dashboardStats, loading: statsLoading, error: statsError, refetch: refetchStats } = useStats(
    user?.type === 'ADMIN' ? 'admin' : user?.type === 'CENTER_MANAGER' ? 'manager' : 'overview'
  );
  const { centers: apiCenters, loading: centersLoading } = useApiCenters();
  const { projects: apiProjects, loading: projectsLoading } = useProjects();
  const { donations: apiDonations, loading: donationsLoading } = useDonations();

  // État pour basculer entre données simulées et données API
  const [useApiData, setUseApiData] = useState(false);

  // Déterminer quelles données utiliser
  const currentStats = useApiData && dashboardStats ? dashboardStats.dashboard || dashboardStats.stats : null;

  // Cartes de statistiques avec données dynamiques
  const cards = [
    { 
      title: 'Centres', 
      value: useApiData && currentStats?.overview ? currentStats.overview.totalCenters : centers.length, 
      icon: Building2, 
      color: 'from-blue-500 to-blue-600',
      change: useApiData && currentStats?.centerStats ? `+${currentStats.centerStats.recentCenters}` : '+12%',
      trend: 'up',
      description: 'Centres actifs'
    },
    { 
      title: 'Projets', 
      value: useApiData && currentStats?.overview ? currentStats.overview.totalProjects : projects.length, 
      icon: Target, 
      color: 'from-green-500 to-green-600',
      change: useApiData && currentStats?.projectStats ? `+${currentStats.projectStats.recentProjects}` : '+8%',
      trend: 'up',
      description: 'Projets en cours'
    },
    { 
      title: 'Utilisateurs', 
      value: useApiData && currentStats?.overview ? currentStats.overview.totalUsers : totals.beneficiaries, 
      icon: Users, 
      color: 'from-purple-500 to-purple-600',
      change: useApiData && currentStats?.userStats ? `+${currentStats.userStats.recentUsers}` : '+24%',
      trend: 'up',
      description: user?.type === 'ADMIN' ? 'Utilisateurs inscrits' : 'Personnes aidées'
    },
    { 
      title: user?.type === 'ADMIN' ? 'Donations' : 'Budget Total', 
      value: useApiData && currentStats?.overview ? 
        (user?.type === 'ADMIN' ? currentStats.overview.totalDonations : `${Math.round(totals.totalBudget / 1000)}k`) :
        `${Math.round(totals.totalBudget / 1000)}k`, 
      icon: user?.type === 'ADMIN' ? Heart : DollarSign, 
      color: 'from-orange-500 to-orange-600',
      change: useApiData && currentStats?.donationStats ? `+${currentStats.donationStats.recentDonations}` : '+15%',
      trend: 'up',
      description: 'XOF collectés'
    },
  ];

  return (
    <div className="mt-16  space-y-6">
      {/* Header compact */}
      <MotionWrapper animation="fade-in-up">
        <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
                    Dashboard Admin
                  </h1>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Bienvenue{user?.name ? `, ${user.name}` : ''} • {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Bouton pour basculer entre données simulées et API */}
              <button 
                onClick={() => setUseApiData(!useApiData)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  useApiData 
                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                }`}
                title={useApiData ? 'Utilise les données du backend' : 'Utilise les données simulées'}
              >
                {useApiData ? '🔗 API' : '🎭 Simulé'}
              </button>
              
              {/* Bouton de rafraîchissement */}
              {useApiData && (
                <button 
                  onClick={refetchStats}
                  disabled={statsLoading}
                  className="p-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 text-neutral-600 dark:text-neutral-400 ${statsLoading ? 'animate-spin' : ''}`} />
                </button>
              )}
              
              <button className="relative p-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors">
                <Bell className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
              </button>
              <button className="p-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors">
                <Filter className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
              </button>
              <button className="btn-primary btn-md">
                <Plus className="w-5 h-5" />
                <span>Nouveau projet</span>
              </button>
            </div>
          </div>
        </div>
      </MotionWrapper>

      {/* Indicateur de statut API */}
      {useApiData && (
        <MotionWrapper animation="fade-in-up" delay={50}>
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${statsError ? 'bg-red-500' : statsLoading ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  {statsError ? 'Erreur de connexion au backend' : statsLoading ? 'Chargement des données...' : 'Connecté au backend TG-0810'}
                </span>
              </div>
              {statsError && (
                <div className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">
                  {statsError}
                </div>
              )}
            </div>
          </div>
        </MotionWrapper>
      )}

      {/* KPI Cards compacts */}
      <MotionWrapper animation="fade-in-up" delay={100}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const TrendIcon = card.trend === 'up' ? ArrowUpRight : ArrowDownRight;
            return (
              <HoverCard key={card.title}>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-neutral-900 dark:text-white">
                        {card.value}
                      </div>
                      <div className={`flex items-center gap-1 text-xs font-medium ${
                        card.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        <TrendIcon className="w-3 h-3" />
                        {card.change}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">
                      {card.title}
                    </h3>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      {card.description}
                    </p>
                  </div>
                </div>
              </HoverCard>
            );
          })}
        </div>
      </MotionWrapper>

      {/* Content grid compact */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Highlights compacts */}
          <MotionWrapper animation="fade-in-up" delay={200}>
            <div className="grid md:grid-cols-3 gap-4">
              <HoverCard>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                      <Target className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-lg font-bold text-neutral-900 dark:text-white">
                      {projects.filter(p => p.status === 'active').length}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">Projets actifs</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">Suivi en temps réel</div>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-lg font-bold text-neutral-900 dark:text-white">
                      {centers.length > 0 ? centers[0].name.split(' ')[0] : 'N/A'}
                    </div>
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">Centre leader</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">Plus d'activité</div>
                </div>
              </HoverCard>
              <HoverCard>
                <div className="bg-white dark:bg-neutral-800 p-4 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-white" />
                    </div>
                    <div className="text-lg font-bold text-neutral-900 dark:text-white">2</div>
                  </div>
                  <div className="text-sm font-semibold text-neutral-900 dark:text-white mb-1">Alertes</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">Budgets faibles</div>
                </div>
              </HoverCard>
            </div>
          </MotionWrapper>

          {/* Recent activity compact */}
          <MotionWrapper animation="fade-in-up" delay={300}>
            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary-600" />
                  Activité récente
                </h3>
                <div className="flex items-center gap-2">
                  <button className="p-1 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    Voir tout
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { icon: CheckCircle, color: 'bg-green-500', title: 'Projet validé', desc: 'Centre Lomé - Alphabetisation', time: '2h' },
                  { icon: Users, color: 'bg-blue-500', title: 'Nouveau centre', desc: 'Centre Sokodé ajouté', time: '4h' },
                  { icon: DollarSign, color: 'bg-purple-500', title: 'Don reçu', desc: '50,000 XOF pour projet eau', time: '6h' },
                  { icon: AlertTriangle, color: 'bg-amber-500', title: 'Alerte budget', desc: 'Projet éducation - fonds faibles', time: '8h' }
                ].map((activity, i) => {
                  const Icon = activity.icon;
                  return (
                    <div key={i} className="flex items-center gap-3 p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                      <div className={`w-8 h-8 ${activity.color} rounded-lg flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-neutral-900 dark:text-white text-sm">{activity.title}</div>
                        <div className="text-xs text-neutral-600 dark:text-neutral-400">{activity.desc}</div>
                      </div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">Il y a {activity.time}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </MotionWrapper>
        </div>

        {/* Right column compact */}
        <div className="space-y-6">
          {/* Tasks compacts */}
          <MotionWrapper animation="fade-in-up" delay={400}>
            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary-600" />
                  Tâches prioritaires
                </h3>
                <span className="bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400 text-xs px-2 py-1 rounded-full font-medium">2 urgentes</span>
              </div>
              <div className="space-y-3">
                <HoverCard>
                  <label className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200/50 dark:border-green-700/50 cursor-pointer hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-green-600 rounded" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className="w-3 h-3 text-green-500" />
                        <span className="font-medium text-neutral-900 dark:text-white text-sm">Valider 2 projets</span>
                      </div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400">Deadline: demain • Haute priorité</div>
                    </div>
                  </label>
                </HoverCard>
                <HoverCard>
                  <label className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200/50 dark:border-blue-700/50 cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-blue-600 rounded" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-3 h-3 text-blue-500" />
                        <span className="font-medium text-neutral-900 dark:text-white text-sm">Relancer centre Kara</span>
                      </div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400">Dans 3 jours • Moyenne priorité</div>
                    </div>
                  </label>
                </HoverCard>
                <HoverCard>
                  <label className="flex items-start gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200/50 dark:border-purple-700/50 cursor-pointer hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                    <input type="checkbox" className="mt-1 w-4 h-4 text-purple-600 rounded" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <BarChart3 className="w-3 h-3 text-purple-500" />
                        <span className="font-medium text-neutral-900 dark:text-white text-sm">Rapport mensuel</span>
                      </div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400">Cette semaine • Faible priorité</div>
                    </div>
                  </label>
                </HoverCard>
              </div>
            </div>
          </MotionWrapper>

          {/* Shortcuts compacts */}
          <MotionWrapper animation="fade-in-up" delay={500}>
            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary-600" />
                  Actions rapides
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <HoverCard>
                  <button className="group w-full p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200/50 dark:border-primary-700/50 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors">
                    <div className="w-6 h-6 bg-primary-600 rounded-lg flex items-center justify-center mb-2 mx-auto group-hover:scale-110 transition-transform">
                      <Plus className="w-3 h-3 text-white" />
                    </div>
                    <div className="text-xs font-medium text-neutral-900 dark:text-white">Projet</div>
                  </button>
                </HoverCard>
                <HoverCard>
                  <button className="group w-full p-3 bg-secondary-50 dark:bg-secondary-900/20 rounded-lg border border-secondary-200/50 dark:border-secondary-700/50 hover:bg-secondary-100 dark:hover:bg-secondary-900/30 transition-colors">
                    <div className="w-6 h-6 bg-secondary-600 rounded-lg flex items-center justify-center mb-2 mx-auto group-hover:scale-110 transition-transform">
                      <Building2 className="w-3 h-3 text-white" />
                    </div>
                    <div className="text-xs font-medium text-neutral-900 dark:text-white">Centre</div>
                  </button>
                </HoverCard>
                <HoverCard>
                  <button className="group w-full p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200/50 dark:border-purple-700/50 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                    <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center mb-2 mx-auto group-hover:scale-110 transition-transform">
                      <Users className="w-3 h-3 text-white" />
                    </div>
                    <div className="text-xs font-medium text-neutral-900 dark:text-white">Utilisateur</div>
                  </button>
                </HoverCard>
                <HoverCard>
                  <button className="group w-full p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200/50 dark:border-orange-700/50 hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors">
                    <div className="w-6 h-6 bg-orange-600 rounded-lg flex items-center justify-center mb-2 mx-auto group-hover:scale-110 transition-transform">
                      <Settings className="w-3 h-3 text-white" />
                    </div>
                    <div className="text-xs font-medium text-neutral-900 dark:text-white">Paramètres</div>
                  </button>
                </HoverCard>
              </div>
            </div>
          </MotionWrapper>

          {/* Statistiques rapides compactes */}
          <MotionWrapper animation="fade-in-up" delay={600}>
            <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary-600" />
                  Performance
                </h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">Taux de réussite</span>
                  </div>
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">94%</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">Satisfaction</span>
                  </div>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">4.8/5</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-neutral-900 dark:text-white">Engagement</span>
                  </div>
                  <span className="text-sm font-bold text-purple-600 dark:text-purple-400">87%</span>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </div>
      </div>
    </div>
  );
};

export default Overview;
