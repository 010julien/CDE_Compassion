import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Home, Info, Users, Phone, Heart } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import ThemeToggle from '../UI/ThemeToggle';
import { useContent } from '../../contexts/ContentContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { isDark } = useTheme();
  const { content } = useContent();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Accueil', href: '/', icon: Home },
    { name: 'Qui sommes-nous', href: '/about', icon: Info },
    
    
    
    { name: 'Notre équipe', href: '/team', icon: Users },
    { name: 'Contact', href: '/contact', icon: Phone },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`fixed w-full z-50 p-2 transition-all duration-500 ${
      isScrolled 
        ? isDark
          ? 'p-2 bg-neutral-900/95 backdrop-blur-xl shadow-large border-b border-neutral-800' 
          : 'p-2 bg-white/95 backdrop-blur-xl shadow-soft border-b border-neutral-100'
        : 'p-2 bg-transparent'
    }`}>
      <div className="p-2 container">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-11 h-11 lg:w-12 lg:h-12 gradient-primary rounded-2xl flex items-center justify-center overflow-hidden transform group-hover:scale-110 transition-all duration-300 shadow-soft group-hover:shadow-medium">
                {content?.branding?.logoUrl ? (
                  <img src={content.branding.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <Heart className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                )}
              </div>
              <div className="absolute -inset-1 gradient-primary rounded-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-300 blur-sm"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-xl lg:text-1xl font-bold font-heading transition-colors duration-300 ${
                isScrolled 
                  ? (isDark ? 'text-white' : 'text-neutral-900')
                  : (isDark ? 'text-white' : 'text-black')
              }`}>
                {content?.branding?.siteTitle || 'TG-0810'}
              </h1>
              <p className={`text-sm font-medium transition-colors duration-300 ${
                isScrolled 
                  ? (isDark ? 'text-neutral-300' : 'text-neutral-600')
                  : (isDark ? 'text-white/80' : 'text-black/80')
              }`}>
                {content?.branding?.tagline || 'Solidarité • Impact • Communautés'}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className=" hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex justify-center items-center gap-2 nav-link group relative ${
                    active 
                      ? isScrolled
                        ? isDark
                          ? 'text-black bg-white/10 border border-white/20'
                          : 'nav-link-active'
                        : 'text-black bg-white/10 border border-white/20'
                      : isScrolled
                        ? isDark
                          ? 'text-neutral-300 hover:text-white hover:bg-white/10'
                          : 'text-neutral-700 hover:text-primary-700 hover:bg-primary-50'
                        : 'text-black/90 hover:text-black hover:bg-white/90'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                  {active && (
                    <div className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full transition-colors duration-300 ${
                      isScrolled 
                        ? isDark 
                          ? 'bg-white' 
                          : 'bg-primary-600'
                        : 'bg-white'
                    }`}></div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle */}
            <ThemeToggle />
            
            {/* Donate Button */}
            <Link
              to="/donate"
              className="btn-accent btn-md group"
            >
              <Heart className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              <span>Faire un don</span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Theme Toggle Mobile */}
            <ThemeToggle size="sm" />
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                isScrolled 
                  ? isDark
                    ? 'text-neutral-300 hover:bg-white/10' 
                    : 'text-neutral-700 hover:bg-neutral-100'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Menu de navigation"
            >
              <div className="relative w-6 h-6">
                <Menu className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
                }`} />
                <X className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                  isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
                }`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden absolute top-full left-0 right-0 transition-all duration-300 ${
          isMenuOpen 
            ? 'opacity-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}>
          <div className={`backdrop-blur-xl shadow-large border rounded-3xl mx-4 mt-2 overflow-hidden ${
            isDark 
              ? 'bg-neutral-900/95 border-neutral-800' 
              : 'bg-white/95 border-neutral-100'
          }`}>
            <nav className="py-4">
              {navigation.map((item, index) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 px-6 py-3 font-medium transition-all duration-300 ${
                      active
                        ? isDark
                          ? 'bg-white/10 text-white border-r-4 border-accent-500'
                          : 'bg-primary-50 text-primary-700 border-r-4 border-primary-500'
                        : isDark
                          ? 'text-neutral-300 hover:bg-white/5 hover:text-white'
                          : 'text-neutral-700 hover:bg-neutral-50'
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className={`px-6 py-3 border-t mt-2 ${
                isDark ? 'border-neutral-800' : 'border-neutral-100'
              }`}>
                <Link
                  to="/donate"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-accent btn-md w-full"
                >
                  <Heart className="w-4 h-4" />
                  <span>Faire un don</span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
