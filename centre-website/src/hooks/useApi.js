// Hooks API pour React TG-0810
import { useState, useEffect, useCallback } from 'react';
import { 
  usersService, 
  centersService, 
  projectsService, 
  donationsService, 
  analyticsService 
} from '../services/api';

// Hook générique pour les appels API
export const useApi = (apiCall, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      if (result.success) {
        setData(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message || 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};

// Hook pour les utilisateurs
export const useUsers = (params = {}) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await usersService.getUsers(params);
      
      if (result.success) {
        setUsers(result.data.users || []);
        setPagination(result.data.pagination || {});
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message || 'Erreur récupération utilisateurs');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const createUser = async (userData) => {
    const result = await usersService.createUser(userData);
    if (result.success) {
      await fetchUsers(); // Recharger la liste
    }
    return result;
  };

  const updateUser = async (id, userData) => {
    const result = await usersService.updateUser(id, userData);
    if (result.success) {
      await fetchUsers(); // Recharger la liste
    }
    return result;
  };

  const deleteUser = async (id) => {
    const result = await usersService.deleteUser(id);
    if (result.success) {
      await fetchUsers(); // Recharger la liste
    }
    return result;
  };

  const changeUserRole = async (id, role) => {
    const result = await usersService.changeUserRole(id, role);
    if (result.success) {
      await fetchUsers(); // Recharger la liste
    }
    return result;
  };

  return {
    users,
    loading,
    error,
    pagination,
    refetch: fetchUsers,
    createUser,
    updateUser,
    deleteUser,
    changeUserRole,
  };
};

// Hook pour les centres
export const useCenters = (params = {}) => {
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchCenters = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await centersService.getCenters(params);
      
      if (result.success) {
        setCenters(result.data.centers || []);
        setPagination(result.data.pagination || {});
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message || 'Erreur récupération centres');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchCenters();
  }, [fetchCenters]);

  const createCenter = async (centerData) => {
    const result = await centersService.createCenter(centerData);
    if (result.success) {
      await fetchCenters();
    }
    return result;
  };

  const updateCenter = async (id, centerData) => {
    const result = await centersService.updateCenter(id, centerData);
    if (result.success) {
      await fetchCenters();
    }
    return result;
  };

  const deleteCenter = async (id) => {
    const result = await centersService.deleteCenter(id);
    if (result.success) {
      await fetchCenters();
    }
    return result;
  };

  return {
    centers,
    loading,
    error,
    pagination,
    refetch: fetchCenters,
    createCenter,
    updateCenter,
    deleteCenter,
  };
};

// Hook pour les projets
export const useProjects = (params = {}) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await projectsService.getProjects(params);
      
      if (result.success) {
        setProjects(result.data.projects || []);
        setPagination(result.data.pagination || {});
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message || 'Erreur récupération projets');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const createProject = async (projectData) => {
    const result = await projectsService.createProject(projectData);
    if (result.success) {
      await fetchProjects();
    }
    return result;
  };

  const updateProject = async (id, projectData) => {
    const result = await projectsService.updateProject(id, projectData);
    if (result.success) {
      await fetchProjects();
    }
    return result;
  };

  const updateProjectStatus = async (id, status) => {
    const result = await projectsService.updateProjectStatus(id, status);
    if (result.success) {
      await fetchProjects();
    }
    return result;
  };

  const deleteProject = async (id) => {
    const result = await projectsService.deleteProject(id);
    if (result.success) {
      await fetchProjects();
    }
    return result;
  };

  return {
    projects,
    loading,
    error,
    pagination,
    refetch: fetchProjects,
    createProject,
    updateProject,
    updateProjectStatus,
    deleteProject,
  };
};

// Hook pour les donations
export const useDonations = (params = {}) => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchDonations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await donationsService.getDonations(params);
      
      if (result.success) {
        setDonations(result.data.donations || []);
        setPagination(result.data.pagination || {});
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message || 'Erreur récupération donations');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchDonations();
  }, [fetchDonations]);

  const createDonation = async (donationData) => {
    const result = await donationsService.createDonation(donationData);
    if (result.success) {
      await fetchDonations();
    }
    return result;
  };

  const processPayment = async (method, paymentData) => {
    let result;
    switch (method) {
      case 'T_MONEY':
        result = await donationsService.processTMoneyPayment(paymentData);
        break;
      case 'FLOOZ':
        result = await donationsService.processFloozPayment(paymentData);
        break;
      case 'STRIPE':
        result = await donationsService.processStripePayment(paymentData);
        break;
      case 'PAYPAL':
        result = await donationsService.processPayPalPayment(paymentData);
        break;
      default:
        return { success: false, error: 'Méthode de paiement non supportée' };
    }
    
    if (result.success) {
      await fetchDonations();
    }
    return result;
  };

  const cancelDonation = async (id) => {
    const result = await donationsService.cancelDonation(id);
    if (result.success) {
      await fetchDonations();
    }
    return result;
  };

  return {
    donations,
    loading,
    error,
    pagination,
    refetch: fetchDonations,
    createDonation,
    processPayment,
    cancelDonation,
  };
};

// Hook pour les statistiques
export const useStats = (type = 'dashboard') => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      let result;
      
      switch (type) {
        case 'admin':
          result = await analyticsService.getAdminDashboard();
          break;
        case 'manager':
          result = await analyticsService.getManagerDashboard();
          break;
        case 'realtime':
          result = await analyticsService.getRealTimeStats();
          break;
        case 'overview':
          result = await analyticsService.getOverview();
          break;
        default:
          result = await analyticsService.getDashboard();
      }
      
      if (result.success) {
        setStats(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError(err.message || 'Erreur récupération statistiques');
    } finally {
      setLoading(false);
    }
  }, [type]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // Auto-refresh pour les stats temps réel
  useEffect(() => {
    if (type === 'realtime') {
      const interval = setInterval(fetchStats, 30000); // Refresh toutes les 30 secondes
      return () => clearInterval(interval);
    }
  }, [type, fetchStats]);

  return { stats, loading, error, refetch: fetchStats };
};

// Hook pour les statistiques d'un centre spécifique
export const useCenterAnalytics = (centerId) => {
  return useApi(
    () => analyticsService.getCenterAnalytics(centerId),
    [centerId]
  );
};

// Hook pour les statistiques d'un projet spécifique
export const useProjectAnalytics = (projectId) => {
  return useApi(
    () => analyticsService.getProjectAnalytics(projectId),
    [projectId]
  );
};

// Hook pour la recherche
export const useSearch = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = async (query, type = 'all') => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const promises = [];
      
      if (type === 'all' || type === 'users') {
        promises.push(
          usersService.searchUsers(query).then(result => ({
            type: 'users',
            data: result.success ? result.data.users || [] : []
          }))
        );
      }
      
      if (type === 'all' || type === 'centers') {
        promises.push(
          centersService.getCenters({ search: query }).then(result => ({
            type: 'centers',
            data: result.success ? result.data.centers || [] : []
          }))
        );
      }
      
      if (type === 'all' || type === 'projects') {
        promises.push(
          projectsService.getProjects({ search: query }).then(result => ({
            type: 'projects',
            data: result.success ? result.data.projects || [] : []
          }))
        );
      }

      const results = await Promise.all(promises);
      setResults(results);
    } catch (err) {
      setError(err.message || 'Erreur de recherche');
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setResults([]);
    setError(null);
  };

  return { results, loading, error, search, clearResults };
};
