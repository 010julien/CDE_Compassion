import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, ArrowUp } from 'lucide-react';
import { useContent } from '../../contexts/ContentContext';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { content } = useContent();

  const quickLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Qui sommes-nous', href: '/about' },
    { name: 'Nos activités', href: '/activities' },
    { name: 'Notre équipe', href: '/team' },
    { name: 'Partenariats', href: '/contact' },
    { name: 'Contact', href: '/contact' },
  ];

  const supportLinks = [
    { name: 'Faire un don', href: '/donate' },
    { name: 'Devenir bénévole', href: '/contact' },
    { name: 'Partenariats', href: '/contact' },
    { name: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: Facebook, color: 'hover:bg-blue-600' },
    { name: 'Twitter', href: '#', icon: Twitter, color: 'hover:bg-sky-500' },
    { name: 'Instagram', href: '#', icon: Instagram, color: 'hover:bg-pink-600' },
    { name: 'YouTube', href: '#', icon: Youtube, color: 'hover:bg-red-600' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-900 text-white relative">
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center shadow-large transition-all duration-300 hover:scale-110"
        aria-label="Retour en haut"
      >
        <ArrowUp className="w-5 h-5 text-white" />
      </button>

      <div className="container">
        {/* Main Footer Content */}
        <div className="pt-20 pb-12">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 gradient-primary rounded-2xl flex items-center justify-center shadow-soft">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-heading">{content?.branding?.siteTitle || "Centre d'Aide"}</h3>
                  <p className="text-sm text-neutral-400 font-medium">{content?.branding?.tagline || 'Communautaire'}</p>
                </div>
              </div>
              <p className="text-neutral-400 mb-8 leading-relaxed">
                {content?.footer?.aboutText || "Nous œuvrons chaque jour pour améliorer les conditions de vie de notre communauté à travers l'éducation, la santé et le développement social."}
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className={`w-11 h-11 bg-neutral-800 ${social.color} rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-soft`}
                      aria-label={social.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Liens rapides</h4>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-neutral-400 hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Comment aider</h4>
              <ul className="space-y-4">
                {supportLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-neutral-400 hover:text-white hover:translate-x-1 transition-all duration-300 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-white">Contact</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-600/20 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Adresse</p>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      123 Rue de l'Espoir<br />
                      Lomé, Togo
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Téléphone</p>
                    <p className="text-neutral-400 text-sm">+228 12 34 56 78</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-accent-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium mb-1">Email</p>
                    <p className="text-neutral-400 text-sm">contact@centre-aide.tg</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-neutral-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-400 text-sm">
              &copy; {currentYear} Centre d'Aide Communautaire. Tous droits réservés.
            </p>
            <div className="flex gap-8">
              <Link to="/privacy" className="text-neutral-400 hover:text-white text-sm transition-colors duration-300">
                Politique de confidentialité
              </Link>
              <Link to="/terms" className="text-neutral-400 hover:text-white text-sm transition-colors duration-300">
                Conditions d'utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
