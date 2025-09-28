import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, MessageSquare, Plus, BarChart3, 
  ChevronDown, ChevronRight, Target, Calendar,
  FileText, Lightbulb, Award, Settings, Home,
  Info, MapPin, Phone, Heart, Menu, X
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const SubHeader = () => {
  const location = useLocation();
  const { user, isAuthenticated, USER_TYPES } = useAuth() || {};
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Navigation secondaire - toujours visible
  const secondaryNavigation = [
    { 
      name: 'Communauté', 
      href: '/community', 
      icon: MessageSquare,
      description: 'Espace collaboratif et discussions',
      color: 'text-blue-600 dark:text-blue-400'
    },
    { 
      name: 'Projets', 
      href: '/projects', 
      icon: Target,
      description: 'Découvrir nos projets',
      color: 'text-green-600 dark:text-green-400'
    },
    { 
      name: 'Centres', 
      href: '/centers', 
      icon: MapPin,
      description: 'Nos centres partenaires',
      color: 'text-purple-600 dark:text-purple-400'
    }
  ];

  // Actions rapides selon l'utilisateur
  const quickActions = [
    ...(isAuthenticated ? [
      { 
        name: 'Dashboard', 
        href: '/dashboard', 
        icon: BarChart3,
        description: 'Tableau de bord personnel',
        color: 'text-orange-600 dark:text-orange-400'
      }
    ] : []),
    ...(isAuthenticated && user && (user.type === USER_TYPES?.CENTER_MANAGER || user.type === USER_TYPES?.ADMIN) ? [
      { 
        name: 'Nouveau Projet', 
        href: '/submit-project', 
        icon: Plus,
        description: 'Soumettre un projet',
        color: 'text-primary-600 dark:text-primary-400',
        isButton: true
      }
    ] : [])
  ];

  const isActive = (href) => {
    const basePath = href.split('?')[0];
    return location.pathname === basePath || location.pathname.startsWith(basePath + '/');
  };

  return (
    <div className="p-5 bg-gradient-to-r from-neutral-50 to-white dark:from-neutral-800 dark:to-neutral-900 border-b border-neutral-200 dark:border-neutral-700 shadow-sm sticky top-20 z-40">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          {/* Navigation principale */}
          <div className="hidden lg:flex items-center gap-2">
            {secondaryNavigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 hover:scale-105 ${
                    active
                      ? 'bg-white dark:bg-neutral-800 shadow-md border border-neutral-200 dark:border-neutral-600'
                      : 'hover:bg-white/50 dark:hover:bg-neutral-800/50'
                  }`}
                  title={item.description}
                >
                  <div className={`p-2 rounded-lg ${active ? 'bg-gradient-to-br from-primary-500 to-primary-600' : 'bg-neutral-100 dark:bg-neutral-700'} transition-all duration-300 group-hover:scale-110`}>
                    <Icon className={`w-4 h-4 ${active ? 'text-white' : item.color}`} />
                  </div>
                  <div>
                    <div className={`font-medium ${active ? 'text-neutral-900 dark:text-white' : 'text-neutral-700 dark:text-neutral-300'}`}>
                      {item.name}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {item.description}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Actions rapides */}
          <div className="hidden lg:flex items-center gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              const active = isActive(action.href);
              
              if (action.isButton) {
                return (
                  <Link
                    key={action.name}
                    to={action.href}
                    className="btn-primary flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{action.name}</span>
                  </Link>
                );
              }

              return (
                <Link
                  key={action.name}
                  to={action.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
                    active
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700'
                  }`}
                  title={action.description}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{action.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Menu mobile */}
          <div className="lg:hidden flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-neutral-900 dark:text-white">Navigation</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">Accès rapide</div>
              </div>
            </div>
            
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="p-2 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors duration-200"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menu mobile déroulant */}
        {showMobileMenu && (
          <div className="lg:hidden border-t border-neutral-200 dark:border-neutral-700 py-4 space-y-2">
            {[...secondaryNavigation, ...quickActions].map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setShowMobileMenu(false)}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
                    active
                      ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${active ? 'bg-primary-100 dark:bg-primary-800' : 'bg-neutral-100 dark:bg-neutral-700'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-medium">{item.name}</div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {item.description}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubHeader;
