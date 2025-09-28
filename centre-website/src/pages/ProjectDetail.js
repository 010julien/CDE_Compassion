import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCenters } from '../contexts/CentersContext';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { ArrowLeft, MapPin, Users, Calendar, Target, Heart } from 'lucide-react';

const ProjectDetail = () => {
  const { slug } = useParams();
  const { getProjectBySlug, centers, loading } = useCenters();
  const [project, setProject] = useState(null);

  useEffect(() => {
    const p = getProjectBySlug(slug);
    setProject(p || null);
  }, [slug, getProjectBySlug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600 dark:text-neutral-400">Chargement du projet...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
            Projet non trouvé
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8">
            Le projet que vous recherchez n'existe pas ou a été supprimé.
          </p>
          <Link to="/projects" className="btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux projets
          </Link>
        </div>
      </div>
    );
  }

  const center = centers.find(c => c.id === project.centerId);
  const progress = Math.min((project.raisedAmount / project.targetAmount) * 100, 100);

  return (
    <>
      <SEO
        title={project.title}
        description={project.description}
        keywords={`${project.title}, ${project.category}, ${center?.name || ''}`}
      />

      <div className="overflow-hidden">
        {/* Hero */}
        <section className="relative">
          <div className="h-72 lg:h-96 w-full overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
          <div className="container -mt-16 relative z-10">
            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-large border border-neutral-200 dark:border-neutral-700 p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white mb-2 font-heading">
                    {project.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 dark:text-neutral-300">
                    {center && (
                      <>
                        <Link to={`/centers/${center.slug}`} className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                          {center.name}
                        </Link>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4" /> {project.location}</span>
                        <span>•</span>
                      </>
                    )}
                    <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4" /> {new Date(project.startDate).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Link to="/donate" className="btn-accent group">
                    <Heart className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                    Soutenir
                  </Link>
                  <Link to="/projects" className="btn-secondary">
                    <ArrowLeft className="w-4 h-4" />
                    Tous les projets
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="section bg-white dark:bg-neutral-800">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Main */}
              <div className="lg:col-span-2 space-y-8">
                <MotionWrapper animation="fade-in-up">
                  <div className="prose prose-neutral dark:prose-invert max-w-none">
                    <p className="text-lg leading-relaxed">{project.fullDescription || project.description}</p>
                  </div>
                </MotionWrapper>

                {project.gallery && project.gallery.length > 0 && (
                  <MotionWrapper animation="fade-in-up" delay={100}>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {project.gallery.map((img, idx) => (
                        <img key={idx} src={img} alt={`${project.title}-${idx}`} className="rounded-xl object-cover w-full h-40" />
                      ))}
                    </div>
                  </MotionWrapper>
                )}

                {project.updates && project.updates.length > 0 && (
                  <MotionWrapper animation="fade-in-up" delay={200}>
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">Mises à jour</h3>
                      <div className="space-y-3">
                        {project.updates.map((u) => (
                          <div key={u.id} className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-700">
                            <div className="text-sm text-neutral-500 dark:text-neutral-300 mb-1">{new Date(u.date).toLocaleDateString('fr-FR')}</div>
                            <div className="font-medium text-neutral-900 dark:text-white">{u.title}</div>
                            <div className="text-neutral-700 dark:text-neutral-300">{u.content}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </MotionWrapper>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <div className="card p-6">
                  <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Objectif</h3>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', minimumFractionDigits: 0 }).format(project.targetAmount)}
                  </div>
                  <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">
                    Collectés: {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', minimumFractionDigits: 0 }).format(project.raisedAmount)}
                  </div>
                  <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-2 mb-2">
                    <div className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                  </div>
                  <div className="text-right text-sm font-medium text-neutral-900 dark:text-white">{progress.toFixed(0)}%</div>
                  <Link to="/donate" className="btn-accent w-full mt-4">
                    <Heart className="w-4 h-4" />
                    Faire un don
                  </Link>
                </div>

                <div className="card p-6">
                  <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Informations</h3>
                  <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      <span>Catégorie: {project.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>Bénéficiaires: {project.beneficiaries}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>Localisation: {project.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ProjectDetail;
