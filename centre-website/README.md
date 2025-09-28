# TG-0810 - Centre d'Aide Communautaire

Un écosystème web complet pour la gestion d'un centre d'aide communautaire au Togo, comprenant un site public moderne et un panneau d'administration avancé.

## 🌟 Fonctionnalités Principales

### 🌐 Site Public
- **Design moderne et responsive** - Interface optimisée pour tous les appareils
- **Navigation intuitive** - Menu fluide avec animations et mode sombre/clair
- **Pages complètes** :
  - 🏠 **Accueil** - Bannière inspirante avec statistiques en temps réel
  - 👥 **Qui sommes-nous** - Mission, vision, valeurs et impact
  - 🎯 **Nos activités** - Galerie interactive des projets
  - 🏢 **Centres** - Localisation et détails des centres
  - 📊 **Projets** - Catalogue filtrable avec système de recherche
  - 👨‍💼 **Notre équipe** - Présentation du personnel et bénévoles
  - 💰 **Faire un don** - Système de paiement multi-plateforme
  - 📞 **Contact** - Formulaire intelligent et informations

### 🔐 Dashboard Utilisateur
- **Tableau de bord personnalisé** selon le type d'utilisateur (Admin, Gestionnaire, Bénévole, Donateur)
- **Gestion des projets** - Création, modification, suivi des projets
- **Statistiques avancées** - KPI et métriques de performance
- **Système de notifications** - Alertes et mises à jour en temps réel
- **Profil utilisateur** - Gestion des informations personnelles

### ⚙️ Panneau d'Administration
- **Interface d'administration complète** avec sidebar moderne
- **Gestion des utilisateurs** - CRUD complet avec système de rôles
- **Gestion des centres** - Administration des centres et leurs informations
- **Gestion des projets** - Supervision et validation des projets
- **Analytics avancées** - Graphiques et statistiques détaillées
- **Gestion du contenu** - Modification des textes et médias du site
- **Paramètres système** - Configuration globale de l'application

### 🔒 Système d'Authentification
- **Authentification sécurisée** avec gestion des sessions
- **Système de rôles** (Admin, Gestionnaire de centre, Bénévole, Donateur, Partenaire)
- **Pages de connexion dédiées** (public et admin)
- **Contrôle d'accès granulaire** selon les permissions
- **Modal d'authentification** pour les actions sensibles

### 💬 Fonctionnalités Communautaires
- **Chat communautaire** - Système de messagerie en temps réel
- **Soumission de projets** - Interface pour proposer de nouveaux projets
- **Système de feedback** - Évaluations et commentaires

## 🚀 Technologies Utilisées

### Frontend
- **React.js 18+** - Framework JavaScript moderne avec hooks
- **React Router v6** - Navigation côté client avec routes protégées
- **Tailwind CSS 3+** - Framework CSS utilitaire avec design system
- **Lucide React** - Bibliothèque d'icônes modernes et cohérentes
- **Framer Motion** - Animations et transitions fluides

### Gestion d'État
- **React Context API** - Gestion globale de l'état (Auth, Centres, Contenu, Thème)
- **Local Storage** - Persistance des données utilisateur
- **Session Management** - Gestion sécurisée des sessions

### Styling & UI
- **CSS Custom Properties** - Variables CSS pour la cohérence
- **Responsive Design** - Mobile-first avec breakpoints adaptatifs
- **Dark/Light Mode** - Thème adaptatif avec transition fluide
- **Component Library** - Composants réutilisables et modulaires

### Outils de Développement
- **ESLint** - Linting et qualité du code
- **Prettier** - Formatage automatique du code
- **PostCSS** - Traitement CSS avancé

## 📦 Installation

### Prérequis
- Node.js (version 14 ou supérieure)
- npm ou yarn

### Étapes d'installation

1. **Cloner le projet**
   ```bash
   git clone https://github.com/votre-username/tg-0810-centre-website.git
   cd tg-0810-centre-website
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Configuration des variables d'environnement**
   ```bash
   cp .env.example .env.local
   # Éditer .env.local avec vos configurations
   ```

4. **Démarrer le serveur de développement**
   ```bash
   npm start
   # ou
   yarn start
   ```

5. **Ouvrir dans le navigateur**
   - Site public : `http://localhost:3000`
   - Dashboard : `http://localhost:3000/dashboard`
   - Admin : `http://localhost:3000/admin`

