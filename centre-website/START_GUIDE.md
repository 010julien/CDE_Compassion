# 🚀 Guide de Démarrage - Centre Website TG-0810

## ✅ Problèmes Résolus

1. **Axios installé** ✅
2. **Erreur AuthContext corrigée** ✅
3. **Fichier .env créé** ✅

## 🎯 Démarrage Rapide

### Option 1: Port par défaut (3000)
```bash
npm start
```

### Option 2: Port alternatif (3001) - Recommandé
```bash
npm run start:3001
```

## 🔧 Configuration

Le fichier `.env` a été créé avec la configuration par défaut :
- Backend API: `http://localhost:3002`
- Mode développement activé

## 🧪 Test de Connexion

Une fois l'application démarrée :

1. **Accéder à l'admin** : `http://localhost:3001/admin`
2. **Se connecter avec** :
   - Email: `admin@tg-0810.org`
   - Mot de passe: `admin123`

3. **Tester la connexion backend** :
   - Aller dans **Paramètres** → **Diagnostic Système**
   - Cliquer sur **"Lancer les tests"**

## 🎛️ Fonctionnalités Disponibles

### Mode Hybride
- **🔗 API** : Utilise le backend si disponible
- **🎭 Simulé** : Données de développement en fallback

### Pages Admin
- **Dashboard** : Vue d'ensemble avec statistiques
- **Analytics** : Métriques détaillées
- **Centres** : Gestion des centres
- **Projets** : Suivi des projets
- **Utilisateurs** : Gestion des utilisateurs
- **Paramètres** : Configuration et diagnostic

## 🐛 Si des Erreurs Persistent

### Vérifier les dépendances
```bash
npm install
```

### Nettoyer le cache
```bash
npm start -- --reset-cache
```

### Vérifier les ports utilisés
```bash
netstat -ano | findstr :3000
netstat -ano | findstr :3001
```

## 🔄 Backend Connection

Le système fonctionne même **sans backend** grâce au système de fallback !

### Avec Backend (Optionnel)
1. Démarrer le backend TG-0810 sur le port 3002
2. Les données seront automatiquement récupérées de l'API

### Sans Backend
1. Les données simulées seront utilisées
2. Toutes les fonctionnalités restent disponibles

---

**🎉 Votre application est maintenant prête !**

Utilisez `npm run start:3001` pour éviter les conflits de port.
