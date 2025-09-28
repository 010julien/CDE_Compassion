import React from 'react';
import { Palette, Shield, Globe, Save } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import ConnectionTest from '../components/ConnectionTest';

const AdminSettings = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="mt-16  space-y-8">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Paramètres</h1>
        <p className="text-neutral-600 dark:text-neutral-400">Configurer l'apparence et les préférences globales.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <Palette className="w-5 h-5 text-white" />
            </div>
            <div className="font-semibold">Apparence</div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Thème</div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">Actuel: {isDark ? 'Sombre' : 'Clair'}</div>
            </div>
            <button className="btn-secondary" onClick={toggleTheme}>Basculer</button>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div className="font-semibold">SEO (placeholder)</div>
          </div>
          <div className="space-y-3">
            <input className="input" placeholder="Titre du site" />
            <input className="input" placeholder="Description" />
            <button className="btn-primary"><Save className="w-4 h-4" /> Enregistrer</button>
          </div>
        </div>

        <div className="card p-6 md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="font-semibold">Sécurité (placeholder)</div>
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-400">Options de sécurité à implémenter (auth forte, rôles, logs d'accès...).</div>
        </div>
      </div>

      {/* Section Test de Connexion Backend */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Diagnostic Système</h2>
        <ConnectionTest />
      </div>
    </div>
  );
};

export default AdminSettings;
