import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, BookOpen, Stethoscope, ArrowRight, Star, CheckCircle, Sparkles, Award, Globe, Shield, Target } from 'lucide-react';
import MotionWrapper, { AnimatedCounter, HoverCard } from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';
import { useContent } from '../contexts/ContentContext';

const Home = () => {
  const { content } = useContent();
  const stats = [
    { number: '500', label: 'Personnes aidées', icon: Users, suffix: '+' },
    { number: '25', label: 'Projets réalisés', icon: CheckCircle, suffix: '+' },
    { number: '10', label: 'Partenaires', icon: Heart, suffix: '+' },
    { number: '5', label: 'Années d\'expérience', icon: Star, suffix: '' },
  ];


  // Image de hero avec overlay
  const heroImage = "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&q=80";
  
  const heroStyle = {
    backgroundImage: "linear-gradient(rgba(0, 3, 9, 0.44), rgba(0, 0, 0, 0.4)), url(" + heroImage + ")",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    position: "relative"
  };


  const services = [
    {
      icon: BookOpen,
      title: 'Éducation',
      description: 'Programmes d\'alphabétisation et de formation professionnelle pour tous les âges.',
      color: 'bg-gradient-to-br from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-700'
    },
    {
      icon: Stethoscope,
      title: 'Santé',
      description: 'Campagnes de sensibilisation et accès aux soins de santé de base.',
      color: 'bg-gradient-to-br from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-700'
    },
    {
      icon: Users,
      title: 'Développement Social',
      description: 'Projets communautaires pour renforcer les liens sociaux et l\'entraide.',
      color: 'bg-gradient-to-br from-secondary-500 to-secondary-600',
      bgColor: 'bg-secondary-50',
      textColor: 'text-secondary-700'
    },
    {
      icon: Heart,
      title: 'Aide Humanitaire',
      description: 'Assistance d\'urgence et soutien aux familles dans le besoin.',
      color: 'bg-gradient-to-br from-accent-500 to-accent-600',
      bgColor: 'bg-accent-50',
      textColor: 'text-accent-700'
    },
    
  ];

  const testimonials = [
    {
      name: 'Marie Kouassi',
      role: 'Bénéficiaire du programme d\'alphabétisation',
      content: 'Grâce au centre, j\'ai appris à lire et écrire. Maintenant je peux aider mes enfants avec leurs devoirs.',
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Jean Baptiste',
      role: 'Participant aux formations professionnelles',
      content: 'La formation en menuiserie m\'a permis de créer ma propre entreprise et de subvenir aux besoins de ma famille.',
      avatar: '/api/placeholder/60/60'
    },
    {
      name: 'Fatou Diallo',
      role: 'Mère de famille',
      content: 'Les campagnes de santé ont sauvé la vie de mon enfant. Je suis reconnaissante pour tout ce que fait le centre.',
      avatar: '/api/placeholder/60/60'
    },
  ];

  

  return (
    <>
      <SEO 
        title="Accueil"
        description="TG-0810 Centre d'Aide Communautaire - Nous œuvrons pour améliorer les conditions de vie de notre communauté à travers l'éducation, la santé et le développement social."
        url="/"
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <section 
          className="relative min-h-screen flex items-center justify-center"
          style={heroStyle}
        >
          {/* Background Elements */}
          <div className="absolute inset-0"> 
            {content?.home?.heroImage && (
              <img src={content.home.heroImage} alt="Hero" className="absolute  w-full h-full object-cover" />
            )}
            {/* Animated Background Shapes */}
            <div className="absolute top-20 left-10 w-20 h-20 bg-white/5 rounded-full animate-float"></div>
            <div className="absolute top-40 right-20 w-32 h-32 bg-white/3 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
            <div className="absolute bottom-40 left-20 w-16 h-16 bg-white/4 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
            
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-5" style={{
            }}></div>
          </div>

          <div className="container  relative z-10 " >
            <div className="text-center text-white max-w-5xl mx-auto ">
              <MotionWrapper className='mt-[5rem]' animation="fade-in-down" delay={200}>
                <div className="inline-flex items-center  gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/20">
                  <Sparkles className="w-4 h-4 text-secondary-300" />
                  <span className="text-sm font-medium">Ensemble pour un avenir meilleur</span>
                </div>
              </MotionWrapper>

              <MotionWrapper animation="fade-in-up" delay={400}>
                <h1 className="text-1xl md:text-2xl lg:text-4xl xl:text-6xl font-bold font-heading mb-8 leading-tight">
                  {content?.home?.heroTitle || 'Transformons des vies'}
                  <span className="block ">
                    ensemble
                  </span>
                </h1>
              </MotionWrapper>

              <MotionWrapper animation="fade-in-up" delay={600}>
                <p className="text-xl md:text-2xl  mb-12 max-w-4xl mx-auto leading-relaxed text-white/90 font-light">
                  {content?.home?.heroSubtitle || "Nous œuvrons chaque jour pour améliorer les conditions de vie de notre communauté à travers l'éducation, la santé et le développement social."}
                </p>
              </MotionWrapper>

              <MotionWrapper animation="fade-in-up" delay={800}>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <Link to="/activities" className="btn-secondary btn-lg group">
                    <span>Découvrir nos actions</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link to="/donate" className="btn-accent btn-lg group">
                    <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                    <span>Faire un don</span>
                  </Link>
                </div>
              </MotionWrapper>
            </div>
            <MotionWrapper className='mt-[9rem]' animation="fade-in-up" delay={1200}>
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="flex flex-col items-center gap-2 text-white/60">
                  <span className="text-sm font-medium">Découvrir</span>
                  <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center animate-bounce-gentle">
                    <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          </div>

          {/* Scroll Indicator */}
        </section>

      {/* Stats Section */}
      <section className="section-sm bg-white dark:bg-neutral-900">
        <div className="container">
          <MotionWrapper animation="fade-in-up" delay={200}>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <MotionWrapper key={index} animation="scale-in" delay={index * 100}>
                    <div className="text-center">
                      <div className="w-16 h-16 lg:w-20 lg:h-20 mx-auto mb-4 gradient-primary rounded-2xl flex items-center justify-center shadow-soft">
                        <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-white" />
                      </div>
                      <AnimatedCounter 
                        to={parseInt(stat.number)} 
                        suffix={stat.suffix}
                        className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white mb-2"
                      />
                      <div className="text-neutral-600 dark:text-neutral-400 font-medium">{stat.label}</div>
                    </div>
                  </MotionWrapper>
                );
              })}
            </div>
          </MotionWrapper>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-neutral-50 dark:bg-neutral-800">
        <div className="container">
          <MotionWrapper animation="fade-in-up" delay={200}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Target className="w-4 h-4" />
                Nos domaines d'intervention
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                Créons un impact
                <span className="text-gradient-primary block">durable ensemble</span>
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                Nous agissons dans plusieurs secteurs clés pour transformer positivement 
                la vie de notre communauté et construire un avenir meilleur.
              </p>
            </div>
          </MotionWrapper>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <MotionWrapper key={index} animation="fade-in-up" delay={300 + index * 100}>
                  <HoverCard className={`card p-8 text-center h-full ${service.bgColor} border-2 border-transparent hover:border-current ${service.textColor}`}>
                    <div className={`w-16 h-16 mx-auto mb-6 ${service.color} rounded-2xl flex items-center justify-center shadow-soft`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 dark:text-white">{service.title}</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{service.description}</p>
                  </HoverCard>
                </MotionWrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section bg-white dark:bg-neutral-900">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <MotionWrapper animation="fade-in-left" delay={200}>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 bg-secondary-100 text-secondary-700 px-4 py-2 rounded-full text-sm font-medium">
                  <Globe className="w-4 h-4" />
                  Notre mission
                </div>
                <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white font-heading leading-tight">
                  Ensemble pour un
                  <span className="text-gradient-secondary block">avenir meilleur</span>
                </h2>
                <div className="space-y-4">
                  <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Notre centre d'aide communautaire est né de la volonté de créer un impact positif 
                    et durable dans notre société. Depuis 5 ans, nous œuvrons sans relâche pour 
                    améliorer les conditions de vie des plus démunis.
                  </p>
                  <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    Notre mission est simple : offrir des opportunités d'éducation, d'accès aux soins 
                    de santé et de développement personnel à tous, sans distinction.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/about" className="btn-primary btn-md">
                    <span>En savoir plus</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link to="/team" className="btn-secondary btn-md">
                    <Users className="w-5 h-5" />
                    <span>Notre équipe</span>
                  </Link>
                </div>
              </div>
            </MotionWrapper>
            
            <MotionWrapper animation="fade-in-right" delay={400}>
              <div className="relative">
                <div className="absolute -inset-4 gradient-primary rounded-3xl opacity-10 blur-2xl"></div>
                <div className="relative bg-white dark:bg-neutral-800 rounded-3xl p-8 shadow-large">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-4 bg-primary-50 rounded-2xl">
                      <Shield className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-primary-700">100%</div>
                      <div className="text-sm text-primary-600">Transparent</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-2xl">
                      <Globe className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-700">24/7</div>
                      <div className="text-sm text-green-600">Disponible</div>
                    </div>
                    <div className="text-center p-4 bg-secondary-50 rounded-2xl">
                      <Heart className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-secondary-700">500+</div>
                      <div className="text-sm text-secondary-600">Vies touchées</div>
                    </div>
                    <div className="text-center p-4 bg-accent-50 rounded-2xl">
                      <Award className="w-8 h-8 text-accent-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-accent-700">5 ans</div>
                      <div className="text-sm text-accent-600">D'expérience</div>
                    </div>
                  </div>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-neutral-50 dark:bg-neutral-800">
        <div className="container">
          <MotionWrapper animation="fade-in-up" delay={200}>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-accent-100 text-accent-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Star className="w-4 h-4" />
                Témoignages
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white mb-6 font-heading">
                Ils nous font
                <span className="text-gradient-accent block">confiance</span>
              </h2>
              <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed">
                Découvrez les histoires inspirantes de ceux que nous avons eu l'honneur d'accompagner 
                dans leur parcours vers un avenir meilleur.
              </p>
            </div>
          </MotionWrapper>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <MotionWrapper key={index} animation="fade-in-up" delay={300 + index * 150}>
                <HoverCard className="card p-8 h-full bg-white dark:bg-neutral-800">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg mr-4">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900 dark:text-white">{testimonial.name}</h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-6">"{testimonial.content}"</p>
                  <div className="flex text-secondary-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </HoverCard>
              </MotionWrapper>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section gradient-primary relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-white/5 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-10 w-24 h-24 bg-white/5 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="container text-center relative z-10">
          <MotionWrapper animation="fade-in-up" delay={200}>
            <div className="max-w-4xl mx-auto text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-white/20">
                <Sparkles className="w-4 h-4 text-secondary-300" />
                <span className="text-sm font-medium">Rejoignez le mouvement</span>
              </div>
              
              <h2 className="text-4xl lg:text-6xl font-bold mb-8 font-heading leading-tight">
                Ensemble, nous pouvons
                <span className="text-gradient-secondary block">changer le monde</span>
              </h2>
              
              <p className="text-xl lg:text-2xl mb-12 opacity-90 leading-relaxed max-w-3xl mx-auto">
                Votre soutien peut transformer des vies. Rejoignez notre mission pour construire 
                un avenir meilleur et plus équitable pour notre communauté.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Link to="/donate" className="btn-accent btn-lg group">
                  <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>Faire un don</span>
                </Link>
                <Link to="/contact" className="btn-secondary btn-lg group">
                  <span>Devenir bénévole</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
              
              <div className="mt-12 text-white/70 text-sm">
                Plus de 500 personnes nous font déjà confiance
              </div>
            </div>
          </MotionWrapper>
        </div>
      </section>
    </div>
    </>
  );
};

export default Home;
