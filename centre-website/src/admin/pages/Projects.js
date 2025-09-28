import React from 'react';
import { useCenters } from '../../contexts/CentersContext';
import { Link } from 'react-router-dom';
import { Plus, Target, MapPin, Users, Edit2, X } from 'lucide-react';

const AdminProjects = () => {
  const { projects, centers, addProject, updateProject } = useCenters();
  const [showCreate, setShowCreate] = React.useState(false);
  const [showEdit, setShowEdit] = React.useState(false);
  const [editing, setEditing] = React.useState(null);
  const [form, setForm] = React.useState({
    title: '',
    centerId: '',
    category: 'education',
    targetAmount: 0,
    startDate: '',
    endDate: '',
    description: '',
    image: ''
  });

  const resetForm = () => setForm({ title: '', centerId: '', category: 'education', targetAmount: 0, startDate: '', endDate: '', description: '', image: '' });
  const openCreate = () => { resetForm(); setShowCreate(true); };
  const openEdit = (p) => {
    setEditing(p);
    setForm({
      title: p.title || '',
      centerId: p.centerId || '',
      category: p.category || 'education',
      targetAmount: p.targetAmount || 0,
      startDate: p.startDate || '',
      endDate: p.endDate || '',
      description: p.description || '',
      image: p.image || ''
    });
    setShowEdit(true);
  };

  const handleSubmitCreate = (e) => {
    e.preventDefault();
    if (!form.title || !form.centerId || !form.category || !form.targetAmount) return;
    addProject({
      ...form,
      centerId: parseInt(form.centerId, 10),
      targetAmount: parseInt(form.targetAmount, 10) || 0,
      raisedAmount: 0,
      status: 'pending',
    });
    setShowCreate(false);
    resetForm();
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    if (!editing) return;
    updateProject(editing.id, {
      ...form,
      centerId: parseInt(form.centerId, 10),
      targetAmount: parseInt(form.targetAmount, 10) || 0,
    });
    setShowEdit(false);
    setEditing(null);
  };

  return (
    <div className="mt-16  space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold">Projets</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Gérez les projets et leur avancement.</p>
        </div>
        <button className="btn-primary" onClick={openCreate}>
          <Plus className="w-4 h-4" />
          Nouveau projet
        </button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project) => {
          const center = centers.find(c => c.id === project.centerId);
          const progress = Math.min((project.raisedAmount / project.targetAmount) * 100, 100);
          return (
            <div key={project.id} className="card p-6">
              <img src={project.image} alt={project.title} className="w-full h-40 object-cover rounded-xl mb-4" />
              <div className="font-semibold text-lg mb-1">{project.title}</div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-3">{center?.name}</div>
              <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2 mb-2">
                <div className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
              </div>
              <div className="text-right text-sm font-medium mb-3">{progress.toFixed(0)}%</div>
              <div className="flex gap-2">
                <Link to={`/projects/${project.slug}`} className="btn-secondary btn-sm">Voir</Link>
                <button className="btn-ghost btn-sm" onClick={() => openEdit(project)}><Edit2 className="w-4 h-4" /> Modifier</button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowCreate(false)} />
          <div className="relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl w-full max-w-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="font-semibold">Nouveau projet</div>
              <button className="p-2" onClick={() => setShowCreate(false)} aria-label="Fermer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmitCreate} className="px-6 py-4 grid sm:grid-cols-2 gap-4">
              <input className="input sm:col-span-2" placeholder="Titre du projet *" value={form.title} onChange={(e)=>setForm(f=>({...f, title: e.target.value}))} required />
              <select className="input" value={form.centerId} onChange={(e)=>setForm(f=>({...f, centerId: e.target.value}))} required>
                <option value="">Centre *</option>
                {centers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select className="input" value={form.category} onChange={(e)=>setForm(f=>({...f, category: e.target.value}))}>
                <option value="education">Éducation</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="professional">Professionnel</option>
              </select>
              <input className="input" type="number" min="0" placeholder="Objectif (XOF) *" value={form.targetAmount} onChange={(e)=>setForm(f=>({...f, targetAmount: e.target.value}))} required />
              <input className="input" type="date" placeholder="Début" value={form.startDate} onChange={(e)=>setForm(f=>({...f, startDate: e.target.value}))} />
              <input className="input" type="date" placeholder="Fin" value={form.endDate} onChange={(e)=>setForm(f=>({...f, endDate: e.target.value}))} />
              <input className="input sm:col-span-2" placeholder="URL image" value={form.image} onChange={(e)=>setForm(f=>({...f, image: e.target.value}))} />
              <textarea className="input sm:col-span-2" rows={4} placeholder="Description" value={form.description} onChange={(e)=>setForm(f=>({...f, description: e.target.value}))} />
              <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                <button type="button" className="btn-ghost" onClick={() => setShowCreate(false)}>Annuler</button>
                <button type="submit" className="btn-primary">Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowEdit(false)} />
          <div className="relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xl w-full max-w-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div className="font-semibold">Modifier le projet</div>
              <button className="p-2" onClick={() => setShowEdit(false)} aria-label="Fermer"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmitEdit} className="px-6 py-4 grid sm:grid-cols-2 gap-4">
              <input className="input sm:col-span-2" placeholder="Titre du projet *" value={form.title} onChange={(e)=>setForm(f=>({...f, title: e.target.value}))} required />
              <select className="input" value={form.centerId} onChange={(e)=>setForm(f=>({...f, centerId: e.target.value}))} required>
                <option value="">Centre *</option>
                {centers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <select className="input" value={form.category} onChange={(e)=>setForm(f=>({...f, category: e.target.value}))}>
                <option value="education">Éducation</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="professional">Professionnel</option>
              </select>
              <input className="input" type="number" min="0" placeholder="Objectif (XOF) *" value={form.targetAmount} onChange={(e)=>setForm(f=>({...f, targetAmount: e.target.value}))} required />
              <input className="input" type="date" placeholder="Début" value={form.startDate} onChange={(e)=>setForm(f=>({...f, startDate: e.target.value}))} />
              <input className="input" type="date" placeholder="Fin" value={form.endDate} onChange={(e)=>setForm(f=>({...f, endDate: e.target.value}))} />
              <input className="input sm:col-span-2" placeholder="URL image" value={form.image} onChange={(e)=>setForm(f=>({...f, image: e.target.value}))} />
              <textarea className="input sm:col-span-2" rows={4} placeholder="Description" value={form.description} onChange={(e)=>setForm(f=>({...f, description: e.target.value}))} />
              <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
                <button type="button" className="btn-ghost" onClick={() => setShowEdit(false)}>Annuler</button>
                <button type="submit" className="btn-primary">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProjects;
