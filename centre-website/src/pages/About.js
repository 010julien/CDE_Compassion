import React from 'react';
import { Heart, Target, Eye, Award, Users, Calendar, MapPin, Lightbulb, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/UI/HeroSection';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'Nous agissons avec empathie et bienveillance envers tous ceux que nous servons.',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: Users,
      title: 'Solidarité',
      description: 'Nous croyons en la force de l\'union et du travail collectif pour créer le changement.',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous nous efforçons d\'offrir des services de qualité et des résultats durables.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Nous adoptons des approches créatives pour résoudre les défis communautaires.',
      color: 'from-green-500 to-teal-500'
    },
  ];

  const milestones = [
    {
      year: '2019',
      title: 'Création du centre',
      description: 'Fondation officielle du centre avec une équipe de 5 bénévoles passionnés.'
    },
    {
      year: '2020',
      title: 'Premier programme d\'alphabétisation',
      description: '50 adultes ont bénéficié de notre premier programme d\'alphabétisation.'
    },
    {
      year: '2021',
      title: 'Expansion des services',
      description: 'Lancement des programmes de santé communautaire et de formation professionnelle.'
    },
    {
      year: '2022',
      title: 'Partenariats stratégiques',
      description: 'Collaboration avec 10 organisations locales et internationales.'
    },
    {
      year: '2023',
      title: 'Impact majeur',
      description: 'Plus de 300 personnes directement impactées par nos programmes.'
    },
    {
      year: '2024',
      title: 'Nouvelle vision',
      description: 'Lancement de notre plan stratégique 2024-2027 pour un impact décuplé.'
    },
  ];

  return (
    <>
      <SEO 
        title="Qui sommes-nous"
        description="Découvrez l'histoire, la mission et les valeurs du Centre d'Aide Communautaire. Notre engagement pour un avenir meilleur depuis 2019."
        keywords="centre aide, mission, valeurs, histoire, impact social, Togo"
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          subtitle="Notre Histoire"
          title="Qui sommes-nous ?"
          description="Découvrez notre histoire, notre mission et les valeurs qui nous guident dans notre engagement pour un avenir meilleur."
          size="medium"
        >
          <Link to="/contact" className="btn-primary btn-lg group">
            <Users className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Rejoignez-nous</span>
          </Link>
          <Link to="/activities" className="btn-secondary btn-lg group">
            <span>Nos activités</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </HeroSection>

        {/* Mission, Vision, Impact */}
        <section className="section bg-neutral-50 dark:bg-neutral-900">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                  Notre Engagement
                </h2>
                <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
                  Les piliers fondamentaux qui guident notre action quotidienne
                </p>
              </div>
            </MotionWrapper>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Mission */}
              <MotionWrapper animation="fade-in-up" delay={200}>
                <div className="card card-hover text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 gradient-primary rounded-2xl flex items-center justify-center shadow-soft">
                    <Target className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">Notre Mission</h3>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Améliorer durablement les conditions de vie des communautés défavorisées 
                    en offrant des opportunités d'éducation, d'accès aux soins de santé et 
                    de développement socio-économique.
                  </p>
                </div>
              </MotionWrapper>

              {/* Vision */}
              <MotionWrapper animation="fade-in-up" delay={400}>
                <div className="card card-hover text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-2xl flex items-center justify-center shadow-soft">
                    <Eye className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">Notre Vision</h3>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Être le catalyseur d'un changement positif et durable, où chaque individu 
                    a accès aux ressources nécessaires pour réaliser son plein potentiel et 
                    contribuer au développement de sa communauté.
                  </p>
                </div>
              </MotionWrapper>

              {/* Impact */}
              <MotionWrapper animation="fade-in-up" delay={600}>
                <div className="card card-hover text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl flex items-center justify-center shadow-soft">
                    <Heart className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">Notre Impact</h3>
                  <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    Depuis notre création, nous avons touché plus de 500 vies, formé 200+ personnes, 
                    et créé un réseau de solidarité qui continue de grandir et d'inspirer 
                    le changement positif.
                  </p>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </section>

        {/* Notre Histoire */}
        <section className="section bg-white dark:bg-neutral-800">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                  Notre Histoire
                </h2>
                <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
                  Un parcours de dévouement et d'impact, marqué par des étapes importantes 
                  qui ont façonné notre organisation.
                </p>
              </div>
            </MotionWrapper>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary-500 to-secondary-500 rounded-full"></div>

                {milestones.map((milestone, index) => (
                  <MotionWrapper key={index} animation="fade-in-up" delay={index * 200}>
                    <div className={`relative flex items-center mb-12 ${
                      index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                    }`}>
                      
                      {/* Content */}
                      <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                        <div className="card card-hover p-6">
                          <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">{milestone.year}</div>
                          <h4 className="text-xl font-semibold text-neutral-900 dark:text-white mb-3 font-heading">
                            {milestone.title}
                          </h4>
                          <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">{milestone.description}</p>
                        </div>
                      </div>

                      {/* Timeline dot */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-white dark:bg-neutral-800 border-4 border-primary-500 rounded-full z-10 shadow-soft"></div>

                      {/* Empty space for alternating layout */}
                      <div className="w-5/12"></div>
                    </div>
                  </MotionWrapper>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Nos Valeurs */}
        <section className="section bg-neutral-50 dark:bg-neutral-900">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                  Nos Valeurs
                </h2>
                <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
                  Les principes fondamentaux qui guident chacune de nos actions et décisions.
                </p>
              </div>
            </MotionWrapper>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <MotionWrapper key={index} animation="fade-in-up" delay={index * 150}>
                    <div className="text-center group">
                      <div className={`w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-soft group-hover:shadow-medium`}>
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-4 font-heading">{value.title}</h3>
                      <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">{value.description}</p>
                    </div>
                  </MotionWrapper>
                );
              })}
            </div>
          </div>
        </section>

        {/* Statistiques détaillées */}
        <section className="section bg-white dark:bg-neutral-800">
          <div className="container">
            <MotionWrapper animation="fade-in-up">
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                  Notre Impact en Chiffres
                </h2>
                <p className="text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto">
                  Des résultats concrets qui témoignent de notre engagement et de notre efficacité.
                </p>
              </div>
            </MotionWrapper>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <MotionWrapper animation="fade-in-up" delay={200}>
                <div className="text-center group">
                  <div className="text-4xl lg:text-6xl font-bold text-primary-600 dark:text-primary-400 mb-2 group-hover:scale-110 transition-transform duration-300">500+</div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Bénéficiaires directs</div>
                </div>
              </MotionWrapper>
              <MotionWrapper animation="fade-in-up" delay={400}>
                <div className="text-center group">
                  <div className="text-4xl lg:text-6xl font-bold text-secondary-600 dark:text-secondary-400 mb-2 group-hover:scale-110 transition-transform duration-300">25+</div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Projets réalisés</div>
                </div>
              </MotionWrapper>
              <MotionWrapper animation="fade-in-up" delay={600}>
                <div className="text-center group">
                  <div className="text-4xl lg:text-6xl font-bold text-accent-600 dark:text-accent-400 mb-2 group-hover:scale-110 transition-transform duration-300">15</div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Bénévoles actifs</div>
                </div>
              </MotionWrapper>
              <MotionWrapper animation="fade-in-up" delay={800}>
                <div className="text-center group">
                  <div className="text-4xl lg:text-6xl font-bold text-green-600 dark:text-green-400 mb-2 group-hover:scale-110 transition-transform duration-300">10+</div>
                  <div className="text-neutral-600 dark:text-neutral-300 font-medium">Partenaires</div>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </section>

        {/* Localisation */}
        <section className="section bg-neutral-50 dark:bg-neutral-900">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <MotionWrapper animation="fade-in-left">
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-8 font-heading">
                    Où nous trouvez-vous ?
                  </h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">Adresse principale</h4>
                        <p className="text-neutral-600 dark:text-neutral-300">123 Rue de l'Espoir, Quartier Nyékonakpoè, Lomé, Togo</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-6 h-6 text-accent-600 dark:text-accent-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">Horaires d'ouverture</h4>
                        <p className="text-neutral-600 dark:text-neutral-300">Lundi - Vendredi: 8h00 - 17h00</p>
                        <p className="text-neutral-600 dark:text-neutral-300">Samedi: 8h00 - 12h00</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-8">
                    <Link to="/contact" className="btn-primary btn-md group">
                      <span>Nous contacter</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </MotionWrapper>
              <MotionWrapper animation="fade-in-right" delay={200}>
                <div className="relative">
                  <div className="bg-neutral-200 dark:bg-neutral-700 rounded-3xl h-80 flex items-center justify-center overflow-hidden">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-neutral-400 dark:text-neutral-500 mx-auto mb-4" />
                      <p className="text-neutral-500 dark:text-neutral-400 font-medium">Carte interactive</p>
                      <p className="text-sm text-neutral-400 dark:text-neutral-500">À intégrer prochainement</p>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 dark:bg-primary-800/30 rounded-full opacity-60"></div>
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-accent-200 dark:bg-accent-800/30 rounded-full opacity-60"></div>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
