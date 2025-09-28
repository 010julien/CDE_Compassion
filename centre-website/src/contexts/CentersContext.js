import React, { createContext, useContext, useState, useEffect } from 'react';

const CentersContext = createContext();

export const useCenters = () => {
  const context = useContext(CentersContext);
  if (!context) {
    throw new Error('useCenters must be used within a CentersProvider');
  }
  return context;
};

export const CentersProvider = ({ children }) => {
  const [centers, setCenters] = useState([]);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  // Données simulées des centres
  const mockCenters = [
    {
      id: 1,
      name: 'TG-0810 Centre Principal',
      slug: 'centre-principal-lome',
      description: 'Centre principal situé à Lomé, coordonnant les activités nationales',
      address: '123 Rue de l\'Espoir, Quartier Nyékonakpoè, Lomé, Togo',
      phone: '+228 12 34 56 78',
      email: 'centre.lome@tg-0810.org',
      website: 'https://lome.tg-0810.org',
      coordinates: { lat: 6.1319, lng: 1.2228 },
      region: 'Maritime',
      city: 'Lomé',
      established: '2019',
      image: '/api/placeholder/600/400',
      gallery: [
        '/api/placeholder/400/300',
        '/api/placeholder/400/300',
        '/api/placeholder/400/300'
      ],
      staff: [
        {
          id: 1,
          name: 'Dr. Amina Koffi',
          role: 'Directrice',
          image: '/api/placeholder/200/200',
          bio: 'Médecin de formation avec 15 ans d\'expérience'
        },
        {
          id: 2,
          name: 'Jean-Baptiste Mensah',
          role: 'Coordinateur des Programmes',
          image: '/api/placeholder/200/200',
          bio: 'Spécialiste en développement social'
        }
      ],
      stats: {
        beneficiaries: 500,
        projects: 12,
        volunteers: 25,
        donations: 45000
      },
      specialties: ['Éducation', 'Santé', 'Formation professionnelle'],
      socialMedia: {
        facebook: 'https://facebook.com/tg0810lome',
        twitter: 'https://twitter.com/tg0810lome',
        instagram: 'https://instagram.com/tg0810lome'
      }
    },
    {
      id: 2,
      name: 'Centre TG-0810 Kara',
      slug: 'centre-kara',
      description: 'Centre régional desservant la région de la Kara et ses environs',
      address: '45 Avenue de la Paix, Kara, Togo',
      phone: '+228 66 77 88 99',
      email: 'centre.kara@tg-0810.org',
      website: 'https://kara.tg-0810.org',
      coordinates: { lat: 9.5515, lng: 1.1867 },
      region: 'Kara',
      city: 'Kara',
      established: '2021',
      image: '/api/placeholder/600/400',
      gallery: [
        '/api/placeholder/400/300',
        '/api/placeholder/400/300'
      ],
      staff: [
        {
          id: 3,
          name: 'Fatima Ouattara',
          role: 'Coordinatrice Régionale',
          image: '/api/placeholder/200/200',
          bio: 'Experte en développement rural'
        }
      ],
      stats: {
        beneficiaries: 300,
        projects: 8,
        volunteers: 15,
        donations: 28000
      },
      specialties: ['Agriculture', 'Éducation rurale', 'Santé communautaire'],
      socialMedia: {
        facebook: 'https://facebook.com/tg0810kara'
      }
    },
    {
      id: 3,
      name: 'Centre TG-0810 Sokodé',
      slug: 'centre-sokode',
      description: 'Centre régional au cœur du Togo, région Centrale',
      address: '12 Rue du Développement, Sokodé, Togo',
      phone: '+228 55 44 33 22',
      email: 'centre.sokode@tg-0810.org',
      coordinates: { lat: 8.9833, lng: 1.1333 },
      region: 'Centrale',
      city: 'Sokodé',
      established: '2022',
      image: '/api/placeholder/600/400',
      gallery: [
        '/api/placeholder/400/300'
      ],
      staff: [
        {
          id: 4,
          name: 'Kofi Asante',
          role: 'Responsable Local',
          image: '/api/placeholder/200/200',
          bio: 'Animateur communautaire expérimenté'
        }
      ],
      stats: {
        beneficiaries: 200,
        projects: 5,
        volunteers: 10,
        donations: 15000
      },
      specialties: ['Artisanat', 'Microfinance', 'Alphabétisation'],
      socialMedia: {
        facebook: 'https://facebook.com/tg0810sokode'
      }
    }
  ];

  // Projets simulés
  const mockProjects = [
    {
      id: 1,
      title: 'Programme d\'Alphabétisation Adulte',
      slug: 'alphabetisation-adulte-lome',
      centerId: 1,
      centerName: 'TG-0810 Centre Principal',
      category: 'education',
      status: 'active',
      description: 'Formation en lecture et écriture pour 50 adultes de la communauté locale.',
      fullDescription: 'Ce programme vise à réduire l\'analphabétisme dans notre communauté en offrant des cours gratuits aux adultes qui n\'ont pas eu la chance d\'apprendre à lire et écrire. Les cours se déroulent 3 fois par semaine en soirée.',
      image: '/api/placeholder/600/400',
      gallery: [
        '/api/placeholder/400/300',
        '/api/placeholder/400/300',
        '/api/placeholder/400/300'
      ],
      targetAmount: 25000,
      raisedAmount: 18500,
      currency: 'XOF',
      startDate: '2024-01-15',
      endDate: '2024-12-15',
      beneficiaries: 50,
      location: 'Lomé, Togo',
      coordinator: 'Jean-Baptiste Mensah',
      tags: ['éducation', 'alphabétisation', 'adultes'],
      impact: {
        participants: 45,
        graduated: 30,
        successRate: 80
      },
      updates: [
        {
          id: 1,
          date: '2024-03-15',
          title: 'Première promotion diplômée',
          content: '30 adultes ont reçu leur certificat d\'alphabétisation',
          image: '/api/placeholder/400/300'
        }
      ],
      testimonials: [
        {
          id: 1,
          name: 'Marie Kouassi',
          role: 'Bénéficiaire',
          content: 'Grâce à ce programme, je peux maintenant lire les lettres de mes enfants.',
          image: '/api/placeholder/100/100'
        }
      ]
    },
    {
      id: 2,
      title: 'Construction de Puits d\'Eau Potable',
      slug: 'puits-eau-potable-kara',
      centerId: 2,
      centerName: 'Centre TG-0810 Kara',
      category: 'infrastructure',
      status: 'completed',
      description: 'Construction de 3 puits d\'eau potable dans les villages ruraux de la région de Kara.',
      fullDescription: 'Projet visant à améliorer l\'accès à l\'eau potable dans 3 villages ruraux. Chaque puits peut servir environ 200 personnes et réduire considérablement les maladies hydriques.',
      image: '/api/placeholder/600/400',
      gallery: [
        '/api/placeholder/400/300',
        '/api/placeholder/400/300'
      ],
      targetAmount: 45000,
      raisedAmount: 45000,
      currency: 'XOF',
      startDate: '2024-02-01',
      endDate: '2024-05-30',
      beneficiaries: 600,
      location: 'Villages ruraux, Région de Kara',
      coordinator: 'Fatima Ouattara',
      tags: ['eau', 'santé', 'infrastructure'],
      impact: {
        wellsBuilt: 3,
        peopleServed: 600,
        diseaseReduction: 40
      },
      updates: [
        {
          id: 1,
          date: '2024-05-30',
          title: 'Projet terminé avec succès',
          content: 'Les 3 puits sont maintenant opérationnels',
          image: '/api/placeholder/400/300'
        }
      ]
    },
    {
      id: 3,
      title: 'Formation en Couture et Artisanat',
      slug: 'formation-couture-sokode',
      centerId: 3,
      centerName: 'Centre TG-0810 Sokodé',
      category: 'professional',
      status: 'active',
      description: 'Formation professionnelle en couture et artisanat pour 25 jeunes femmes.',
      fullDescription: 'Programme de formation de 6 mois en couture, broderie et artisanat local. Inclut la fourniture de machines à coudre et l\'accompagnement pour créer des micro-entreprises.',
      image: '/api/placeholder/600/400',
      targetAmount: 20000,
      raisedAmount: 12000,
      currency: 'XOF',
      startDate: '2024-03-01',
      endDate: '2024-08-31',
      beneficiaries: 25,
      location: 'Sokodé, Togo',
      coordinator: 'Kofi Asante',
      tags: ['formation', 'femmes', 'entrepreneuriat'],
      impact: {
        trainees: 25,
        completed: 15,
        businessCreated: 8
      }
    }
  ];

  useEffect(() => {
    // Simulation du chargement des données
    setTimeout(() => {
      setCenters(mockCenters);
      setProjects(mockProjects);
      setLoading(false);
    }, 1000);
  }, []);

  const getCenterById = (id) => {
    return centers.find(center => center.id === parseInt(id));
  };

  const getCenterBySlug = (slug) => {
    return centers.find(center => center.slug === slug);
  };

  const getProjectsByCenter = (centerId) => {
    return projects.filter(project => project.centerId === parseInt(centerId));
  };

  const getProjectById = (id) => {
    return projects.find(project => project.id === parseInt(id));
  };

  const getProjectBySlug = (slug) => {
    return projects.find(project => project.slug === slug);
  };

  const getCentersByRegion = (region) => {
    return centers.filter(center => center.region === region);
  };

  const getActiveProjects = () => {
    return projects.filter(project => project.status === 'active');
  };

  const getCompletedProjects = () => {
    return projects.filter(project => project.status === 'completed');
  };

  const searchCenters = (query) => {
    if (!query) return centers;
    
    return centers.filter(center => 
      center.name.toLowerCase().includes(query.toLowerCase()) ||
      center.city.toLowerCase().includes(query.toLowerCase()) ||
      center.region.toLowerCase().includes(query.toLowerCase()) ||
      center.specialties.some(specialty => 
        specialty.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  const searchProjects = (query, filters = {}) => {
    let filteredProjects = projects;

    // Filtrer par texte
    if (query) {
      filteredProjects = filteredProjects.filter(project =>
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.description.toLowerCase().includes(query.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      );
    }

    // Filtrer par centre
    if (filters.centerId) {
      filteredProjects = filteredProjects.filter(project => 
        project.centerId === parseInt(filters.centerId)
      );
    }

    // Filtrer par catégorie
    if (filters.category) {
      filteredProjects = filteredProjects.filter(project => 
        project.category === filters.category
      );
    }

    // Filtrer par statut
    if (filters.status) {
      filteredProjects = filteredProjects.filter(project => 
        project.status === filters.status
      );
    }

    return filteredProjects;
  };

  const getTotalStats = () => {
    return centers.reduce((total, center) => ({
      beneficiaries: total.beneficiaries + center.stats.beneficiaries,
      projects: total.projects + center.stats.projects,
      volunteers: total.volunteers + center.stats.volunteers,
      donations: total.donations + center.stats.donations
    }), { beneficiaries: 0, projects: 0, volunteers: 0, donations: 0 });
  };

  const addProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      slug: projectData.title.toLowerCase().replace(/\s+/g, '-'),
      status: 'pending',
      raisedAmount: 0,
      ...projectData
    };
    setProjects(prev => [...prev, newProject]);
    return newProject;
  };

  const updateProject = (projectId, updates) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId ? { ...project, ...updates } : project
      )
    );
  };

  const value = {
    centers,
    projects,
    loading,
    getCenterById,
    getCenterBySlug,
    getProjectsByCenter,
    getProjectById,
    getProjectBySlug,
    getCentersByRegion,
    getActiveProjects,
    getCompletedProjects,
    searchCenters,
    searchProjects,
    getTotalStats,
    addProject,
    updateProject,
    addCenter: (centerData) => {
      const newCenter = {
        id: Date.now(),
        slug: (centerData.slug || centerData.name || '').toLowerCase().replace(/\s+/g, '-'),
        image: '/api/placeholder/600/400',
        stats: { beneficiaries: 0, projects: 0, volunteers: 0, donations: 0 },
        specialties: [],
        socialMedia: {},
        ...centerData,
      };
      setCenters(prev => [...prev, newCenter]);
      return newCenter;
    },
    updateCenter: (centerId, updates) => {
      setCenters(prev => prev.map(c => c.id === centerId ? { ...c, ...updates } : c));
    }
  };

  return (
    <CentersContext.Provider value={value}>
      {children}
    </CentersContext.Provider>
  );
};

export default CentersContext;
