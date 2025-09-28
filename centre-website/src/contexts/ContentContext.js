import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const KEY = 'tg0810_site_content_v1';

const defaultState = {
  branding: {
    siteTitle: 'TG-0810',
    tagline: 'Solidarité • Impact • Communautés',
    logoUrl: '',
    faviconUrl: '',
    primaryColor: '#2563eb',
    accentColor: '#f59e0b',
  },
  home: {
    heroTitle: 'Ensemble, changeons des vies',
    heroSubtitle: 'Nous œuvrons pour un avenir meilleur à travers nos centres et projets.',
    heroImage: '',
  },
  footer: {
    aboutText: 'TG-0810 est une organisation dédiée au développement social et communautaire.',
  },
};

const ContentContext = createContext();

export const useContent = () => {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
};

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(defaultState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setContent({ ...defaultState, ...parsed });
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(content));
    } catch {}
  }, [content]);

  const updateBranding = (updates) => setContent((prev) => ({ ...prev, branding: { ...prev.branding, ...updates } }));
  const updateHome = (updates) => setContent((prev) => ({ ...prev, home: { ...prev.home, ...updates } }));
  const updateFooter = (updates) => setContent((prev) => ({ ...prev, footer: { ...prev.footer, ...updates } }));

  const value = useMemo(() => ({ content, updateBranding, updateHome, updateFooter }), [content]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
};

export default ContentContext;
