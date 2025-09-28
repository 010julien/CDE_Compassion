import React from 'react';
import { useContent } from '../../contexts/ContentContext';
import { Image, Type, Save } from 'lucide-react';

const SiteContent = () => {
  const { content, updateHome, updateFooter } = useContent();
  const [home, setHome] = React.useState(content.home);
  const [footer, setFooter] = React.useState(content.footer);
  const [saved, setSaved] = React.useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateHome(home);
    updateFooter(footer);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="mt-16  space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Contenus du site</h1>
        <p className="text-neutral-600 dark:text-neutral-400">Textes et visuels de la page d'accueil et du pied de page.</p>
      </div>

      <form onSubmit={handleSave} className="grid lg:grid-cols-3 gap-6">
        {/* Aperçu */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card p-6">
            <div className="font-semibold mb-3">Aperçu héro</div>
            <div className="space-y-3 text-sm">
              <div className="font-medium">Titre</div>
              <div className="text-neutral-600 dark:text-neutral-300">{home.heroTitle || 'Titre héro'}</div>
              <div className="font-medium mt-3">Sous-titre</div>
              <div className="text-neutral-600 dark:text-neutral-300">{home.heroSubtitle || 'Sous-titre héro'}</div>
            </div>
          </div>
          <div className="card p-6">
            <div className="font-semibold mb-3">Aperçu footer</div>
            <div className="text-sm text-neutral-600 dark:text-neutral-300">{footer.aboutText || 'Texte de présentation en pied de page'}</div>
          </div>
        </div>

        {/* Formulaires */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2 font-semibold"><Type className="w-4 h-4" /> Accueil - Héros</div>
            <input className="input" placeholder="Titre héro" value={home.heroTitle} onChange={(e)=>setHome(h=>({...h, heroTitle: e.target.value}))} />
            <textarea className="input" rows={3} placeholder="Sous-titre héro" value={home.heroSubtitle} onChange={(e)=>setHome(h=>({...h, heroSubtitle: e.target.value}))} />
          </div>

          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2 font-semibold"><Image className="w-4 h-4" /> Visuels</div>
            <input className="input" placeholder="URL image héro" value={home.heroImage} onChange={(e)=>setHome(h=>({...h, heroImage: e.target.value}))} />
          </div>

          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2 font-semibold"><Type className="w-4 h-4" /> Pied de page</div>
            <textarea className="input" rows={4} placeholder="Texte à propos (footer)" value={footer.aboutText} onChange={(e)=>setFooter(f=>({...f, aboutText: e.target.value}))} />
          </div>

          <div className="flex justify-end gap-3">
            {saved && <div className="text-sm text-green-600">Enregistré ✓</div>}
            <button type="submit" className="btn-primary"><Save className="w-4 h-4" /> Enregistrer</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SiteContent;