## 🛠️ Scripts Disponibles

- `npm start` - Démarre le serveur de développement
- `npm run build` - Crée une version de production
- `npm test` - Lance les tests
- `npm run eject` - Éjecte la configuration (irréversible)

## 📁 Structure du Projet

```
tg-0810-centre-website/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── admin/                    # Interface d'administration
│   │   ├── layout/
│   │   │   └── AdminLayout.js
│   │   ├── pages/
│   │   │   ├── Overview.js       # Dashboard admin
│   │   │   ├── Users.js          # Gestion utilisateurs
│   │   │   ├── Centers.js        # Gestion centres
│   │   │   ├── Projects.js       # Gestion projets
│   │   │   ├── Analytics.js      # Statistiques
│   │   │   ├── Community.js      # Modération chat
│   │   │   ├── Content.js        # Gestion contenu
│   │   │   ├── Branding.js       # Identité visuelle
│   │   │   └── Settings.js       # Paramètres
│   │   ├── routes/
│   │   │   └── Guards.js         # Protection des routes
│   │   └── ui/
│   │       ├── Sidebar.js        # Navigation admin
│   │       └── Topbar.js         # Barre supérieure
│   ├── components/
│   │   ├── Animation/
│   │   │   └── MotionWrapper.js  # Animations
│   │   ├── Auth/
│   │   │   ├── AuthModal.js      # Modal de connexion
│   │   │   └── ProjectAuthModal.js
│   │   ├── Chat/
│   │   │   └── ChatRoom.js       # Chat communautaire
│   │   ├── Layout/
│   │   │   ├── Header.js         # En-tête principal
│   │   │   ├── SubHeader.js      # Sous-en-tête
│   │   │   ├── Footer.js         # Pied de page
│   │   │   └── Layout.js         # Layout principal
│   │   ├── SEO/
│   │   │   └── SEO.js            # Métadonnées SEO
│   │   └── UI/
│   │       └── HeroSection.js    # Sections héros
│   ├── contexts/                 # Gestion d'état globale
│   │   ├── AuthContext.js        # Authentification
│   │   ├── CentersContext.js     # Données centres
│   │   ├── ContentContext.js     # Contenu du site
│   │   └── ThemeContext.js       # Thème sombre/clair
│   ├── pages/                    # Pages publiques
│   │   ├── Home.js               # Page d'accueil
│   │   ├── About.js              # À propos
│   │   ├── Activities.js         # Activités
│   │   ├── Centers.js            # Centres
│   │   ├── CenterDetail.js       # Détail centre
│   │   ├── Projects.js           # Projets
│   │   ├── ProjectDetail.js      # Détail projet
│   │   ├── ProjectSubmission.js  # Soumission projet
│   │   ├── Team.js               # Équipe
│   │   ├── Donate.js             # Dons
│   │   ├── Contact.js            # Contact
│   │   ├── Dashboard.js          # Dashboard utilisateur
│   │   ├── Community.js          # Communauté
│   │   └── Login.js              # Connexion
│   ├── App.js                    # Composant principal
│   ├── index.js                  # Point d'entrée
│   └── index.css                 # Styles globaux
├── tailwind.config.js            # Configuration Tailwind
├── postcss.config.js             # Configuration PostCSS
├── package.json                  # Dépendances
└── README.md                     # Documentation
```

## 🎨 Personnalisation

### Système de Design
Le projet utilise un design system cohérent défini dans `tailwind.config.js` :

#### Couleurs
- **Primary** : `#0ea5e9` (Bleu ciel) - Navigation, liens, boutons principaux
- **Secondary** : `#8b5cf6` (Violet) - Accents et éléments secondaires  
- **Accent** : `#eab308` (Jaune/Orange) - Boutons d'action, CTA
- **Neutral** : Palette de gris pour textes et arrière-plans
- **Success** : `#10b981` (Vert) - Messages de succès, validations
- **Warning** : `#f59e0b` (Orange) - Alertes, avertissements
- **Error** : `#ef4444` (Rouge) - Erreurs, actions destructives

#### Typographie
- **Font Family** : Inter (principal), Poppins (titres)
- **Font Sizes** : Échelle harmonieuse de 12px à 96px
- **Font Weights** : 300 (light) à 900 (black)
- **Line Heights** : Optimisés pour la lisibilité

