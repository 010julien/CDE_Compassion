import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { CentersProvider } from './contexts/CentersContext';
import { ContentProvider } from './contexts/ContentContext';
import Layout from './components/Layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Activities from './pages/Activities';
import Team from './pages/Team';
import Donate from './pages/Donate';
import Contact from './pages/Contact';
import Centers from './pages/Centers';
import CenterDetail from './pages/CenterDetail';
import Projects from './pages/Projects';
import Dashboard from './pages/Dashboard';
import Community from './pages/Community';
import ProjectSubmission from './pages/ProjectSubmission';
import ProjectDetail from './pages/ProjectDetail';
import Login from './pages/Login';
import AdminLayout from './admin/layout/AdminLayout';
import { RequireAuth, RequireRole } from './admin/routes/Guards';
import Overview from './admin/pages/Overview';
import AdminCenters from './admin/pages/Centers';
import AdminProjects from './admin/pages/Projects';
import UsersPage from './admin/pages/Users';
import AdminCommunity from './admin/pages/Community';
import AdminSettings from './admin/pages/Settings';
import Analytics from './admin/pages/Analytics';
import Branding from './admin/pages/Branding';
import SiteContent from './admin/pages/Content';

function App() {
  console.log('Rendu de l\'application, vérification de l\'authentification...');
  
  return (
    <ThemeProvider>
      <AuthProvider>
        <CentersProvider>
          <ContentProvider>
            <Router>
              <Routes>
                {/* Routes de connexion sans Layout */}
                <Route path="/login" element={<Login />} />
                <Route path="/admin/login" element={<Login />} />
                
                {/* Routes publiques avec Layout */}
                <Route element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/activities" element={<Activities />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="/donate" element={<Donate />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/centers" element={<Centers />} />
                  <Route path="/centers/:slug" element={<CenterDetail />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/:id" element={<ProjectDetail />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/submit-project" element={<ProjectSubmission />} />
                </Route>
                
                {/* Routes protégées Admin */}
                <Route path="/admin" element={
                  <RequireAuth>
                    <RequireRole role="ADMIN">
                      <AdminLayout />
                    </RequireRole>
                  </RequireAuth>
                }>
                  <Route index element={<Overview />} />
                  <Route path="centers" element={<AdminCenters />} />
                  <Route path="projects" element={<AdminProjects />} />
                  <Route path="users" element={<UsersPage />} />
                  <Route path="community" element={<AdminCommunity />} />
                  <Route path="settings" element={<AdminSettings />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="branding" element={<Branding />} />
                  <Route path="content" element={<SiteContent />} />
                </Route>
              </Routes>
            </Router>
          </ContentProvider>
        </CentersProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
