# Guide de Connexion Backend - TG-0810

## 🚀 Configuration Rapide

### 1. Configuration de l'environnement

Copiez le fichier `.env.example` vers `.env` :
```bash
cp .env.example .env
```

Modifiez les variables dans `.env` :
```env
# Configuration Backend API
REACT_APP_API_URL=http://localhost:3002

# Mode développement (true pour utiliser les données simulées en fallback)
REACT_APP_DEV_MODE=true
```

### 2. Démarrage du Backend

Assurez-vous que le backend TG-0810 est démarré :
```bash
cd ../Backend/tg-0810-backend
npm run start:dev
```

Le backend devrait être accessible sur `http://localhost:3002`

### 3. Démarrage du Frontend

```bash
npm start
```

Le frontend sera accessible sur `http://localhost:3000`

## 🔧 Test de Connexion

### Via l'Interface Admin

1. Connectez-vous à l'admin avec :
   - Email: `admin@tg-0810.org`
   - Mot de passe: `admin123` (données simulées) ou `admin123456` (backend)

2. Allez dans **Paramètres** → **Diagnostic Système**

3. Cliquez sur **"Lancer les tests"** pour vérifier la connexion

### Via la Console du Navigateur

```javascript
// Importer la fonction de test
import { testBackendConnection, logTestResults } from './src/utils/testConnection';

// Lancer les tests
testBackendConnection().then(logTestResults);
```

## 📊 Fonctionnalités Connectées

### ✅ Authentification
- Connexion/Déconnexion
- Gestion des tokens JWT
- Vérification des permissions
- Fallback vers données simulées

### ✅ Dashboard & Analytics
- Statistiques en temps réel
- Données par rôle (Admin/Manager)
- Graphiques et métriques
- Bouton de basculement API/Simulé

### ✅ Gestion des Données
- **Utilisateurs** : CRUD complet
- **Centres** : Gestion des centres
- **Projets** : Suivi des projets
- **Donations** : Traitement des paiements

### ✅ Services de Paiement
- T-Money (Togo)
- Flooz (Togo)
- Stripe (International)
- PayPal (International)

## 🎛️ Basculement API/Simulé

Chaque page admin dispose d'un bouton pour basculer entre :
- 🔗 **Mode API** : Utilise les vraies données du backend
- 🎭 **Mode Simulé** : Utilise les données de développement

## 🐛 Dépannage

### Backend inaccessible
1. Vérifiez que le backend est démarré
2. Vérifiez l'URL dans `.env`
3. Vérifiez les logs du backend

### Erreurs d'authentification
1. Vérifiez les identifiants de test
2. Vérifiez que les utilisateurs existent dans la base
3. Consultez les logs d'authentification

### Données manquantes
1. Vérifiez que la base de données est initialisée
2. Utilisez le mode simulé en fallback
3. Consultez les logs des services

## 📝 Identifiants de Test

### Backend (si configuré)
```
Admin:
- Email: admin@tg-0810.org
- Mot de passe: admin123456

Manager:
- Email: manager@tg-0810.org  
- Mot de passe: manager123456
```

### Simulé (toujours disponible)
```
Admin:
- Email: admin@tg-0810.org
- Mot de passe: admin123

Centre Manager:
- Email: centre.lome@tg-0810.org
- Mot de passe: centre123

Bénévole:
- Email: benevole@tg-0810.org
- Mot de passe: benevole123
```

## 🔄 Synchronisation des Données

Le système utilise une approche hybride :
1. **Priorité au Backend** : Essaie d'abord l'API
2. **Fallback Simulé** : Utilise les données locales si l'API échoue
3. **Indicateurs Visuels** : Montre clairement la source des données

## 📈 Monitoring

### Indicateurs de Statut
- 🟢 **Vert** : Backend connecté et fonctionnel
- 🟡 **Jaune** : Chargement en cours
- 🔴 **Rouge** : Erreur de connexion

### Logs et Debug
- Console du navigateur pour les erreurs
- Composant de test intégré dans l'admin
- Messages d'erreur détaillés

## 🚀 Prochaines Étapes

1. **Configurer la base de données** avec des données de test
2. **Tester tous les endpoints** via l'interface
3. **Configurer les services de paiement** avec les vraies clés
4. **Déployer en production** avec les bonnes URLs

---

**Note** : Ce système est conçu pour fonctionner même si le backend n'est pas disponible, grâce au système de fallback vers les données simulées.