#### Espacements
- **Padding/Margin** : Système basé sur 4px (0.25rem)
- **Breakpoints** : Mobile (0px), Tablet (768px), Desktop (1024px)
- **Container** : Max-width responsive avec padding adaptatif

### Configuration du Contenu

#### Données Dynamiques
Les données sont gérées via les Context APIs :

1. **CentersContext** (`src/contexts/CentersContext.js`)
   ```javascript
   // Modifier les centres, projets et statistiques
   const mockCenters = [
     {
       id: 1,
       name: "Centre Lomé",
       city: "Lomé",
       // ... autres propriétés
     }
   ];
   ```

2. **ContentContext** (`src/contexts/ContentContext.js`)
   ```javascript
   // Modifier les textes du site
   const defaultContent = {
     hero: {
       title: "Votre titre personnalisé",
       subtitle: "Votre sous-titre"
     }
   };
   ```

#### Images et Médias
1. Placez vos images dans `public/images/`
2. Mettez à jour les références dans les composants
3. Optimisez les images (WebP recommandé)

#### Textes et Traductions
- Textes statiques : directement dans les composants
- Textes dynamiques : via ContentContext
- Support multilingue : prêt pour i18n

## 🔐 Système d'Authentification

### Types d'Utilisateurs
Le système supporte 5 types d'utilisateurs avec des permissions différentes :

1. **Admin** (`admin`) - Accès complet à toutes les fonctionnalités
2. **Gestionnaire de Centre** (`center_manager`) - Gestion d'un centre spécifique
3. **Bénévole** (`volunteer`) - Participation aux projets
4. **Donateur** (`donor`) - Suivi des dons et projets soutenus
5. **Partenaire** (`partner`) - Collaboration sur des projets

### Configuration des Comptes
Comptes par défaut (à modifier en production) :

```javascript
// Dans AuthContext.js
const mockUsers = [
  {
    id: 1,
    email: "admin@tg-0810.org",
    password: "admin123",
    type: "admin",
    name: "Administrateur Principal"
  },
  {
    id: 2,
    email: "centre.lome@tg-0810.org", 
    password: "centre123",
    type: "center_manager",
    name: "Centre Lomé"
  }
  // ... autres comptes
];
```

### Routes Protégées
- `/admin/*` - Réservé aux administrateurs
- `/dashboard` - Accessible aux utilisateurs connectés
- `/submit-project` - Gestionnaires et administrateurs uniquement

## 💳 Configuration des Paiements

### Mobile Money (Togo)
```javascript
// Configuration T-Money
const tmoney = {
  apiKey: process.env.REACT_APP_TMONEY_API_KEY,
  merchantId: process.env.REACT_APP_TMONEY_MERCHANT_ID,
  baseUrl: "https://api.tmoney.tg"
};

// Configuration Flooz  
const flooz = {
  apiKey: process.env.REACT_APP_FLOOZ_API_KEY,
  merchantId: process.env.REACT_APP_FLOOZ_MERCHANT_ID,
  baseUrl: "https://api.flooz.tg"
};
```

### Paiements Internationaux
```javascript
// PayPal SDK
const paypal = {
  clientId: process.env.REACT_APP_PAYPAL_CLIENT_ID,
  currency: "USD",
  environment: "sandbox" // ou "production"
};

// Stripe (recommandé)
const stripe = {
  publishableKey: process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY,
  currency: "usd"
};
```

### Configuration EmailJS
```javascript
// Variables d'environnement requises
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id  
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

## 📧 Configuration Email

### Templates EmailJS
1. **Contact Form** - Formulaire de contact
2. **Project Submission** - Soumission de projet
3. **Donation Confirmation** - Confirmation de don
4. **Newsletter** - Inscription newsletter

### SMTP (Alternative)
```javascript
// Configuration SMTP pour production
const smtp = {
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.REACT_APP_EMAIL_USER,
    pass: process.env.REACT_APP_EMAIL_PASS
  }
};
```

## 📱 Responsive Design

### Breakpoints Tailwind
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'sm': '640px',   // Mobile large
      'md': '768px',   // Tablet
      'lg': '1024px',  // Desktop
      'xl': '1280px',  // Desktop large
      '2xl': '1536px'  // Desktop XL
    }
  }
}
```

