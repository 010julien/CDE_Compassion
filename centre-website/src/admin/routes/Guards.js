import React, { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export const RequireAuth = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);
  const isLoginPage = location.pathname === '/admin/login' || location.pathname === '/login';
  const hasLocalAuth = (() => {
    try {
      return !!localStorage.getItem('tg0810_token') && !!localStorage.getItem('tg0810_user');
    } catch (_) {
      return false;
    }
  })();
  const justLoggedIn = (() => {
    try {
      const ts = Number(sessionStorage.getItem('tg0810_just_logged_in')) || 0;
      return ts && (Date.now() - ts) < 5000; // 5s de grâce après login
    } catch (_) {
      return false;
    }
  })();

  // Effet pour gérer la vérification de l'authentification
  useEffect(() => {
    // Si on est sur la page de login, on ne fait pas de vérification
    if (isLoginPage) {
      setIsChecking(false);
      return;
    }

    // Sinon, on attend que le chargement soit terminé
    if (!loading) {
      const timer = setTimeout(() => {
        setIsChecking(false);
      }, 250);

      return () => clearTimeout(timer);
    }
  }, [loading, isLoginPage]);

  // Pendant la vérification, afficher un écran de chargement
  if (isChecking || (loading && !isLoginPage)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  // Si l'utilisateur n'est pas authentifié et n'est pas sur la page de login
  // Si on a des infos locales (token + user) mais que l'état React n'est pas encore prêt,
  // on affiche un écran de chargement et on évite une redirection prématurée
  if (!isAuthenticated && !isLoginPage && (loading || isChecking || hasLocalAuth || justLoggedIn)) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Initialisation de la session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated && !isLoginPage) {
    console.log('Redirection vers la page de connexion depuis:', location.pathname);
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }
  
  // Si l'utilisateur est authentifié et est sur la page de login, le rediriger vers le tableau de bord
  if (isAuthenticated && isLoginPage) {
    console.log('Utilisateur déjà connecté, redirection vers /admin');
    return <Navigate to="/admin" replace />;
  }
  
  // Si l'utilisateur est authentifié, afficher le contenu protégé
  console.log('Accès autorisé à la route protégée:', location.pathname);
  return children || <Outlet />;
};

export const RequireRole = ({ role, children }) => {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Si l'utilisateur n'est pas authentifié, rediriger vers la page de connexion
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Si l'utilisateur n'a pas le bon rôle, rediriger vers la page d'accueil
  const effectiveRole = user?.role || user?.type; // compatibilité: certains utilisateurs peuvent n'avoir que 'type'
  if (!user || (role && effectiveRole !== role)) {
    console.warn(`Accès refusé : l'utilisateur n'a pas le rôle requis (${role})`);
    return <Navigate to="/" state={{ from: location }} replace />;
  }
  
  // Si l'utilisateur a le bon rôle, afficher le contenu protégé
  return children || <Outlet />;
};
