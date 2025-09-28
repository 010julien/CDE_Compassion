import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeToggle = ({ className = '', size = 'md' }) => {
  const { isDark, toggleTheme } = useTheme();

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative ${sizeClasses[size]} rounded-xl
        bg-white/10 dark:bg-white/5
        backdrop-blur-sm border border-white/20 dark:border-white/10
        hover:bg-white/20 dark:hover:bg-white/10
        transition-all duration-300 ease-out
        hover:scale-110 hover:rotate-12
        focus:outline-none focus:ring-2 focus:ring-accent-500/50
        group overflow-hidden
        ${className}
      `}
      aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-400/20 to-primary-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Sun Icon */}
      <Sun 
        className={`
          absolute inset-0 m-auto ${iconSizes[size]} text-amber-400
          transition-all duration-500 ease-out
          ${isDark 
            ? 'opacity-0 rotate-180 scale-50' 
            : 'opacity-100 rotate-0 scale-100'
          }
        `} 
      />
      
      {/* Moon Icon */}
      <Moon 
        className={`
          absolute inset-0 m-auto ${iconSizes[size]} text-blue-300
          transition-all duration-500 ease-out
          ${isDark 
            ? 'opacity-100 rotate-0 scale-100' 
            : 'opacity-0 -rotate-180 scale-50'
          }
        `} 
      />
      
      {/* Ripple effect */}
      <div className="absolute inset-0 rounded-xl bg-white/20 scale-0 group-active:scale-100 transition-transform duration-200" />
    </button>
  );
};

export default ThemeToggle;
