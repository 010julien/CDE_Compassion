import React from 'react';
import { useCenters } from '../../contexts/CentersContext';
import { Link } from 'react-router-dom';
import { Plus, MapPin, Users, Target as TargetIcon, Edit2, X } from 'lucide-react';

const AdminCenters = () => {
  const { centers, addCenter, updateCenter } = useCenters();
  const [showCreate, setShowCreate] = React.useState(false);
  const [showEdit, setShowEdit] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState({
    name: '',
    city: '',
    region: '',
    email: '',
    phone: '',
    description: ''
  });

  const resetForm = () => setForm({ name: '', city: '', region: '', email: '', phone: '', description: '' });

  const openCreate = () => { resetForm(); setShowCreate(true); };
  const openEdit = (center) => {
    setEditing(center);
    setForm({
      name: center.name || '',
      city: center.city || '',
      region: center.region || '',
      email: center.email || '',
      phone: center.phone || '',
      description: center.description || ''
    });
    setShowEdit(true);
  };

  const handleSubmitCreate = (e) => {
    e.preventDefault();
    if (!form.name || !form.city || !form.region) return;
    addCenter(form);
    setShowCreate(false);
    resetForm();
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    if (!editing) return;
    updateCenter(editing.id, form);
    setShowEdit(false);
    setEditing(null);
  };

  return (
    <div className="mt-16  space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Centres</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Gérez les centres et leurs informations.</p>
        </div>
        <button className="btn-primary btn-md" onClick={openCreate}>
          <Plus className="w-5 h-5" />
          Nouveau centre
        </button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {centers.map((center) => (
          <div key={center.id} className="card p-6">
            <div className="flex items-start gap-4">
              <img src={center.image} alt={center.name} className="w-20 h-20 rounded-xl object-cover" />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">{center.name}</h3>
                  <Link to={`/centers/${center.slug}`} className="text-primary-600 dark:text-primary-400 hover:underline text-sm">Voir</Link>
                </div>
                <div className="mt-2 space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {center.city}, {center.region}</div>
                  <div className="flex items-center gap-2"><Users className="w-4 h-4" /> {center.stats.volunteers} bénévoles</div>
                  <div className="flex items-center gap-2"><TargetIcon className="w-4 h-4" /> {center.stats.projects} projets</div>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="btn-secondary btn-sm" onClick={() => openEdit(center)}>
                <Edit2 className="w-4 h-4" /> 
                Modifier
              </button>
              <button className="btn-danger btn-sm">
                Désactiver
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCreate(false)} />
          <div className="relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl w-full max-w-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="font-semibold">Nouveau centre</div>
              <button className="btn-ghost btn-sm" onClick={() => setShowCreate(false)} aria-label="Fermer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitCreate} className="px-6 py-4 grid sm:grid-cols-2 gap-4">
              <input className="input" placeholder="Nom du centre *" value={form.name} onChange={(e) => setForm(f => ({...f, name: e.target.value}))} required />
              <input className="input" placeholder="Ville *" value={form.city} onChange={(e) => setForm(f => ({...f, city: e.target.value}))} required />
              <input className="input" placeholder="Région *" value={form.region} onChange={(e) => setForm(f => ({...f, region: e.target.value}))} required />
              <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm(f => ({...f, email: e.target.value}))} />
              <input className="input" placeholder="Téléphone" value={form.phone} onChange={(e) => setForm(f => ({...f, phone: e.target.value}))} />
              <textarea className="input sm:col-span-2" rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm(f => ({...f, description: e.target.value}))} />
              <div className="sm:col-span-2 flex justify-end gap-3 pt-4">
                <button type="button" className="btn-ghost btn-md" onClick={() => setShowCreate(false)}>Annuler</button>
                <button type="submit" className="btn-success btn-md">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowEdit(false)} />
          <div className="relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl w-full max-w-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="font-semibold">Modifier le centre</div>
              <button className="btn-ghost btn-sm" onClick={() => setShowEdit(false)} aria-label="Fermer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmitEdit} className="px-6 py-4 grid sm:grid-cols-2 gap-4">
              <input className="input" placeholder="Nom du centre *" value={form.name} onChange={(e) => setForm(f => ({...f, name: e.target.value}))} required />
              <input className="input" placeholder="Ville *" value={form.city} onChange={(e) => setForm(f => ({...f, city: e.target.value}))} required />
              <input className="input" placeholder="Région *" value={form.region} onChange={(e) => setForm(f => ({...f, region: e.target.value}))} required />
              <input className="input" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm(f => ({...f, email: e.target.value}))} />
              <input className="input" placeholder="Téléphone" value={form.phone} onChange={(e) => setForm(f => ({...f, phone: e.target.value}))} />
              <textarea className="input sm:col-span-2" rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm(f => ({...f, description: e.target.value}))} />
              <div className="sm:col-span-2 flex justify-end gap-3 pt-4">
                <button type="button" className="btn-ghost btn-md" onClick={() => setShowEdit(false)}>Annuler</button>
                <button type="submit" className="btn-success btn-md">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCenters;
