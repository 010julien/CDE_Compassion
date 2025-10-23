import React, { useState } from 'react';
import { Heart, CreditCard, Smartphone, Globe, Shield, CheckCircle, Users, BookOpen, Stethoscope, ArrowRight } from 'lucide-react';
import MotionWrapper from '../components/Animation/MotionWrapper';

const Donate = () => {
  const [selectedAmount, setSelectedAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedPayment, setSelectedPayment] = useState('');
  const [donationType, setDonationType] = useState('one-time');
  const [selectedProject, setSelectedProject] = useState('general');

  const predefinedAmounts = [
    { value: '5000', label: '5,000 FCFA' },
    { value: '10000', label: '10,000 FCFA' },
    { value: '25000', label: '25,000 FCFA' },
    { value: '50000', label: '50,000 FCFA' },
    { value: '100000', label: '100,000 FCFA' },
    { value: '250000', label: '250,000 FCFA' },
  ];

  const paymentMethods = [
    {
      id: 'tmoney',
      name: 'T-Money',
      icon: Smartphone,
      description: 'Paiement mobile via T-Money',
      color: 'from-blue-500 to-blue-600',
      available: true
    },
    {
      id: 'flooz',
      name: 'Flooz',
      icon: Smartphone,
      description: 'Paiement mobile via Flooz',
      color: 'from-orange-500 to-orange-600',
      available: true
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: Globe,
      description: 'Paiement international via PayPal',
      color: 'from-blue-600 to-blue-700',
      available: true
    },
    {
      id: 'card',
      name: 'Carte Bancaire',
      icon: CreditCard,
      description: 'Visa, Mastercard, American Express',
      color: 'from-gray-600 to-gray-700',
      available: true
    }
  ];

  const projects = [
    {
      id: 'general',
      name: 'Soutien Général',
      description: 'Votre don sera utilisé là où les besoins sont les plus urgents',
      icon: Heart,
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'education',
      name: 'Programmes d\'Éducation',
      description: 'Alphabétisation et formation professionnelle',
      icon: BookOpen,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'health',
      name: 'Programmes de Santé',
      description: 'Campagnes de vaccination et soins de base',
      icon: Stethoscope,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'social',
      name: 'Développement Social',
      description: 'Projets d\'infrastructure et d\'amélioration des conditions de vie',
      icon: Users,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const impactExamples = [
    {
      amount: '5,000 FCFA',
      impact: 'Fourniture de matériel scolaire pour 2 enfants'
    },
    {
      amount: '10,000 FCFA',
      impact: 'Vaccination complète d\'un enfant'
    },
    {
      amount: '25,000 FCFA',
      impact: 'Formation d\'alphabétisation pour 1 adulte (1 mois)'
    },
    {
      amount: '50,000 FCFA',
      impact: 'Kit de formation professionnelle complet'
    },
    {
      amount: '100,000 FCFA',
      impact: 'Construction d\'une latrine familiale'
    }
  ];

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    setCustomAmount(e.target.value);
    setSelectedAmount('');
  };

  const getCurrentAmount = () => {
    return customAmount || selectedAmount;
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 gradient-bg">
        <div className="container-custom relative z-10">
          <div className="text-center text-white">
            <MotionWrapper animation="fade-in-up" delay={100}>
              <h1 className="text-4xl lg:text-6xl font-bold font-heading mb-6">
                Faire un Don
              </h1>
            </MotionWrapper>
            <MotionWrapper animation="fade-in-up" delay={250}>
              <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90 leading-relaxed">
                Votre générosité peut transformer des vies. Chaque don, petit ou grand, 
                contribue à construire un avenir meilleur pour notre communauté.
              </p>
            </MotionWrapper>
          </div>
        </div>
      </section>

      {/* Impact Examples */}
      <section className="section-padding bg-white dark:bg-neutral-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6 font-heading">
              Votre Impact
            </h2>
            <p className="text-xl text-gray-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Découvrez comment votre don peut faire la différence concrètement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactExamples.map((example, index) => (
              <div key={index} className="card p-6 text-center animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">{example.amount}</div>
                <p className="text-gray-600 dark:text-neutral-400 leading-relaxed">{example.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="section-padding bg-gray-50 dark:bg-neutral-800">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="card p-8 lg:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 font-heading">
                  Effectuer un Don
                </h2>
                <p className="text-gray-600 dark:text-neutral-400">
                  Choisissez le montant et la méthode de paiement qui vous conviennent.
                </p>
              </div>

              <form className="space-y-8">
                {/* Donation Type */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Type de don
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setDonationType('one-time')}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                        donationType === 'one-time'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-semibold dark:text-white">Don unique</div>
                      <div className="text-sm text-gray-600 dark:text-neutral-400">Un don ponctuel</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDonationType('monthly')}
                      className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                        donationType === 'monthly'
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-semibold dark:text-white">Don mensuel</div>
                      <div className="text-sm text-gray-600 dark:text-neutral-400">Un soutien régulier</div>
                    </button>
                  </div>
                </div>

                {/* Project Selection */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Destination du don
                  </label>
                  <div className="grid md:grid-cols-2 gap-4">
                    {projects.map((project) => {
                      const Icon = project.icon;
                      return (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => setSelectedProject(project.id)}
                          className={`p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                            selectedProject === project.id
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className={`w-10 h-10 bg-gradient-to-br ${project.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white">{project.name}</div>
                              <div className="text-sm text-gray-600 dark:text-neutral-400 mt-1">{project.description}</div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Amount Selection */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Montant du don
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                    {predefinedAmounts.map((amount) => (
                      <button
                        key={amount.value}
                        type="button"
                        onClick={() => handleAmountSelect(amount.value)}
                        className={`p-3 rounded-lg border-2 font-semibold transition-all duration-300 ${
                          selectedAmount === amount.value
                            ? 'border-primary-500 bg-primary-500 text-white'
                            : 'border-gray-200 dark:border-neutral-600 hover:border-primary-300 text-gray-700 dark:text-neutral-300'
                        }`}
                      >
                        {amount.label}
                      </button>
                    ))}
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder="Montant personnalisé (FCFA)"
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      className="w-full p-4 border-2 border-gray-200 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Méthode de paiement
                  </label>
                  <div className="grid md:grid-cols-2 gap-4">
                    {paymentMethods.map((method) => {
                      const Icon = method.icon;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setSelectedPayment(method.id)}
                          disabled={!method.available}
                          className={`p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                            selectedPayment === method.id
                              ? 'border-primary-500 bg-primary-50'
                              : method.available
                                ? 'border-gray-200 hover:border-gray-300'
                                : 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-lg flex items-center justify-center`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900 dark:text-white">{method.name}</div>
                              <div className="text-sm text-gray-600 dark:text-neutral-400">{method.description}</div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Donor Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                      placeholder="+228 XX XX XX XX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                      Pays
                    </label>
                    <select className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300">
                      <option value="TG">Togo</option>
                      <option value="BF">Burkina Faso</option>
                      <option value="GH">Ghana</option>
                      <option value="CI">Côte d'Ivoire</option>
                      <option value="FR">France</option>
                      <option value="US">États-Unis</option>
                      <option value="CA">Canada</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                    Message (optionnel)
                  </label>
                  <textarea
                    rows="3"
                    className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                    placeholder="Laissez-nous un message..."
                  ></textarea>
                </div>

                {/* Anonymous Option */}
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id="anonymous"
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="anonymous" className="text-sm text-gray-700 dark:text-neutral-300">
                    Je souhaite rester anonyme
                  </label>
                </div>

                {/* Summary */}
                {getCurrentAmount() && (
                  <div className="bg-primary-50 dark:bg-neutral-700 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Récapitulatif</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span className="font-medium">
                          {donationType === 'one-time' ? 'Don unique' : 'Don mensuel'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Montant:</span>
                        <span className="font-medium">{getCurrentAmount()} FCFA</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">
                          {projects.find(p => p.id === selectedProject)?.name}
                        </span>
                      </div>
                      {selectedPayment && (
                        <div className="flex justify-between">
                          <span>Paiement:</span>
                          <span className="font-medium">
                            {paymentMethods.find(p => p.id === selectedPayment)?.name}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    disabled={!getCurrentAmount() || !selectedPayment}
                    className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    Finaliser le don
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Trust */}
      <section className="section-padding bg-white dark:bg-neutral-900">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 font-heading">
              Sécurité et Transparence
            </h2>
            <p className="text-xl text-gray-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Votre confiance est précieuse. Nous nous engageons à utiliser vos dons 
              de manière transparente et responsable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-heading">Paiements Sécurisés</h3>
              <p className="text-gray-600 dark:text-neutral-400">
                Toutes les transactions sont cryptées et sécurisées par nos partenaires de confiance.
              </p>
            </div>

            <div className="text-center animate-slide-up animation-delay-200">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-heading">Transparence Totale</h3>
              <p className="text-gray-600 dark:text-neutral-400">
                Recevez des rapports réguliers sur l'utilisation de votre don et son impact.
              </p>
            </div>

            <div className="text-center animate-slide-up animation-delay-400">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 font-heading">Impact Garanti</h3>
              <p className="text-gray-600 dark:text-neutral-400">
                100% de votre don va directement aux programmes, frais administratifs couverts séparément.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Ways to Help */}
      <section className="section-padding gradient-bg">
        <div className="container-custom text-center">
          <div className="max-w-4xl mx-auto text-white">
            <MotionWrapper animation="fade-in-up" delay={100}>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-heading">
                Autres Façons d'Aider
              </h2>
            </MotionWrapper>
            <MotionWrapper animation="fade-in-up" delay={250}>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Votre soutien peut prendre différentes formes. Découvrez comment vous pouvez 
                contribuer à notre mission.
              </p>
            </MotionWrapper>
            <div className="grid md:grid-cols-3 gap-6">
              <MotionWrapper animation="fade-in-up" delay={0}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Users className="w-12 h-12 mx-auto mb-4 text-white" />
                  <h3 className="text-xl font-bold mb-3">Bénévolat</h3>
                  <p className="opacity-90 mb-4">Offrez votre temps et vos compétences</p>
                  <a href="/contact" className="text-yellow-300 hover:text-yellow-200 font-medium">
                    En savoir plus →
                  </a>
                </div>
              </MotionWrapper>
              <MotionWrapper animation="fade-in-up" delay={150}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Heart className="w-12 h-12 mx-auto mb-4 text-white" />
                  <h3 className="text-xl font-bold mb-3">Parrainage</h3>
                  <p className="opacity-90 mb-4">Parrainez un enfant ou un projet spécifique</p>
                  <a href="/contact" className="text-yellow-300 hover:text-yellow-200 font-medium">
                    En savoir plus →
                  </a>
                </div>
              </MotionWrapper>
              <MotionWrapper animation="fade-in-up" delay={300}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <Globe className="w-12 h-12 mx-auto mb-4 text-white" />
                  <h3 className="text-xl font-bold mb-3">Partenariat</h3>
                  <p className="opacity-90 mb-4">Collaborez avec nous en tant qu'entreprise</p>
                  <a href="/contact" className="text-yellow-300 hover:text-yellow-200 font-medium">
                    En savoir plus →
                  </a>
                </div>
              </MotionWrapper>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Donate;
