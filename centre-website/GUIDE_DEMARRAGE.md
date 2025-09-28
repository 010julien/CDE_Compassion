# 🚀 Guide de Démarrage Rapide

## Étapes pour lancer le site

### 1. Installation des dépendances
```bash
cd centre-website
npm install
```

### 2. Démarrage du serveur de développement
```bash
npm start
```

Le site sera accessible à l'adresse : `http://localhost:3000`

## 📋 Checklist de personnalisation

### ✅ Contenu à personnaliser

- [ ] **Informations générales** dans `src/constants/siteData.js`
  - Nom du centre
  - Adresse et coordonnées
  - Réseaux sociaux

- [ ] **Images** (remplacer les placeholders)
  - Logo du centre
  - Photos de l'équipe
  - Images des projets
  - Photos des activités

- [ ] **Équipe** dans `src/pages/Team.js`
  - Informations des membres
  - Photos du staff
  - Rôles et responsabilités

- [ ] **Projets** dans `src/pages/Activities.js`
  - Descriptions des activités
  - Photos des projets
  - Résultats obtenus

### ✅ Configuration technique

- [ ] **Variables d'environnement**
  - Copier `.env.example` vers `.env`
  - Configurer les clés API (PayPal, Stripe, etc.)
  - Configurer EmailJS pour le formulaire de contact

- [ ] **Paiements en ligne**
  - Configurer PayPal
  - Intégrer T-Money/Flooz (APIs locales)
  - Configurer Stripe pour les cartes bancaires

- [ ] **Formulaire de contact**
  - Créer un compte EmailJS
  - Configurer le service email
  - Tester l'envoi de messages

## 🎨 Personnalisation du design

### Couleurs
Modifiez les couleurs dans `tailwind.config.js` :
```javascript
colors: {
  primary: { /* Votre couleur principale */ },
  secondary: { /* Votre couleur secondaire */ },
  accent: { /* Votre couleur d'accent */ }
}
```

### Polices
Changez les polices dans `public/index.html` et `tailwind.config.js`

## 📱 Optimisations recommandées

### Performance
- [ ] Optimiser les images (format WebP)
- [ ] Implémenter le lazy loading
- [ ] Minifier les ressources

### SEO
- [ ] Ajouter les métadonnées appropriées
- [ ] Créer un sitemap.xml
- [ ] Optimiser les balises alt des images

### Accessibilité
- [ ] Vérifier le contraste des couleurs
- [ ] Ajouter les labels ARIA
- [ ] Tester la navigation au clavier

## 🚀 Déploiement

### Option 1: Netlify (Recommandé)
1. Connecter votre repository GitHub
2. Configurer les variables d'environnement
3. Déploiement automatique

### Option 2: Vercel
1. Importer depuis GitHub
2. Configuration automatique
3. Déploiement en un clic

### Option 3: Build manuel
```bash
npm run build
```
Déployer le contenu du dossier `build/`

## 📞 Support

Pour toute question technique :
- Consultez la documentation React.js
- Vérifiez la documentation Tailwind CSS
- Contactez le développeur si nécessaire

## 🔧 Commandes utiles

```bash
# Démarrer en développement
npm start

# Créer une version de production
npm run build

# Lancer les tests
npm test

# Analyser le bundle
npm run build && npx serve -s build
```

## 📝 Notes importantes

1. **Images** : Remplacez tous les `/api/placeholder/` par vos vraies images
2. **Contenu** : Personnalisez tous les textes selon votre centre
3. **Contact** : Mettez à jour toutes les informations de contact
4. **Légal** : Ajoutez vos mentions légales et politique de confidentialité

---

**Bon développement ! 🎉**
