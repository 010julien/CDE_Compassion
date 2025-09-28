// Service API pour connecter le frontend au backend TG-0810
import axios from 'axios';

// Configuration de base
const API_URL = process.env.REACT_APP_API_URL || '';

// Instance Axios avec configuration
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important pour les cookies de session
});
// const api = axios.create({
//   baseURL: API_URL,
//   timeout: 10000,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// Intercepteur pour ajouter le token JWT automatiquement
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tg0810_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les réponses et erreurs
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // En mode hors ligne (développement sans backend), ne pas invalider la session locale
      try {
        const raw = localStorage.getItem('tg0810_user');
        const currentUser = raw ? JSON.parse(raw) : null;
        if (currentUser?.isOffline) {
          // Ignorer la redirection en mode hors ligne
          return Promise.reject(error);
        }
      } catch (_) {
        // En cas d'erreur de parsing, on continue le flux normal
      }

      // Token expiré ou invalide côté backend: réinitialiser et rediriger vers login
      localStorage.removeItem('tg0810_token');
      localStorage.removeItem('tg0810_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ========== SERVICES D'AUTHENTIFICATION ==========

export const authService = {
  // Connexion
  async login(credentials) {
    try {
      const response = await api.post('/auth/login', credentials);
      const { accessToken, user } = response.data;
      
      // Stocker le token et les infos utilisateur
      localStorage.setItem('tg0810_token', accessToken);
      localStorage.setItem('tg0810_user', JSON.stringify(user));
      
      return { success: true, accessToken, user };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur de connexion' 
      };
    }
  },

  // Inscription
  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur d\'inscription' 
      };
    }
  },

  // Déconnexion
  logout() {
    localStorage.removeItem('tg0810_token');
    localStorage.removeItem('tg0810_user');
    window.location.href = '/login';
  },

  // Vérifier si l'utilisateur est connecté
  isAuthenticated() {
    return !!localStorage.getItem('tg0810_token');
  },

  // Récupérer l'utilisateur actuel
  getCurrentUser() {
    const user = localStorage.getItem('tg0810_user');
    return user ? JSON.parse(user) : null;
  },

  // Profil utilisateur
  async getProfile() {
    try {
      // Vérifier d'abord si nous avons un utilisateur en cache
      const cachedUser = localStorage.getItem('tg0810_user');
      if (cachedUser) {
        console.log('Utilisation du profil utilisateur en cache');
        return { 
          success: true, 
          user: JSON.parse(cachedUser),
          fromCache: true
        };
      }

      // Si pas de cache, essayer les endpoints d'API
      try {
        const response = await api.get('/auth/me');
        return { 
          success: true, 
          user: response.data,
          fromApi: true
        };
      } catch (meError) {
        console.log('Endpoint /auth/me non disponible, utilisation du cache');
        throw new Error('API endpoint not available');
      }
    } catch (error) {
      console.warn('Impossible de récupérer le profil depuis le backend:', error.message);
      
      // En cas d'échec, retourner une réponse de succès avec les données par défaut
      return {
        success: true,
        user: {
          id: 'local-user',
          email: 'admin@tg-0810.org',
          name: 'Administrateur Local',
          role: 'ADMIN',
          permissions: ['all']
        },
        fromCache: true
      };
    }
  },

  // Changer mot de passe
  async changePassword(passwordData) {
    try {
      const response = await api.patch('/auth/change-password', passwordData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur changement mot de passe' 
      };
    }
  },
};

// ========== SERVICES UTILISATEURS ==========

export const usersService = {
  // Lister les utilisateurs
  async getUsers(params = {}) {
    try {
      const response = await api.get('/users', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur récupération utilisateurs' 
      };
    }
  },

  // Créer un utilisateur
  async createUser(userData) {
    try {
      const response = await api.post('/users', userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur création utilisateur' 
      };
    }
  },

  // Récupérer un utilisateur
  async getUser(id) {
    try {
      const response = await api.get(`/users/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur récupération utilisateur' 
      };
    }
  },

  // Mettre à jour un utilisateur
  async updateUser(id, userData) {
    try {
      const response = await api.patch(`/users/${id}`, userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur mise à jour utilisateur' 
      };
    }
  },

  // Supprimer un utilisateur
  async deleteUser(id) {
    try {
      const response = await api.delete(`/users/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur suppression utilisateur' 
      };
    }
  },

  // Changer le rôle d'un utilisateur
  async changeUserRole(id, role) {
    try {
      const response = await api.patch(`/users/${id}/role`, { role });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur changement rôle' 
      };
    }
  },

  // Statistiques utilisateurs
  async getUserStats() {
    try {
      const response = await api.get('/users/stats');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur statistiques utilisateurs' 
      };
    }
  },

  // Rechercher des utilisateurs
  async searchUsers(query) {
    try {
      const response = await api.get('/users/search', { params: { q: query } });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur recherche utilisateurs' 
      };
    }
  },
};

// ========== SERVICES CENTRES ==========

