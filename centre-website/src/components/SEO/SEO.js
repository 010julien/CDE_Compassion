import React, { useEffect } from 'react';

const SEO = ({
  title = "TG-0810 Centre d'Aide Communautaire - Ensemble pour un avenir meilleur",
  description = "Nous œuvrons chaque jour pour améliorer les conditions de vie de notre communauté à travers l'éducation, la santé et le développement social.",
  keywords = "centre d'aide, communauté, éducation, santé, développement social, Togo, Lomé, don, bénévolat",
  image = "/og-image.jpg",
  url = "https://centre-aide.tg",
  type = "website",
  author = "Centre d'Aide Communautaire",
  locale = "fr_FR",
  siteName = "Centre d'Aide Communautaire"
}) => {
  const fullTitle = title.includes("Centre d'Aide") ? title : `${title} | Centre d'Aide Communautaire`;
  const fullUrl = url.startsWith('http') ? url : `https://centre-aide.tg${url}`;
  const fullImage = image.startsWith('http') ? image : `https://centre-aide.tg${image}`;

  useEffect(() => {
    // Update document title
    document.title = fullTitle;
    
    // Update or create meta tags
    const updateMetaTag = (name, content, property = false) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector);
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', name);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('author', author);
    updateMetaTag('robots', 'index, follow');
    updateMetaTag('language', 'French');
    updateMetaTag('theme-color', '#0ea5e9');

    // Open Graph tags
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:title', fullTitle, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', fullImage, true);
    updateMetaTag('og:url', fullUrl, true);
    updateMetaTag('og:site_name', siteName, true);
    updateMetaTag('og:locale', locale, true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', fullTitle);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', fullImage);
    updateMetaTag('twitter:creator', '@centre_aide');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // Structured Data
    let structuredData = document.querySelector('script[type="application/ld+json"]');
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.setAttribute('type', 'application/ld+json');
      document.head.appendChild(structuredData);
    }
    
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Centre d'Aide Communautaire",
      "description": description,
      "url": "https://centre-aide.tg",
      "logo": "https://centre-aide.tg/logo.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+228-12-34-56-78",
        "contactType": "customer service",
        "availableLanguage": ["French"]
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Rue de l'Espoir",
        "addressLocality": "Lomé",
        "addressCountry": "TG"
      },
      "sameAs": [
        "https://facebook.com/centre-aide-communautaire",
        "https://twitter.com/centre_aide",
        "https://instagram.com/centre_aide_communautaire"
      ]
    });

  }, [fullTitle, description, keywords, author, fullUrl, fullImage, type, siteName, locale]);

  return null; // Ce composant ne rend rien visuellement
};

export default SEO;
