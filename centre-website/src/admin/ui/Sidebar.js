import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutGrid, MapPin, Target, Users, MessageSquare, Settings, 
  TrendingUp, X, Palette, FileText, Shield 
} from 'lucide-react';

const Sidebar = ({ open = false, onClose = () => {} }) => {
  const linkBase = 'flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200';
  const linkActive = 'bg-primary-600 text-white';
  const linkInactive = 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800';

  const items = [
    { to: '/admin', label: 'Aperçu', icon: LayoutGrid, end: true },
    { to: '/admin/centers', label: 'Centres', icon: MapPin },
    { to: '/admin/projects', label: 'Projets', icon: Target },
    { to: '/admin/analytics', label: 'Analytics', icon: TrendingUp },
    { to: '/admin/users', label: 'Utilisateurs', icon: Users },
    { to: '/admin/community', label: 'Communauté', icon: MessageSquare },
    { to: '/admin/branding', label: 'Identité', icon: Palette },
    { to: '/admin/content', label: 'Contenu', icon: FileText },
    { to: '/admin/settings', label: 'Paramètres', icon: Settings },
  ];

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed top-0 left-0 h-full hidden md:block w-72 flex-shrink-0 border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 z-40">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-lg font-bold text-neutral-900 dark:text-white">TG-0810 Admin</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">Tableau de bord</div>
              </div>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {items.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}
                onClick={onClose}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium truncate">{label}</span>
              </NavLink>
            ))}
          </nav>
          
          {/* Footer */}
          <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
            <div className="text-xs text-neutral-500 dark:text-neutral-400 text-center">
              Version 1.0.0
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm" 
            onClick={onClose}
            aria-hidden="true"
          />
          
          {/* Drawer */}
          <div className={`relative w-72 h-full bg-white dark:bg-neutral-900 shadow-2xl transform transition-transform duration-300 z-50 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-neutral-900 dark:text-white">TG-0810 Admin</div>
                      <div className="text-xs text-neutral-500 dark:text-neutral-400">Tableau de bord</div>
                    </div>
                  </div>
                  <button 
                    className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" 
                    onClick={onClose} 
                    aria-label="Fermer le menu"
                  >
                    <X className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
                  </button>
                </div>
              </div>
              
              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {items.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) => `${linkBase} ${isActive ? linkActive : linkInactive}`}
                    onClick={onClose}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium truncate">{label}</span>
                  </NavLink>
                ))}
              </nav>
              
              {/* Footer */}
              <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
                <div className="text-xs text-neutral-500 dark:text-neutral-400 text-center">
                  Version 1.0.0
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
