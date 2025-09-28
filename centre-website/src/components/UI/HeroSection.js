import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import MotionWrapper from '../Animation/MotionWrapper';

const HeroSection = ({ 
  title, 
  subtitle, 
  description, 
  children, 
  backgroundImage, 
  overlay = true,
  size = 'large', // 'small', 'medium', 'large'
  className = '' 
}) => {
  const { isDark } = useTheme();

  const sizeClasses = {
    small: 'py-20 lg:py-24',
    medium: 'py-24 lg:py-32',
    large: 'py-32 lg:py-40'
  };

  const overlayClass = overlay 
    ? isDark 
      ? 'bg-gradient-to-br from-neutral-900/90 via-neutral-900/85 to-primary-900/90'
      : 'bg-gradient-to-br from-neutral-900/80 via-neutral-900/70 to-primary-900/80'
    : '';

  return (
    <section className={`
      relative overflow-hidden ${sizeClasses[size]}
      ${isDark ? 'bg-neutral-900' : 'bg-neutral-900'}
      ${className}
    `}>
      {/* Background Image */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-transparent to-accent-600/20" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,107,107,0.2),transparent_50%)]" />
      </div>
      
      {/* Overlay */}
      {overlay && (
        <div className={`absolute inset-0 ${overlayClass}`} />
      )}
      
      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-white/20 rounded-full animate-pulse`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            
            {/* Subtitle Badge */}
            {subtitle && (
              <MotionWrapper animation="fade-in-up" delay={200}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6">
                  <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" />
                  {subtitle}
                </div>
              </MotionWrapper>
            )}
            
            {/* Title */}
            {title && (
              <MotionWrapper animation="fade-in-up" delay={400}>
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading text-white mb-6 leading-tight">
                  {title}
                </h1>
              </MotionWrapper>
            )}
            
            {/* Description */}
            {description && (
              <MotionWrapper animation="fade-in-up" delay={600}>
                <p className="text-lg md:text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
                  {description}
                </p>
              </MotionWrapper>
            )}
            
            {/* Children (CTA buttons, etc.) */}
            {children && (
              <MotionWrapper animation="fade-in-up" delay={800}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  {children}
                </div>
              </MotionWrapper>
            )}
            
          </div>
        </div>
      </div>
      
      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-16 text-neutral-50 dark:text-neutral-900 fill-current"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
          />
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
          />
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
