import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Sun, Moon, Bell, LogOut, Menu, Search } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const Topbar = ({ onMenuClick = () => {} }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between fixed top-0 right-0 left-0 md:left-72 z-40 backdrop-blur-xl bg-white/80 dark:bg-neutral-900/80 border-b border-neutral-200 dark:border-neutral-800">
      <div className="px-3 sm:px-6 lg:px-8 h-16 flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          onClick={onMenuClick}
          aria-label="Ouvrir le menu"
        >
          <Menu className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
        </button>

        {/* Search bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Title / welcome - Mobile only */}
        <div className="md:hidden font-semibold flex-1 text-neutral-900 dark:text-white">
          Bienvenue{user?.name ? `, ${user.name}` : ''}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" aria-label="Notifications">
            <Bell className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            aria-label="Basculer le thème"
          >
            {isDark ? 
              <Sun className="w-5 h-5 text-neutral-600 dark:text-neutral-400" /> : 
              <Moon className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
            }
          </button>

          {/* User menu */}
          <div className="flex items-center gap-3 ml-2 pl-2 border-l border-neutral-200 dark:border-neutral-700">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-medium text-neutral-900 dark:text-white">
                {user?.name || 'Admin'}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                Administrateur
              </div>
            </div>
            <button 
              className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" 
              onClick={logout} 
              aria-label="Déconnexion"
            >
              <LogOut className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
