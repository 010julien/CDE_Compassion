import React from 'react';
import { useContent } from '../../contexts/ContentContext';
import { Image, Type, Palette, Save } from 'lucide-react';

const Branding = () => {
  const { content, updateBranding } = useContent();
  const [form, setForm] = React.useState(content.branding);
  const [saved, setSaved] = React.useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateBranding(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="mt-16  space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold">Identité visuelle</h1>
        <p className="text-neutral-600 dark:text-neutral-400">Logo, couleurs et éléments de marque.</p>
      </div>

      <form onSubmit={handleSave} className="grid lg:grid-cols-3 gap-6">
        {/* Preview */}
        <div className="lg:col-span-1">
          <div className="card p-6 flex flex-col items-center text-center gap-4">
            <div className="w-24 h-24 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center overflow-hidden">
              {form.logoUrl ? (
                <img src={form.logoUrl} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <Image className="w-8 h-8 text-neutral-400" />
              )}
            </div>
            <div>
              <div className="text-xl font-bold">{form.siteTitle || 'TG-0810'}</div>
              <div className="text-sm text-neutral-500">{form.tagline || 'Solidarité • Impact • Communautés'}</div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2 font-semibold"><Type className="w-4 h-4" /> Texte</div>
            <input className="input" placeholder="Nom du site" value={form.siteTitle} onChange={(e)=>setForm(f=>({...f, siteTitle: e.target.value}))} />
            <input className="input" placeholder="Slogan" value={form.tagline} onChange={(e)=>setForm(f=>({...f, tagline: e.target.value}))} />
          </div>

          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2 font-semibold"><Image className="w-4 h-4" /> Images</div>
            <input className="input" placeholder="URL du logo" value={form.logoUrl} onChange={(e)=>setForm(f=>({...f, logoUrl: e.target.value}))} />
            <input className="input" placeholder="URL du favicon" value={form.faviconUrl} onChange={(e)=>setForm(f=>({...f, faviconUrl: e.target.value}))} />
          </div>

          <div className="card p-6 space-y-4">
            <div className="flex items-center gap-2 font-semibold"><Palette className="w-4 h-4" /> Couleurs</div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <input type="color" className="h-10 w-14 rounded-xl border" value={form.primaryColor} onChange={(e)=>setForm(f=>({...f, primaryColor: e.target.value}))} />
                <input className="input" placeholder="#2563eb" value={form.primaryColor} onChange={(e)=>setForm(f=>({...f, primaryColor: e.target.value}))} />
              </div>
              <div className="flex items-center gap-3">
                <input type="color" className="h-10 w-14 rounded-xl border" value={form.accentColor} onChange={(e)=>setForm(f=>({...f, accentColor: e.target.value}))} />
                <input className="input" placeholder="#f59e0b" value={form.accentColor} onChange={(e)=>setForm(f=>({...f, accentColor: e.target.value}))} />
              </div>
            </div>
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

export default Branding;
