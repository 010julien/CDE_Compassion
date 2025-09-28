import React, { useEffect, useRef, useState } from 'react';

// Hook personnalisé pour détecter si un élément est visible
const useInView = (options = {}) => {
  const { threshold = 0.1, triggerOnce = true } = options;
  const elementRef = useRef();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, triggerOnce]);

  return [elementRef, isVisible];
};

// Composant wrapper principal avec animations CSS
const MotionWrapper = ({ 
  children, 
  animation = 'fade-in-up',
  delay = 0, 
  duration = 600,
  threshold = 0.1,
  triggerOnce = true,
  className = "",
  ...props 
}) => {
  const [ref, inView] = useInView({ threshold, triggerOnce });

  const animationStyle = {
    opacity: inView ? 1 : 0,
    transform: getTransform(animation, inView),
    transition: `all ${duration}ms cubic-bezier(0.6, -0.05, 0.01, 0.99) ${delay}ms`,
  };

  return (
    <div
      ref={ref}
      style={animationStyle}
      className={className}
      {...props}
    >
      {children}
    </div>
  );
};

// Fonction helper pour les transformations
const getTransform = (animation, inView) => {
  if (inView) return 'translateY(0) translateX(0) scale(1)';
  
  switch (animation) {
    case 'fade-in-up':
      return 'translateY(30px)';
    case 'fade-in-down':
      return 'translateY(-30px)';
    case 'fade-in-left':
      return 'translateX(-30px)';
    case 'fade-in-right':
      return 'translateX(30px)';
    case 'scale-in':
      return 'scale(0.9)';
    case 'slide-in-up':
      return 'translateY(60px)';
    default:
      return 'translateY(30px)';
  }
};

// Composant pour les animations de texte
export const AnimatedText = ({ 
  text, 
  className = "", 
  delay = 0,
  ...props 
}) => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const letters = Array.from(text);

  return (
    <div ref={ref} className={className} {...props}>
      {letters.map((letter, index) => (
        <span
          key={index}
          style={{
            display: 'inline-block',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: `all 0.6s cubic-bezier(0.6, -0.05, 0.01, 0.99) ${delay + index * 30}ms`,
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </div>
  );
};

// Composant pour les animations de compteur
export const AnimatedCounter = ({ 
  from = 0, 
  to, 
  duration = 2000, 
  className = "",
  suffix = "",
  ...props 
}) => {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;

    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.round(from + (to - from) * easeOutQuart);
      
      setCount(currentCount);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [inView, from, to, duration]);

  return (
    <div ref={ref} className={className} {...props}>
      {count}{suffix}
    </div>
  );
};

// Composant pour les cartes avec effet hover
export const HoverCard = ({ 
  children, 
  className = "",
  ...props 
}) => {
  return (
    <div
      className={`transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default MotionWrapper;
