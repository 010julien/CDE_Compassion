import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Types d'utilisateurs (alignés avec le backend)
  const USER_TYPES = {
    ADMIN: 'ADMIN',
    CENTER_MANAGER: 'CENTER_MANAGER',
    VOLUNTEER: 'VOLUNTEER',
    DONOR: 'DONOR',
    PARTNER: 'PARTNER'
  };

  // Simulation d'utilisateurs pour le développement
  const mockUsers = [
    {
      id: 1,
      email: 'admin@tg-0810.org',
      password: 'admin123',
      name: 'Administrateur Principal',
      type: USER_TYPES.ADMIN,
      avatar: '/api/placeholder/100/100',
      permissions: ['manage_centers', 'manage_users', 'manage_projects', 'manage_donations']
    },
    {
      id: 2,
      email: 'centre.lome@tg-0810.org',
      password: 'centre123',
      name: 'Centre Lomé',
      type: USER_TYPES.CENTER_MANAGER,
      centerId: 1,
      avatar: '/api/placeholder/100/100',
      permissions: ['manage_own_projects', 'view_donations', 'manage_events']
    },
    {
      id: 3,
      email: 'benevole@tg-0810.org',
      password: 'benevole123',
      name: 'Marie Kouassi',
      type: USER_TYPES.VOLUNTEER,
      avatar: '/api/placeholder/100/100',
      permissions: ['view_projects', 'join_events']
    },
    {
      id: 4,
      email: 'donateur@tg-0810.org',
      password: 'don123',
      name: 'Jean Dupont',
      type: USER_TYPES.DONOR,
      avatar: '/api/placeholder/100/100',
      permissions: ['make_donations', 'view_impact', 'comment_projects']
    }
  ];

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const checkAuth = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('tg0810_token');
        const userData = localStorage.getItem('tg0810_user');
        
        console.log('Vérification de l\'authentification...', { 
          hasToken: !!token, 
          hasUserData: !!userData 
        });
        
        if (token && userData) {
          try {
            const user = JSON.parse(userData);
            console.log('Utilisateur trouvé dans le stockage local:', user);
            
            // Normaliser: s'assurer que le rôle est défini (certaines versions stockent 'type')
            const normalizedUser = {
              ...user,
              role: user.role || user.type || 'ADMIN',
              type: user.type || user.role || 'ADMIN',
              permissions: user.permissions || []
            };

            // Persister la normalisation si nécessaire
            if (normalizedUser.role !== user.role || normalizedUser.type !== user.type) {
              localStorage.setItem('tg0810_user', JSON.stringify(normalizedUser));
            }

            // Mettre à jour l'état immédiatement pour une meilleure expérience utilisateur
            setUser(normalizedUser);
            setIsAuthenticated(true);
            
            // Vérifier si c'est un utilisateur simulé
            const isMockUser = token.startsWith('mock-token-');
            
            if (isMockUser) {
              console.log('Utilisation des données utilisateur simulées');
              return; // Pas besoin de vérifier le profil pour les utilisateurs simulés
            }
            
            // Vérifier le profil auprès du backend
            authService.getProfile()
              .then(profileResult => {
                if (profileResult.success) {
                  console.log('État du profil:', {
                    fromCache: profileResult.fromCache ? 'Oui' : 'Non',
                    fromApi: profileResult.fromApi ? 'Oui' : 'Non'
                  });
                  
                  // Mettre à jour l'utilisateur avec les nouvelles données
                  const updatedUser = {
                    ...normalizedUser,
                    ...profileResult.user,
                    // Conserver les permissions existantes si non fournies
                    permissions: profileResult.user.permissions || normalizedUser.permissions || []
                  };
                  
                  setUser(updatedUser);
                  
                  // Mettre à jour le stockage local si les données viennent du backend
                  if (profileResult.fromApi) {
                    localStorage.setItem('tg0810_user', JSON.stringify(updatedUser));
                  }
                }
              })
              .catch(error => {
                console.warn('Erreur lors de la vérification du profil:', error);
                // On reste connecté avec les données locales
              });
          } catch (parseError) {
            console.error('Erreur lors du parsing des données utilisateur:', parseError);
            logout();
          }
        } else {
          console.log('Aucun utilisateur connecté');
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'authentification:', error);
        localStorage.removeItem('tg0810_token');
        localStorage.removeItem('tg0810_user');
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
    
    // Écouter les changements de stockage local pour la déconnexion depuis d'autres onglets
    const handleStorageChange = (e) => {
      if (e.key === 'tg0810_token' || e.key === 'tg0810_user') {
        checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      console.log('Tentative de connexion avec:', email);
      
      // Effacer les anciennes données d'authentification
      localStorage.removeItem('tg0810_token');
      localStorage.removeItem('tg0810_user');

      // 1) Essayer d'abord le backend
      try {
        const result = await authService.login({ email, password });
        if (result && result.success) {
          // Normaliser les données utilisateur renvoyées par le backend
          const backendUser = result.user || {};
          const normalizedUser = {
            ...backendUser,
            id: backendUser.id || Date.now(),
            email: backendUser.email || email,
            name: backendUser.name || email.split('@')[0],
            role: backendUser.role || backendUser.type || 'ADMIN',
            type: backendUser.type || backendUser.role || 'ADMIN',
            permissions: backendUser.permissions || getDefaultPermissions(backendUser.role || backendUser.type || 'ADMIN'),
            isOffline: false,
          };

          // Sauvegarder/mettre à jour le stockage local (le service a déjà stocké, on s'assure de la normalisation)
          localStorage.setItem('tg0810_user', JSON.stringify(normalizedUser));

          // Mettre à jour l'état
          setUser(normalizedUser);
          setIsAuthenticated(true);

          console.log('Connexion backend réussie:', normalizedUser);
          return { success: true, user: normalizedUser, isOffline: false };
        }
      } catch (apiError) {
        console.warn('Erreur de connexion au backend:', apiError);
        // Si le backend est injoignable (pas de réponse), on pourra basculer en mode simulé
      }

      // 2) Si backend KO ou identifiants non valides, fallback mock en DEV uniquement
      const isDev = process.env.NODE_ENV === 'development';
      const foundUser = mockUsers.find(u => u.email === email && u.password === password);

      if (isDev && foundUser) {
        console.log('Connexion en mode simulé (DEV)');
        const user = {
          ...foundUser,
          id: foundUser.id || Date.now(),
          email: foundUser.email || email,
          name: foundUser.name || email.split('@')[0],
          role: foundUser.type || foundUser.role || 'ADMIN',
          type: foundUser.type || foundUser.role || 'ADMIN',
          permissions: foundUser.permissions || getDefaultPermissions(foundUser.type || 'ADMIN'),
          isOffline: true,
        };

        const mockToken = `mock-token-${Date.now()}`;
        localStorage.setItem('tg0810_token', mockToken);
        localStorage.setItem('tg0810_user', JSON.stringify(user));

        setUser(user);
        setIsAuthenticated(true);
        console.log('Connexion simulée réussie:', user);
        return { success: true, user, isOffline: true };
      }

      // 3) Échec
      return { success: false, error: 'Email ou mot de passe incorrect ou serveur indisponible' };
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return { success: false, error: 'Erreur de connexion' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    let backendResult = null;
    try {
      setLoading(true);
      
      // Essayer d'abord avec le backend
      backendResult = await authService.register(userData);
      
      if (backendResult.success) {
        return { success: true, data: backendResult.data };
      } else {
        // Fallback vers la simulation pour le développement
        const existingUser = mockUsers.find(u => u.email === userData.email);
        if (existingUser) {
          return { success: false, error: 'Cet email est déjà utilisé' };
        }

        const newUser = {
          id: Date.now(),
          ...userData,
          type: userData.type || USER_TYPES.VOLUNTEER,
          avatar: '/api/placeholder/100/100',
          permissions: getDefaultPermissions(userData.type || USER_TYPES.VOLUNTEER)
        };

        mockUsers.push(newUser);
        
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        setIsAuthenticated(true);
        localStorage.setItem('tg0810_user', JSON.stringify(userWithoutPassword));
        
        return { success: true, user: userWithoutPassword };
      }
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      return { success: false, error: backendResult?.error || 'Erreur lors de l\'inscription' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = async (updatedData) => {
    try {
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);
      localStorage.setItem('tg0810_user', JSON.stringify(updatedUser));
      return { success: true, user: updatedUser };
    } catch (error) {
      return { success: false, error: 'Erreur lors de la mise à jour' };
    }
  };

  const hasPermission = (permission) => {
    return user?.permissions?.includes(permission) || false;
  };

  const getDefaultPermissions = (userType) => {
    switch (userType) {
      case USER_TYPES.ADMIN:
        return ['manage_centers', 'manage_users', 'manage_projects', 'manage_donations'];
      case USER_TYPES.CENTER_MANAGER:
        return ['manage_own_projects', 'view_donations', 'manage_events'];
      case USER_TYPES.VOLUNTEER:
        return ['view_projects', 'join_events'];
      case USER_TYPES.DONOR:
        return ['make_donations', 'view_impact', 'comment_projects'];
      case USER_TYPES.PARTNER:
        return ['view_projects', 'create_partnerships'];
      default:
        return ['view_projects'];
    }
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateProfile,
    hasPermission,
    USER_TYPES
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