### Stratégie Mobile-First
- Design optimisé pour mobile en priorité
- Progressive enhancement pour desktop
- Touch-friendly interfaces
- Optimisation des performances mobile

### Tests Responsive
- Chrome DevTools pour simulation
- Tests sur appareils réels recommandés
- Validation sur différentes résolutions

## 🚀 Performance & Optimisations

### Performance Implémentée
- ✅ **Code Splitting** - Chargement lazy des composants
- ✅ **Image Optimization** - Formats WebP et lazy loading
- ✅ **Bundle Optimization** - Tree shaking automatique
- ✅ **CSS Purging** - Tailwind CSS purifié en production
- ✅ **Caching Strategy** - Service Worker pour mise en cache

### Métriques Cibles
- **First Contentful Paint** : < 1.5s
- **Largest Contentful Paint** : < 2.5s
- **Cumulative Layout Shift** : < 0.1
- **First Input Delay** : < 100ms

### SEO Implémenté
- ✅ **React Helmet** - Métadonnées dynamiques
- ✅ **Structured Data** - Schema.org markup
- ✅ **Sitemap XML** - Génération automatique
- ✅ **Robots.txt** - Configuration SEO
- ✅ **Alt Tags** - Images optimisées pour SEO
- ✅ **Semantic HTML** - Structure sémantique

### Accessibilité (WCAG 2.1 AA)
- ✅ **ARIA Labels** - Navigation et formulaires
- ✅ **Keyboard Navigation** - Support complet clavier
- ✅ **Color Contrast** - Ratio 4.5:1 minimum
- ✅ **Screen Readers** - Compatibilité complète
- ✅ **Focus Management** - Indicateurs visuels
- ✅ **Alternative Text** - Images et médias

## 🚀 Déploiement

### Variables d'Environnement
Créer un fichier `.env.local` avec :

```bash
# Authentification
REACT_APP_JWT_SECRET=your_jwt_secret_key
REACT_APP_SESSION_TIMEOUT=3600000

# EmailJS
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key

# Paiements Mobile Money
REACT_APP_TMONEY_API_KEY=your_tmoney_key
REACT_APP_TMONEY_MERCHANT_ID=your_merchant_id
REACT_APP_FLOOZ_API_KEY=your_flooz_key
REACT_APP_FLOOZ_MERCHANT_ID=your_flooz_merchant

# Paiements Internationaux
REACT_APP_PAYPAL_CLIENT_ID=your_paypal_client_id
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_key

# Analytics (optionnel)
REACT_APP_GA_TRACKING_ID=your_google_analytics_id
REACT_APP_HOTJAR_ID=your_hotjar_id

# API Backend (si applicable)
REACT_APP_API_BASE_URL=https://api.tg-0810.org
REACT_APP_API_VERSION=v1
```

### Netlify (Recommandé)
```bash
# 1. Build settings
Build command: npm run build
Publish directory: build

# 2. Environment variables
# Ajouter toutes les variables REACT_APP_* dans Netlify Dashboard

# 3. Redirects (_redirects file)
/*    /index.html   200

# 4. Headers (_headers file)
/*
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
```

### Vercel
```json
// vercel.json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ],
  "env": {
    "REACT_APP_NODE_ENV": "production"
  }
}
```

### Docker (Production)
```dockerfile
# Dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Build Manuel
```bash
# Installation des dépendances
npm install

# Build de production
npm run build

