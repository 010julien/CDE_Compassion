import React, { useMemo, useState } from 'react';
import { useCenters } from '../../contexts/CentersContext';
import { useStats } from '../../hooks/useApi';
import { useAuth } from '../../contexts/AuthContext';
import { TrendingUp, Target, Users, MapPin, RefreshCw, BarChart3, PieChart, Activity } from 'lucide-react';

const Bar = ({ label, value, max, color = 'bg-primary-500' }) => {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-1">
        <span className="text-neutral-700 dark:text-neutral-300">{label}</span>
        <span className="font-medium">{value}</span>
      </div>
      <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
};

const Analytics = () => {
  const { centers, projects } = useCenters();
  const { user } = useAuth();
  const [useApiData, setUseApiData] = useState(false);
  
  // Utiliser les hooks API pour les statistiques avancées
  const { stats: dashboardStats, loading: statsLoading, error: statsError, refetch } = useStats(
    user?.type === 'ADMIN' ? 'admin' : 'manager'
  );

  const totals = useMemo(() => {
    const beneficiaries = centers.reduce((sum, c) => sum + (c.stats?.beneficiaries || 0), 0);
    const volunteers = centers.reduce((sum, c) => sum + (c.stats?.volunteers || 0), 0);
    return {
      centers: centers.length,
      projects: projects.length,
      beneficiaries,
      volunteers,
    };
  }, [centers, projects]);

  const projectsByStatus = useMemo(() => {
    const map = { active: 0, completed: 0, pending: 0 };
    projects.forEach(p => { map[p.status] = (map[p.status] || 0) + 1; });
    return map;
  }, [projects]);

  const centersByRegion = useMemo(() => {
    const map = {};
    centers.forEach(c => { map[c.region] = (map[c.region] || 0) + 1; });
    return map;
  }, [centers]);

  const maxRegion = Math.max(0, ...Object.values(centersByRegion));

  // Déterminer les données à utiliser
  const currentStats = useApiData && dashboardStats ? dashboardStats.dashboard || dashboardStats.stats : null;

  return (
    <div className="mt-16 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Analytics</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Vue d'ensemble des indicateurs clés.</p>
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
          >
            {useApiData ? '🔗 API' : '🎭 Simulé'}
          </button>
          
          {useApiData && (
            <button 
              onClick={refetch}
              disabled={statsLoading}
              className="p-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 text-neutral-600 dark:text-neutral-400 ${statsLoading ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* Indicateur de statut API */}
      {useApiData && (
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
      )}

      {/* KPI cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-3">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div className="text-3xl font-bold">
            {useApiData && currentStats?.overview ? currentStats.overview.totalProjects : totals.projects}
          </div>
          <div className="text-neutral-600 dark:text-neutral-400">Projets</div>
        </div>
        <div className="card p-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-3">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div className="text-3xl font-bold">
            {useApiData && currentStats?.overview ? currentStats.overview.totalCenters : totals.centers}
          </div>
          <div className="text-neutral-600 dark:text-neutral-400">Centres</div>
        </div>
        <div className="card p-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-3">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div className="text-3xl font-bold">
            {useApiData && currentStats?.overview ? 
              (user?.type === 'ADMIN' ? currentStats.overview.totalUsers : totals.beneficiaries) : 
              totals.beneficiaries
            }
          </div>
          <div className="text-neutral-600 dark:text-neutral-400">
            {user?.type === 'ADMIN' && useApiData ? 'Utilisateurs' : 'Bénéficiaires'}
          </div>
        </div>
        <div className="card p-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center mb-3">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div className="text-3xl font-bold">
            {useApiData && currentStats?.overview ? 
              (user?.type === 'ADMIN' ? currentStats.overview.totalDonations : totals.volunteers) : 
              totals.volunteers
            }
          </div>
          <div className="text-neutral-600 dark:text-neutral-400">
            {user?.type === 'ADMIN' && useApiData ? 'Donations' : 'Bénévoles'}
          </div>
        </div>
      </div>

      {/* Charts (simple bars) */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <div className="font-semibold">Projets par statut</div>
          </div>
          <div className="space-y-3">
            <Bar label="En cours" value={projectsByStatus.active || 0} max={Math.max(...Object.values(projectsByStatus), 1)} color="bg-green-500" />
            <Bar label="Terminés" value={projectsByStatus.completed || 0} max={Math.max(...Object.values(projectsByStatus), 1)} color="bg-blue-500" />
            <Bar label="En attente" value={projectsByStatus.pending || 0} max={Math.max(...Object.values(projectsByStatus), 1)} color="bg-yellow-500" />
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div className="font-semibold">Centres par région</div>
          </div>
          <div className="space-y-3">
            {Object.entries(centersByRegion).map(([region, count]) => (
              <Bar key={region} label={region} value={count} max={maxRegion} color="bg-primary-500" />
            ))}
            {Object.keys(centersByRegion).length === 0 && (
              <div className="text-sm text-neutral-500">Aucune donnée</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
