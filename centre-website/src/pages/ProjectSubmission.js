import React, { useState } from 'react';
import { 
  Upload, Save, ArrowLeft, Target, Users, DollarSign, 
  Calendar, MapPin, FileText, Image, AlertCircle 
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { useAuth } from '../contexts/AuthContext';
import { useCenters } from '../contexts/CentersContext';

const ProjectSubmission = () => {
  const { user, USER_TYPES } = useAuth();
  const { centers, addProject } = useCenters();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    targetAmount: '',
    duration: '',
    beneficiaries: '',
    location: '',
    centerId: user?.type === USER_TYPES.CENTER_MANAGER ? user.centerId : '',
    objectives: [''],
    activities: [''],
    budget: [{ item: '', amount: '' }],
    images: []
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'Éducation',
    'Santé',
    'Développement économique',
    'Infrastructure',
    'Environnement',
    'Formation professionnelle',
    'Aide d\'urgence',
    'Autre'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], field === 'budget' ? { item: '', amount: '' } : '']
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleBudgetChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      budget: prev.budget.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) newErrors.title = 'Le titre est requis';
    if (!formData.description.trim()) newErrors.description = 'La description est requise';
    if (!formData.category) newErrors.category = 'La catégorie est requise';
    if (!formData.targetAmount || formData.targetAmount <= 0) {
      newErrors.targetAmount = 'Le montant cible doit être supérieur à 0';
    }
    if (!formData.duration || formData.duration <= 0) {
      newErrors.duration = 'La durée doit être supérieure à 0';
    }
    if (!formData.beneficiaries || formData.beneficiaries <= 0) {
      newErrors.beneficiaries = 'Le nombre de bénéficiaires doit être supérieur à 0';
    }
    if (!formData.location.trim()) newErrors.location = 'La localisation est requise';
    if (user?.type === USER_TYPES.ADMIN && !formData.centerId) {
      newErrors.centerId = 'Le centre est requis';
    }

    // Validation des objectifs
    const validObjectives = formData.objectives.filter(obj => obj.trim() !== '');
    if (validObjectives.length === 0) {
      newErrors.objectives = 'Au moins un objectif est requis';
    }

    // Validation des activités
    const validActivities = formData.activities.filter(act => act.trim() !== '');
    if (validActivities.length === 0) {
      newErrors.activities = 'Au moins une activité est requise';
    }

    // Validation du budget
    const validBudgetItems = formData.budget.filter(item => item.item.trim() !== '' && item.amount > 0);
    if (validBudgetItems.length === 0) {
      newErrors.budget = 'Au moins un poste budgétaire est requis';
    }

    // Vérification de la cohérence du budget
    const totalBudget = formData.budget.reduce((total, item) => total + (parseFloat(item.amount) || 0), 0);
    const targetAmount = parseFloat(formData.targetAmount) || 0;
    if (totalBudget > 0 && targetAmount > 0 && Math.abs(totalBudget - targetAmount) > targetAmount * 0.05) {
      newErrors.budgetMismatch = 'Le total du budget détaillé doit correspondre au montant cible (±5%)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      // Clean up form data before submission
      const cleanedData = {
        ...formData,
        objectives: formData.objectives.filter(obj => obj.trim() !== ''),
        activities: formData.activities.filter(act => act.trim() !== ''),
        budget: formData.budget.filter(item => item.item.trim() !== '' && item.amount > 0),
        targetAmount: parseFloat(formData.targetAmount),
        duration: parseInt(formData.duration),
        beneficiaries: parseInt(formData.beneficiaries)
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Here you would normally submit to your API
      console.log('Project submitted:', cleanedData);
      
      // Add project to context (simulation)
      // In a real app, this would be handled by the API response
      if (addProject) {
        addProject(cleanedData);
      }
      
      // Show success message (you could add a toast notification here)
      alert('Projet soumis avec succès! Il sera examiné par notre équipe.');
      
      // Redirect to dashboard or projects page
      navigate('/dashboard');
    } catch (error) {
      console.error('Error submitting project:', error);
      alert('Erreur lors de la soumission du projet. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Redirect if user is not authorized
  if (!user || (user.type !== USER_TYPES.CENTER_MANAGER && user.type !== USER_TYPES.ADMIN)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Accès restreint
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">
            Vous devez être gestionnaire de centre ou administrateur pour soumettre un projet.
          </p>
          <Link to="/dashboard" className="btn-primary">
            Retour au tableau de bord
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title="Soumettre un projet"
        description="Soumettez votre projet pour obtenir un financement et du soutien de la communauté TG-0810."
        keywords="projet, soumission, financement, collaboration"
      />
      
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pt-20">
        <div className="container py-8">
          {/* Header */}
          <MotionWrapper animation="fade-in-up">
            <div className="mb-8">
              <Link 
                to="/dashboard" 
                className="inline-flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Retour au tableau de bord
              </Link>
              <h1 className="text-3xl font-bold text-neutral-900 dark:text-white font-heading mb-2">
                Soumettre un nouveau projet
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Remplissez le formulaire ci-dessous pour soumettre votre projet à la communauté.
              </p>
            </div>
          </MotionWrapper>

          <form onSubmit={handleSubmit} className="max-w-4xl">
            {/* Informations générales */}
            <MotionWrapper animation="fade-in-up" delay={100}>
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 mb-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Informations générales
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Titre du projet *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.title ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                      } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      placeholder="Nom de votre projet"
                    />
                    {errors.title && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Catégorie *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.category ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                      } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                    >
                      <option value="">Sélectionner une catégorie</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.category}
                      </p>
                    )}
                  </div>

                  {user?.type === USER_TYPES.ADMIN && (
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                        Centre partenaire *
                      </label>
                      <select
                        name="centerId"
                        value={formData.centerId}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.centerId ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                        } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      >
                        <option value="">Sélectionner un centre</option>
                        {centers.map(center => (
                          <option key={center.id} value={center.id}>{center.name}</option>
                        ))}
                      </select>
                      {errors.centerId && (
                        <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {errors.centerId}
                        </p>
                      )}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Localisation *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.location ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                      } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      placeholder="Ville, région, pays"
                    />
                    {errors.location && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.location}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Description du projet *
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.description ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                    } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                    placeholder="Décrivez votre projet, ses objectifs et son impact attendu..."
                  />
                  {errors.description && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>
            </MotionWrapper>

            {/* Détails financiers */}
            <MotionWrapper animation="fade-in-up" delay={200}>
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 mb-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Détails financiers et temporels
                </h2>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Montant cible (XOF) *
                    </label>
                    <input
                      type="number"
                      name="targetAmount"
                      value={formData.targetAmount}
                      onChange={handleInputChange}
                      min="0"
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.targetAmount ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                      } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      placeholder="500000"
                    />
                    {errors.targetAmount && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.targetAmount}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Durée (mois) *
                    </label>
                    <input
                      type="number"
                      name="duration"
                      value={formData.duration}
                      onChange={handleInputChange}
                      min="1"
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.duration ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                      } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      placeholder="12"
                    />
                    {errors.duration && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.duration}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Bénéficiaires directs *
                    </label>
                    <input
                      type="number"
                      name="beneficiaries"
                      value={formData.beneficiaries}
                      onChange={handleInputChange}
                      min="1"
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.beneficiaries ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'
                      } bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                      placeholder="100"
                    />
                    {errors.beneficiaries && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.beneficiaries}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </MotionWrapper>

            {/* Objectifs du projet */}
            <MotionWrapper animation="fade-in-up" delay={300}>
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 mb-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Objectifs du projet
                </h2>
                
                <div className="space-y-4">
                  {formData.objectives.map((objective, index) => (
                    <div key={index} className="flex gap-3">
                      <input
                        type="text"
                        value={objective}
                        onChange={(e) => handleArrayChange('objectives', index, e.target.value)}
                        className="flex-1 px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder={`Objectif ${index + 1}`}
                      />
                      {formData.objectives.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayItem('objectives', index)}
                          className="px-3 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors duration-200"
                        >
                          <AlertCircle className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => addArrayItem('objectives')}
                    className="w-full px-4 py-3 border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 rounded-xl hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    + Ajouter un objectif
                  </button>
                  
                  {errors.objectives && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.objectives}
                    </p>
                  )}
                </div>
              </div>
            </MotionWrapper>

            {/* Activités et chronologie */}
            <MotionWrapper animation="fade-in-up" delay={400}>
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 mb-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  Activités et chronologie
                </h2>
                
                <div className="space-y-4">
                  {formData.activities.map((activity, index) => (
                    <div key={index} className="flex gap-3">
                      <input
                        type="text"
                        value={activity}
                        onChange={(e) => handleArrayChange('activities', index, e.target.value)}
                        className="flex-1 px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder={`Activité ${index + 1} (ex: Formation initiale - Mois 1-2)`}
                      />
                      {formData.activities.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeArrayItem('activities', index)}
                          className="px-3 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors duration-200"
                        >
                          <AlertCircle className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => addArrayItem('activities')}
                    className="w-full px-4 py-3 border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 rounded-xl hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    + Ajouter une activité
                  </button>
                  
                  {errors.activities && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.activities}
                    </p>
                  )}
                </div>
              </div>
            </MotionWrapper>

            {/* Budget détaillé */}
            <MotionWrapper animation="fade-in-up" delay={500}>
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 mb-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
                  Budget détaillé
                </h2>
                
                <div className="space-y-4">
                  {formData.budget.map((budgetItem, index) => (
                    <div key={index} className="grid md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={budgetItem.item}
                        onChange={(e) => handleBudgetChange(index, 'item', e.target.value)}
                        className="px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Poste budgétaire (ex: Matériel pédagogique)"
                      />
                      <div className="flex gap-3">
                        <input
                          type="number"
                          value={budgetItem.amount}
                          onChange={(e) => handleBudgetChange(index, 'amount', e.target.value)}
                          className="flex-1 px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Montant (XOF)"
                          min="0"
                        />
                        {formData.budget.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeArrayItem('budget', index)}
                            className="px-3 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors duration-200"
                          >
                            <AlertCircle className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  <button
                    type="button"
                    onClick={() => addArrayItem('budget')}
                    className="w-full px-4 py-3 border-2 border-dashed border-neutral-300 dark:border-neutral-600 text-neutral-600 dark:text-neutral-400 rounded-xl hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
                  >
                    + Ajouter un poste budgétaire
                  </button>
                  
                  {/* Résumé du budget */}
                  <div className="mt-6 p-4 bg-neutral-50 dark:bg-neutral-700 rounded-xl">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-neutral-700 dark:text-neutral-300">
                        Total calculé:
                      </span>
                      <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                        {formData.budget.reduce((total, item) => total + (parseFloat(item.amount) || 0), 0).toLocaleString()} XOF
                      </span>
                    </div>
                    {formData.targetAmount && (
                      <div className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {formData.budget.reduce((total, item) => total + (parseFloat(item.amount) || 0), 0) !== parseFloat(formData.targetAmount) && (
                          <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            Le total ne correspond pas au montant cible ({parseFloat(formData.targetAmount).toLocaleString()} XOF)
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  
                  {errors.budget && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.budget}
                    </p>
                  )}
                  
                  {errors.budgetMismatch && (
                    <p className="text-amber-600 dark:text-amber-400 text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.budgetMismatch}
                    </p>
                  )}
                </div>
              </div>
            </MotionWrapper>

            {/* Images du projet */}
            <MotionWrapper animation="fade-in-up" delay={600}>
              <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-soft p-6 mb-6">
                <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-6 flex items-center gap-2">
                  <Image className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  Images du projet
                </h2>
                
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded-xl p-8 text-center">
                    <Upload className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Télécharger des images
                    </h3>
                    <p className="text-neutral-500 dark:text-neutral-400 mb-4">
                      Ajoutez des images pour illustrer votre projet (optionnel)
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => {
                        const files = Array.from(e.target.files);
                        setFormData(prev => ({
                          ...prev,
                          images: [...prev.images, ...files]
                        }));
                      }}
                      className="hidden"
                      id="project-images"
                    />
                    <label
                      htmlFor="project-images"
                      className="btn-primary cursor-pointer inline-flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      Choisir des images
                    </label>
                  </div>
                  
                  {/* Aperçu des images */}
                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square bg-neutral-100 dark:bg-neutral-700 rounded-xl overflow-hidden">
                            <img
                              src={URL.createObjectURL(image)}
                              alt={`Aperçu ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setFormData(prev => ({
                                ...prev,
                                images: prev.images.filter((_, i) => i !== index)
                              }));
                            }}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {errors.images && (
                    <p className="text-red-500 text-sm flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.images}
                    </p>
                  )}
                </div>
              </div>
            </MotionWrapper>

            {/* Actions */}
            <MotionWrapper animation="fade-in-up" delay={700}>
              <div className="flex items-center justify-end gap-4">
                <Link 
                  to="/dashboard"
                  className="px-6 py-3 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors duration-200"
                >
                  Annuler
                </Link>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Soumission...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Soumettre le projet
                    </>
                  )}
                </button>
              </div>
            </MotionWrapper>
          </form>
        </div>
      </div>
    </>
  );
};

export default ProjectSubmission;