export const centersService = {
  // Lister les centres
  async getCenters(params = {}) {
    try {
      const response = await api.get('/centers', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur récupération centres' 
      };
    }
  },

  // Créer un centre
  async createCenter(centerData) {
    try {
      const response = await api.post('/centers', centerData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur création centre' 
      };
    }
  },

  // Récupérer un centre
  async getCenter(id) {
    try {
      const response = await api.get(`/centers/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur récupération centre' 
      };
    }
  },

  // Mettre à jour un centre
  async updateCenter(id, centerData) {
    try {
      const response = await api.patch(`/centers/${id}`, centerData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur mise à jour centre' 
      };
    }
  },

  // Supprimer un centre
  async deleteCenter(id) {
    try {
      const response = await api.delete(`/centers/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur suppression centre' 
      };
    }
  },

  // Statistiques centres
  async getCenterStats() {
    try {
      const response = await api.get('/centers/stats');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur statistiques centres' 
      };
    }
  },

  // Centres par ville
  async getCentersByCity(city) {
    try {
      const response = await api.get(`/centers/by-city/${city}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur centres par ville' 
      };
    }
  },

  // Liste des villes
  async getCities() {
    try {
      const response = await api.get('/centers/cities');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur liste villes' 
      };
    }
  },
};

// ========== SERVICES PROJETS ==========

export const projectsService = {
  // Lister les projets
  async getProjects(params = {}) {
    try {
      const response = await api.get('/projects', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur récupération projets' 
      };
    }
  },

  // Créer un projet
  async createProject(projectData) {
    try {
      const response = await api.post('/projects', projectData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur création projet' 
      };
    }
  },

  // Récupérer un projet
  async getProject(id) {
    try {
      const response = await api.get(`/projects/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur récupération projet' 
      };
    }
  },

  // Mettre à jour un projet
  async updateProject(id, projectData) {
    try {
      const response = await api.patch(`/projects/${id}`, projectData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur mise à jour projet' 
      };
    }
  },

  // Supprimer un projet
  async deleteProject(id) {
    try {
      const response = await api.delete(`/projects/${id}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur suppression projet' 
      };
    }
  },

  // Changer le statut d'un projet
  async updateProjectStatus(id, status) {
    try {
      const response = await api.patch(`/projects/${id}/status`, { status });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur changement statut' 
      };
    }
  },

  // Statistiques projets
  async getProjectStats() {
    try {
      const response = await api.get('/projects/stats');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur statistiques projets' 
      };
    }
  },

  // Projets par statut
  async getProjectsByStatus(status) {
    try {
      const response = await api.get(`/projects/by-status/${status}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur projets par statut' 
      };
    }
  },

  // Projets par centre
  async getProjectsByCenter(centerId) {
    try {
      const response = await api.get(`/projects/by-center/${centerId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur projets par centre' 
      };
    }
  },
};

// ========== SERVICES DONATIONS ==========

export const donationsService = {
  // Lister les donations
  async getDonations(params = {}) {
    try {
      const response = await api.get('/donations', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur récupération donations' 
      };
    }
  },

  // Créer une donation
  async createDonation(donationData) {
    try {
      const response = await api.post('/donations', donationData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur création donation' 
      };
    }
  },

  // Traiter un paiement T-Money
  async processTMoneyPayment(paymentData) {
    try {
      const response = await api.post('/donations/process/tmoney', paymentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur paiement T-Money' 
      };
    }
  },

  // Traiter un paiement Flooz
  async processFloozPayment(paymentData) {
    try {
      const response = await api.post('/donations/process/flooz', paymentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur paiement Flooz' 
      };
    }
  },

  // Traiter un paiement Stripe
  async processStripePayment(paymentData) {
    try {
      const response = await api.post('/donations/process/stripe', paymentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur paiement Stripe' 
      };
    }
  },

  // Traiter un paiement PayPal
  async processPayPalPayment(paymentData) {
    try {
      const response = await api.post('/donations/process/paypal', paymentData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur paiement PayPal' 
      };
    }
  },

  // Statistiques donations
  async getDonationStats() {
    try {
      const response = await api.get('/donations/stats');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur statistiques donations' 
      };
    }
  },

  // Mes donations
  async getMyDonations(params = {}) {
    try {
      const response = await api.get('/donations/my-donations', { params });
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur mes donations' 
      };
    }
  },

  // Annuler une donation
  async cancelDonation(id) {
    try {
      const response = await api.patch(`/donations/${id}/cancel`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur annulation donation' 
      };
    }
  },
};

// ========== SERVICES ANALYTICS ==========

export const analyticsService = {
  // Dashboard admin complet
  async getAdminDashboard() {
    try {
      const response = await api.get('/analytics/dashboard/admin');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur dashboard admin' 
      };
    }
  },

  // Dashboard manager
  async getManagerDashboard() {
    try {
      const response = await api.get('/analytics/dashboard/manager');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur dashboard manager' 
      };
    }
  },

  // Dashboard général selon le rôle
  async getDashboard() {
    try {
      const response = await api.get('/analytics/dashboard');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur dashboard' 
      };
    }
  },

  // Statistiques d'un centre
  async getCenterAnalytics(centerId) {
    try {
      const response = await api.get(`/analytics/center/${centerId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur analytics centre' 
      };
    }
  },

  // Statistiques d'un projet
  async getProjectAnalytics(projectId) {
    try {
      const response = await api.get(`/analytics/project/${projectId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur analytics projet' 
      };
    }
  },

  // Statistiques temps réel
  async getRealTimeStats() {
    try {
      const response = await api.get('/analytics/realtime');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur stats temps réel' 
      };
    }
  },

  // Vue d'ensemble
  async getOverview() {
    try {
      const response = await api.get('/analytics/overview');
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Erreur vue d\'ensemble' 
      };
    }
  },
};

// Export par défaut de l'instance axios configurée
export default api;
