# 🚀 Guide de Démarrage Rapide - Module Centers

## ✅ **Statut Actuel**
- ✅ **Serveur démarré** sur `http://localhost:3002`
- ✅ **Module Centers** intégré et fonctionnel
- ✅ **Sécurité active** - Routes protégées par JWT
- ✅ **Base de données** SQLite synchronisée

## 🔑 **Étapes pour Tester le Module Centers**

### **1. Obtenir un Token d'Authentification**

#### Connexion Admin (si existe déjà)
```bash
POST http://localhost:3002/auth/login
Content-Type: application/json

{
  "email": "admin@tg-0810.org",
  "password": "admin123456"
}
```

#### Ou Créer un Admin
```bash
POST http://localhost:3002/auth/register
Content-Type: application/json

{
  "email": "admin@tg-0810.org", 
  "password": "admin123456",
  "name": "Administrateur Principal"
}
```

**Copier le `accessToken` reçu pour les tests suivants**

### **2. Tester les Endpoints Centers**

#### Créer le Premier Centre
```bash
POST http://localhost:3002/centers
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "Centre d'Aide Lomé",
  "city": "Lomé",
  "address": "123 Avenue de la Paix, Lomé, Togo",
  "phone": "+228 22 12 34 56",
  "email": "lome@tg-0810.org"
}
```

#### Créer un Deuxième Centre
```bash
POST http://localhost:3002/centers
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "Centre d'Aide Kara",
  "city": "Kara", 
  "address": "456 Rue de l'Espoir, Kara, Togo",
  "phone": "+228 26 78 90 12",
  "email": "kara@tg-0810.org"
}
```

#### Lister Tous les Centres
```bash
GET http://localhost:3002/centers
Authorization: Bearer YOUR_TOKEN_HERE
```

#### Rechercher des Centres
```bash
GET http://localhost:3002/centers/search?q=lomé
Authorization: Bearer YOUR_TOKEN_HERE
```

#### Voir les Statistiques
```bash
GET http://localhost:3002/centers/stats
Authorization: Bearer YOUR_TOKEN_HERE
```

#### Récupérer les Villes
```bash
GET http://localhost:3002/centers/cities
Authorization: Bearer YOUR_TOKEN_HERE
```

### **3. Tests de Validation**

#### Test Email Invalide (devrait échouer)
```bash
POST http://localhost:3002/centers
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "Centre Test",
  "city": "Test",
  "address": "Adresse de test",
  "email": "email_invalide"
}
```

#### Test Nom Trop Court (devrait échouer)
```bash
POST http://localhost:3002/centers
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "A",
  "city": "Test", 
  "address": "Adresse de test"
}
```

#### Test Centre en Double (devrait échouer)
```bash
POST http://localhost:3002/centers
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "name": "Centre d'Aide Lomé",
  "city": "Lomé",
  "address": "Autre adresse"
}
```

### **4. Tests de Permissions**

#### Créer un Bénévole
```bash
POST http://localhost:3002/auth/register
Content-Type: application/json

{
  "email": "benevole@tg-0810.org",
  "password": "benevole123",
  "name": "Bénévole Test"
}
```

#### Tester Accès Bénévole (devrait réussir)
```bash
GET http://localhost:3002/centers
Authorization: Bearer BENEVOLE_TOKEN_HERE
```

#### Tester Création par Bénévole (devrait échouer)
```bash
POST http://localhost:3002/centers
Authorization: Bearer BENEVOLE_TOKEN_HERE
Content-Type: application/json

{
  "name": "Centre Refusé",
  "city": "Test",
  "address": "Test"
}
```

## 🧪 **Tests Automatisés avec le Fichier REST**

### **Utilisation de test-centers-api.http**

1. **Ouvrir VS Code** avec l'extension REST Client
2. **Ouvrir** le fichier `test-centers-api.http`
3. **Remplacer** `YOUR_ADMIN_JWT_TOKEN_HERE` par votre token
4. **Exécuter** les requêtes une par une en cliquant sur "Send Request"

### **Tests Recommandés dans l'Ordre**

1. **Tests 1-3** : Création de centres
2. **Tests 4-7** : Consultation et pagination
3. **Tests 8-12** : Recherche et statistiques
4. **Tests 13-16** : Modification et suppression
5. **Tests 17-23** : Permissions par rôle
6. **Tests 24-28** : Validation des données
7. **Tests 29-40** : Edge cases et cas avancés

## 📊 **Réponses Attendues**

### **✅ Succès - Création de Centre**
```json
{
  "message": "Centre créé avec succès",
  "createdBy": "Administrateur Principal",
  "center": {
    "id": 1,
    "name": "Centre d'Aide Lomé",
    "city": "Lomé",
    "address": "123 Avenue de la Paix, Lomé, Togo",
    "phone": "+228 22 12 34 56",
    "email": "lome@tg-0810.org",
    "createdAt": "2024-01-20T22:05:00Z",
    "updatedAt": "2024-01-20T22:05:00Z"
  }
}
```

### **✅ Succès - Liste des Centres**
```json
{
  "message": "Liste des centres récupérée avec succès",
  "requestedBy": "Administrateur Principal",
  "centers": [
    {
      "id": 1,
      "name": "Centre d'Aide Lomé",
      "city": "Lomé",
      // ... autres champs
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 2,
    "pages": 1
  }
}
```

### **❌ Erreur - Validation**
```json
{
  "message": [
    "Le nom doit contenir au moins 2 caractères",
    "Email invalide"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### **❌ Erreur - Permission Refusée**
```json
{
  "message": "Forbidden resource",
  "error": "Forbidden", 
  "statusCode": 403
}
```

## 🔧 **Commandes Utiles**

### **Gestion du Serveur**
```bash
# Démarrer le serveur
npm run start:dev

# Build de production
npm run build

# Démarrer en production
node dist/main.js
```

### **Gestion de la Base de Données**
```bash
# Voir la base de données
npm run prisma:studio

# Régénérer le client
npm run prisma:generate

# Pousser le schéma
npm run prisma:push
```

### **Tests et Validation**
```bash
# Tests de sécurité automatisés
node test-security.js

# Vérifier la compilation
npm run build
```

## 🚨 **Résolution de Problèmes**

### **Serveur ne démarre pas**
```bash
# Vérifier le port
netstat -ano | findstr :3002

# Arrêter les processus Node
taskkill /F /IM node.exe

# Redémarrer
node dist/main.js
```

### **Erreur de base de données**
```bash
# Régénérer Prisma
npm run prisma:generate
npm run prisma:push
```

### **Token expiré**
- Se reconnecter via `/auth/login`
- Copier le nouveau `accessToken`
- Mettre à jour dans les tests

## 🎯 **Objectifs de Test Atteints**

Après avoir suivi ce guide, vous devriez avoir :

- ✅ **Créé des centres** via l'API
- ✅ **Testé la pagination** et les filtres
- ✅ **Validé la recherche** multi-critères
- ✅ **Vérifié les permissions** par rôle
- ✅ **Confirmé la validation** des données
- ✅ **Exploré les statistiques** en temps réel

---

## 🎉 **Module Centers Opérationnel !**

Le module Centers TG-0810 est maintenant **testé et validé** :
- **API fonctionnelle** ✓
- **Sécurité active** ✓
- **Validation stricte** ✓
- **Performance optimisée** ✓

**Prêt pour l'intégration frontend et la production !** 🚀
