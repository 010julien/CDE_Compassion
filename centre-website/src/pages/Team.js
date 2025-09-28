import React from 'react';
import { Mail, Phone, Linkedin, Twitter, Award, Heart, Users, BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/UI/HeroSection';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Dr. Amina Koffi',
      role: 'Directrice Générale',
      department: 'Direction',
      image: '/api/placeholder/300/300',
      bio: 'Médecin de formation avec 15 ans d\'expérience dans le développement communautaire. Passionnée par l\'amélioration des conditions de vie des populations défavorisées.',
      email: 'amina.koffi@centre-aide.tg',
      phone: '+228 12 34 56 78',
      linkedin: '#',
      twitter: '#',
      specialties: ['Santé publique', 'Gestion de projets', 'Leadership']
    },
    {
      id: 2,
      name: 'Jean-Baptiste Mensah',
      role: 'Coordinateur des Programmes',
      department: 'Programmes',
      image: '/api/placeholder/300/300',
      bio: 'Spécialiste en développement social avec une expertise en gestion de programmes éducatifs et de formation professionnelle.',
      email: 'jean.mensah@centre-aide.tg',
      phone: '+228 12 34 56 79',
      linkedin: '#',
      twitter: '#',
      specialties: ['Éducation', 'Formation professionnelle', 'Suivi-évaluation']
    },
    {
      id: 3,
      name: 'Marie Adjoa Togo',
      role: 'Responsable Santé',
      department: 'Santé',
      image: '/api/placeholder/300/300',
      bio: 'Infirmière diplômée d\'État, spécialisée dans la santé communautaire et la prévention. Coordonne tous nos programmes de santé.',
      email: 'marie.togo@centre-aide.tg',
      phone: '+228 12 34 56 80',
      linkedin: '#',
      twitter: '#',
      specialties: ['Santé communautaire', 'Prévention', 'Vaccination']
    },
    {
      id: 4,
      name: 'Kofi Asante',
      role: 'Responsable Formation',
      department: 'Formation',
      image: '/api/placeholder/300/300',
      bio: 'Expert en formation professionnelle et entrepreneuriat. Développe et supervise tous nos programmes de formation et d\'insertion professionnelle.',
      email: 'kofi.asante@centre-aide.tg',
      phone: '+228 12 34 56 81',
      linkedin: '#',
      twitter: '#',
      specialties: ['Formation professionnelle', 'Entrepreneuriat', 'Insertion']
    },
    {
      id: 5,
      name: 'Fatou Diallo',
      role: 'Coordinatrice Communautaire',
      department: 'Communauté',
      image: '/api/placeholder/300/300',
      bio: 'Travailleuse sociale avec une connaissance approfondie des communautés locales. Assure la liaison entre le centre et les bénéficiaires.',
      email: 'fatou.diallo@centre-aide.tg',
      phone: '+228 12 34 56 82',
      linkedin: '#',
      twitter: '#',
      specialties: ['Travail social', 'Mobilisation communautaire', 'Sensibilisation']
    },
    {
      id: 6,
      name: 'Emmanuel Agbeko',
      role: 'Responsable Logistique',
      department: 'Logistique',
      image: '/api/placeholder/300/300',
      bio: 'Gestionnaire expérimenté en charge de la logistique, des approvisionnements et de la maintenance des équipements du centre.',
      email: 'emmanuel.agbeko@centre-aide.tg',
      phone: '+228 12 34 56 83',
      linkedin: '#',
      twitter: '#',
      specialties: ['Logistique', 'Gestion des stocks', 'Maintenance']
    }
  ];

  const advisors = [
    {
      name: 'Prof. Kwame Asiedu',
      role: 'Conseiller Stratégique',
      organization: 'Université de Lomé',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Dr. Ama Serwaa',
      role: 'Conseillère Santé',
      organization: 'OMS Togo',
      image: '/api/placeholder/200/200'
    },
    {
      name: 'M. Pierre Dubois',
      role: 'Conseiller Financier',
      organization: 'Expertise Comptable',
      image: '/api/placeholder/200/200'
    }
  ];

  const departments = [
    {
      name: 'Direction',
      icon: Award,
      color: 'from-purple-500 to-purple-600',
      description: 'Pilotage stratégique et supervision générale'
    },
    {
      name: 'Programmes',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600',
      description: 'Conception et mise en œuvre des projets'
    },
    {
      name: 'Santé',
      icon: Heart,
      color: 'from-red-500 to-red-600',
      description: 'Programmes de santé communautaire'
    },
    {
      name: 'Formation',
      icon: Users,
      color: 'from-green-500 to-green-600',
      description: 'Formation professionnelle et insertion'
    }
  ];

  return (
    <>
      <SEO 
        title="Notre Équipe"
        description="Rencontrez l'équipe dévouée du TG-0810 Centre d'Aide Communautaire qui œuvre chaque jour pour faire de notre mission une réalité."
        keywords="équipe, membres, direction, programmes, santé, formation, bénévoles"
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          subtitle="Nos Membres"
          title="Notre Équipe"
          description="Rencontrez les personnes dévouées qui œuvrent chaque jour pour faire de notre mission une réalité."
          size="medium"
        >
          <Link to="/contact" className="btn-primary btn-lg group">
            <Users className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Nous rejoindre</span>
          </Link>
          <Link to="/activities" className="btn-secondary btn-lg group">
            <span>Nos projets</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </HeroSection>

      {/* Departments Overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 font-heading">
              Nos Départements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une organisation structurée pour maximiser notre impact et notre efficacité.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departments.map((dept, index) => {
              const Icon = dept.icon;
              return (
                <div key={index} className="text-center animate-slide-up" style={{animationDelay: `${index * 150}ms`}}>
                  <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${dept.color} rounded-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 font-heading">{dept.name}</h3>
                  <p className="text-gray-600 leading-relaxed">{dept.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 font-heading">
              Équipe Principale
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des professionnels expérimentés et passionnés, unis par une vision commune.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="card overflow-hidden animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
                <div className="relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold font-heading">{member.name}</h3>
                    <p className="text-sm opacity-90">{member.role}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full">
                      {member.department}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                    {member.bio}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Spécialités:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, idx) => (
                        <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex space-x-3 pt-4 border-t">
                    <a 
                      href={`mailto:${member.email}`}
                      className="w-8 h-8 bg-gray-100 hover:bg-primary-100 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                    >
                      <Mail className="w-4 h-4 text-gray-600 group-hover:text-primary-600" />
                    </a>
                    <a 
                      href={`tel:${member.phone}`}
                      className="w-8 h-8 bg-gray-100 hover:bg-primary-100 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                    >
                      <Phone className="w-4 h-4 text-gray-600 group-hover:text-primary-600" />
                    </a>
                    <a 
                      href={member.linkedin}
                      className="w-8 h-8 bg-gray-100 hover:bg-primary-100 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                    >
                      <Linkedin className="w-4 h-4 text-gray-600 group-hover:text-primary-600" />
                    </a>
                    <a 
                      href={member.twitter}
                      className="w-8 h-8 bg-gray-100 hover:bg-primary-100 rounded-lg flex items-center justify-center transition-colors duration-300 group"
                    >
                      <Twitter className="w-4 h-4 text-gray-600 group-hover:text-primary-600" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advisory Board */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-heading">
              Conseil Consultatif
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Des experts reconnus qui nous accompagnent dans notre développement stratégique.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {advisors.map((advisor, index) => (
              <div key={index} className="text-center animate-slide-up" style={{animationDelay: `${index * 200}ms`}}>
                <div className="relative mb-6">
                  <img 
                    src={advisor.image} 
                    alt={advisor.name}
                    className="w-32 h-32 mx-auto rounded-full object-cover shadow-lg"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">{advisor.name}</h3>
                <p className="text-primary-600 font-medium mb-1">{advisor.role}</p>
                <p className="text-gray-600 text-sm">{advisor.organization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="card p-8 lg:p-12">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-heading">
                Rejoignez Notre Équipe
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Vous partagez notre vision et souhaitez contribuer à notre mission ? 
                Nous sommes toujours à la recherche de personnes talentueuses et motivées.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" className="btn-primary text-lg px-8 py-4">
                  Postuler maintenant
                </a>
                <a href="/contact" className="btn-secondary text-lg px-8 py-4">
                  Devenir bénévole
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Team Values */}
        <section className="section gradient-primary">
          <div className="container text-center">
            <MotionWrapper animation="fade-in-up">
              <div className="max-w-4xl mx-auto text-white">
                <h2 className="text-3xl lg:text-5xl font-bold mb-6 font-heading">
                  Ce Qui Nous Unit
                </h2>
                <p className="text-xl mb-12 opacity-90 leading-relaxed">
                  Au-delà de nos compétences individuelles, nous partageons des valeurs communes 
                  qui guident notre travail quotidien.
                </p>
              </div>
            </MotionWrapper>
            
            <div className="grid md:grid-cols-3 gap-8">
              <MotionWrapper animation="fade-in-up" delay={200}>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-heading text-white">Passion</h3>
                  <p className="opacity-90 text-white">Nous sommes animés par une passion sincère pour l'aide aux autres.</p>
                </div>
              </MotionWrapper>
              
              <MotionWrapper animation="fade-in-up" delay={400}>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-heading text-white">Collaboration</h3>
                  <p className="opacity-90 text-white">Nous travaillons ensemble dans un esprit d'équipe et de respect mutuel.</p>
                </div>
              </MotionWrapper>
              
              <MotionWrapper animation="fade-in-up" delay={600}>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white/20 rounded-full flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-heading text-white">Excellence</h3>
                  <p className="opacity-90 text-white">Nous visons l'excellence dans tout ce que nous entreprenons.</p>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Team;
