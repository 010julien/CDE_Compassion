import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../ui/Sidebar';
import Topbar from '../ui/Topbar';
import { useAuth } from '../../contexts/AuthContext';

const AdminLayout = () => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    console.log('AdminLayout - Chemin actuel:', location.pathname);
    console.log('AdminLayout - Utilisateur authentifié:', isAuthenticated, user);
  }, [location, isAuthenticated, user]);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 flex">
      {/* Sidebar */}
      <Sidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
      
      {/* Main content area */}
      <div className="flex-1 flex flex-col md:ml-72">
        {/* Topbar */}
        <Topbar onMenuClick={() => setMobileOpen((v) => !v)} />
        
        {/* Main content */}
        <main className="flex-1 pt-16 p-4 sm:p-6 lg:p-8 overflow-auto">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