# Test local du build
npm install -g serve
serve -s build -l 3000
```

### Optimisations Pré-Déploiement
```bash
# Analyse du bundle
npm install -g webpack-bundle-analyzer
npx webpack-bundle-analyzer build/static/js/*.js

# Audit de performance
npm audit
npm run build
lighthouse http://localhost:3000 --view

# Tests avant déploiement
npm test -- --coverage --watchAll=false
```

## 🧪 Tests & Qualité

### Tests Unitaires
```bash
# Lancer les tests
npm test

# Tests avec coverage
npm test -- --coverage --watchAll=false

# Tests en mode watch
npm test -- --watch
```

### Tests d'Intégration
```bash
# Installation Cypress
npm install --save-dev cypress

# Lancer les tests E2E
npx cypress open
```

### Linting & Formatage
```bash
# ESLint
npm run lint
npm run lint:fix

# Prettier
npm run format
npm run format:check
```

### Audit de Sécurité
```bash
# Audit des dépendances
npm audit
npm audit fix

# Analyse de sécurité
npm install -g snyk
snyk test
```

## 🤝 Contribution

### Guidelines de Contribution
1. **Fork** le projet depuis GitHub
2. **Créer une branche** feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. **Suivre les conventions** de nommage et de code
4. **Ajouter des tests** pour les nouvelles fonctionnalités
5. **Commit** avec des messages descriptifs (`git commit -m 'feat: ajouter authentification OAuth'`)
6. **Push** vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
7. **Ouvrir une Pull Request** avec description détaillée

### Conventions de Code
- **ESLint** : Configuration Airbnb
- **Prettier** : Formatage automatique
- **Commits** : Convention Conventional Commits
- **Branches** : `feature/`, `bugfix/`, `hotfix/`

### Structure des Commits
```
type(scope): description

feat(auth): ajouter authentification OAuth
fix(ui): corriger responsive sur mobile
docs(readme): mettre à jour documentation
style(css): améliorer design des boutons
refactor(api): optimiser appels API
test(unit): ajouter tests pour AuthContext
```

## 🔒 Sécurité

### Mesures de Sécurité Implémentées
- ✅ **HTTPS Enforced** - Redirection automatique
- ✅ **CSP Headers** - Content Security Policy
- ✅ **XSS Protection** - Sanitisation des inputs
- ✅ **CSRF Protection** - Tokens anti-CSRF
- ✅ **Rate Limiting** - Protection contre le spam
- ✅ **Input Validation** - Validation côté client et serveur

### Rapporter une Vulnérabilité
Pour signaler une vulnérabilité de sécurité :
- Email : security@tg-0810.org
- Utiliser le template de rapport de sécurité
- Délai de réponse : 48h maximum

## 📊 Monitoring & Analytics

### Métriques Suivies
- **Performance** : Core Web Vitals
- **Erreurs** : Crash reports et logs
- **Usage** : Google Analytics 4
- **UX** : Hotjar heatmaps
- **Uptime** : Monitoring 24/7

### Dashboards
- **Performance** : Lighthouse CI
- **Erreurs** : Sentry Dashboard  
- **Analytics** : Google Analytics
- **Infrastructure** : Netlify Analytics

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

### Utilisation Commerciale
- ✅ Usage commercial autorisé
- ✅ Modification autorisée
- ✅ Distribution autorisée
- ✅ Usage privé autorisé

## 📞 Support & Contact

### Support Technique
- **Email** : support@tg-0810.org
- **Documentation** : [docs.tg-0810.org](https://docs.tg-0810.org)
- **Issues GitHub** : [github.com/tg-0810/issues](https://github.com/tg-0810/issues)
- **Discord** : [discord.gg/tg-0810](https://discord.gg/tg-0810)

### Contact Organisation
- **Email général** : contact@tg-0810.org
- **Téléphone** : +228 12 34 56 78
- **Adresse** : Lomé, Togo
- **Site web** : [www.tg-0810.org](https://www.tg-0810.org)

## 🙏 Remerciements

### Technologies & Outils
- [React.js](https://reactjs.org/) - Framework JavaScript moderne
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS utilitaire
- [Lucide React](https://lucide.dev/) - Bibliothèque d'icônes
- [Framer Motion](https://www.framer.com/motion/) - Animations fluides
- [React Router](https://reactrouter.com/) - Navigation côté client

### Services & Plateformes
- [Netlify](https://netlify.com/) - Hébergement et déploiement
- [EmailJS](https://emailjs.com/) - Service d'envoi d'emails
- [Unsplash](https://unsplash.com/) - Photos libres de droits
- [Google Fonts](https://fonts.google.com/) - Typographies web

### Communauté
- **Contributeurs** : Merci à tous les développeurs qui ont contribué
- **Testeurs** : Équipe de test et utilisateurs bêta
- **Designers** : Équipe design pour l'identité visuelle
- **Traducteurs** : Équipe de localisation

---

<div align="center">

**Développé avec ❤️ pour la communauté togolaise**

[🌟 Donner une étoile](https://github.com/tg-0810/centre-website) • [🐛 Signaler un bug](https://github.com/tg-0810/centre-website/issues) • [💡 Suggérer une fonctionnalité](https://github.com/tg-0810/centre-website/discussions)

</div>
