import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Users, Heart, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/UI/HeroSection';
import MotionWrapper from '../components/Animation/MotionWrapper';
import SEO from '../components/SEO/SEO';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  });

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Adresse',
      details: ['123 Rue de l\'Espoir', 'Quartier Nyékonakpoè', 'Lomé, Togo'],
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Phone,
      title: 'Téléphone',
      details: ['+228 12 34 56 78', '+228 98 76 54 32'],
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['contact@centre-aide.tg', 'info@centre-aide.tg'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Clock,
      title: 'Horaires',
      details: ['Lun - Ven: 8h00 - 17h00', 'Sam: 8h00 - 12h00', 'Dim: Fermé'],
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const contactTypes = [
    { value: 'general', label: 'Information générale', icon: MessageCircle },
    { value: 'volunteer', label: 'Devenir bénévole', icon: Users },
    { value: 'donation', label: 'Question sur les dons', icon: Heart },
    { value: 'partnership', label: 'Partenariat', icon: Users },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-600' },
    { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici, vous intégreriez EmailJS ou votre service d'email
    console.log('Form submitted:', formData);
    alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
  };

  return (
    <>
      <SEO 
        title="Contact"
        description="Contactez le TG-0810 Centre d'Aide Communautaire. Nous sommes là pour répondre à vos questions et vous accompagner dans votre engagement."
        keywords="contact, adresse, téléphone, email, bénévolat, don, partenariat"
      />
      
      <div className="overflow-hidden">
        {/* Hero Section */}
        <HeroSection
          subtitle="Nous Contacter"
          title="Contactez-nous"
          description="Nous sommes là pour répondre à vos questions et vous accompagner dans votre engagement à nos côtés."
          size="medium"
        >
          <Link to="/donate" className="btn-primary btn-lg group">
            <Heart className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
            <span>Faire un don</span>
          </Link>
          <Link to="/about" className="btn-secondary btn-lg group">
            <span>En savoir plus</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </HeroSection>

      {/* Contact Information */}
      <section className="section-padding bg-white dark:bg-neutral-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6 font-heading">
              Nos Coordonnées
            </h2>
            <p className="text-xl text-gray-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Plusieurs moyens pour nous joindre selon vos préférences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="text-center animate-slide-up" style={{animationDelay: `${index * 150}ms`}}>
                  <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-heading">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 dark:text-neutral-400">{detail}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding bg-gray-50 dark:bg-neutral-800">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-slide-up">
              <div className="card p-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 font-heading">
                  Envoyez-nous un message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Contact Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-3">
                      Type de demande
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {contactTypes.map((type) => {
                        const Icon = type.icon;
                        return (
                          <button
                            key={type.value}
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, type: type.value }))}
                            className={`p-3 rounded-lg border-2 text-left transition-all duration-300 ${
                              formData.type === type.value
                                ? 'border-primary-500 bg-primary-50 text-primary-700'
                                : 'border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-center space-x-2">
                              <Icon className="w-4 h-4" />
                              <span className="text-sm font-medium">{type.label}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                        placeholder="Votre nom complet"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                        placeholder="+228 XX XX XX XX"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                        Sujet *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                        placeholder="Sujet de votre message"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-neutral-300 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full p-3 border border-gray-300 dark:border-neutral-600 dark:bg-neutral-700 dark:text-white rounded-lg focus:border-primary-500 focus:outline-none transition-colors duration-300"
                      placeholder="Décrivez votre demande en détail..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary btn-lg"
                  >
                    <Send className="w-5 h-5" />
                    Envoyer le message
                  </button>
                </form>
              </div>
            </div>

            {/* Map & Additional Info */}
            <div className="animate-slide-up animation-delay-200">
              <div className="space-y-8">
                {/* Map Placeholder */}
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-heading">
                    Notre Localisation
                  </h3>
                  <div className="bg-gray-200 dark:bg-neutral-700 rounded-lg h-64 flex items-center justify-center mb-4">
                    <p className="text-gray-500 dark:text-neutral-400">Carte interactive Google Maps</p>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-neutral-400">
                    <p className="font-medium">Centre d'Aide Communautaire</p>
                    <p>123 Rue de l'Espoir, Quartier Nyékonakpoè</p>
                    <p>Lomé, Togo</p>
                  </div>
                </div>

                {/* Quick Contact */}
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-heading">
                    Contact Rapide
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Appelez-nous</p>
                        <a href="tel:+22812345678" className="text-primary-600 hover:text-primary-700">
                          +228 12 34 56 78
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Mail className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Écrivez-nous</p>
                        <a href="mailto:contact@centre-aide.tg" className="text-primary-600 hover:text-primary-700">
                          contact@centre-aide.tg
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <MessageCircle className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">WhatsApp</p>
                        <a href="https://wa.me/22812345678" className="text-primary-600 hover:text-primary-700">
                          +228 12 34 56 78
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 font-heading">
                    Suivez-nous
                  </h3>
                  <div className="flex space-x-4">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          className={`w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-110 ${social.color}`}
                          aria-label={social.name}
                        >
                          <Icon className="w-6 h-6" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white dark:bg-neutral-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6 font-heading">
              Questions Fréquentes
            </h2>
            <p className="text-xl text-gray-600 dark:text-neutral-400 max-w-3xl mx-auto">
              Trouvez rapidement les réponses aux questions les plus courantes.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                question: "Comment puis-je devenir bénévole ?",
                answer: "Pour devenir bénévole, contactez-nous via le formulaire ci-dessus en sélectionnant 'Devenir bénévole'. Nous organisons des sessions d'orientation mensuelles pour accueillir les nouveaux bénévoles."
              },
              {
                question: "Mes dons sont-ils déductibles des impôts ?",
                answer: "Oui, notre organisation est reconnue d'utilité publique. Nous vous fournirons un reçu fiscal pour tous vos dons qui vous permettra de bénéficier d'une déduction fiscale selon la législation en vigueur."
              },
              {
                question: "Comment puis-je suivre l'utilisation de mon don ?",
                answer: "Nous envoyons des rapports trimestriels à tous nos donateurs détaillant l'utilisation des fonds et l'impact de nos programmes. Vous pouvez également visiter notre centre pour voir nos projets en action."
              },
              {
                question: "Proposez-vous des stages ou des programmes d'échange ?",
                answer: "Oui, nous accueillons régulièrement des stagiaires et participons à des programmes d'échange. Contactez-nous pour discuter des opportunités disponibles selon votre profil et vos objectifs."
              }
            ].map((faq, index) => (
              <div key={index} className="card p-6 animate-slide-up" style={{animationDelay: `${index * 100}ms`}}>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 font-heading">
                  {faq.question}
                </h3>
                <p className="text-gray-600 dark:text-neutral-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

        {/* Visit Us */}
        <section className="section gradient-primary">
          <div className="container text-center">
            <MotionWrapper animation="fade-in-up">
              <div className="max-w-4xl mx-auto text-white">
                <h2 className="text-3xl lg:text-4xl font-bold mb-6 font-heading text-white">
                  Venez Nous Rendre Visite
                </h2>
                <p className="text-xl mb-8 opacity-90 leading-relaxed text-white">
                  Nos portes sont ouvertes ! Venez découvrir nos installations, 
                  rencontrer notre équipe et voir nos projets en action.
                </p>
              </div>
            </MotionWrapper>
            
            <MotionWrapper animation="fade-in-up" delay={200}>
              <div className="grid md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Clock className="w-12 h-12 mb-4 text-white" />
                  <h3 className="text-xl font-bold mb-3 text-white">Horaires de visite</h3>
                  <div className="space-y-1 opacity-90 text-white">
                    <p className="text-white">Lundi - Vendredi: 8h00 - 17h00</p>
                    <p className="text-white">Samedi: 8h00 - 12h00</p>
                    <p className="text-white">Dimanche: Fermé</p>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Users className="w-12 h-12 mb-4 text-white" />
                  <h3 className="text-xl font-bold mb-3 text-white">Visites guidées</h3>
                  <p className="opacity-90 mb-4 text-white">
                    Réservez une visite guidée pour découvrir tous nos programmes et rencontrer nos bénéficiaires.
                  </p>
                  <Link to="tel:+22812345678" className="text-yellow-300 hover:text-yellow-200 font-medium transition-colors duration-300">
                    Réserver une visite →
                  </Link>
                </div>
              </div>
            </MotionWrapper>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
