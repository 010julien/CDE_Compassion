# 🚀 Guide d'Installation - TG-0810 Backend

## 📋 Prérequis

- **Node.js** (version 18 ou supérieure)
- **PostgreSQL** (version 12 ou supérieure)
- **npm** ou **yarn**

## 🛠️ Installation Étape par Étape

### 1. Installation des Dépendances

```bash
# Dans le dossier Backend/tg-0810-backend
npm install
```

### 2. Configuration de la Base de Données

#### Option A: PostgreSQL Local
1. Installer PostgreSQL sur votre machine
2. Créer une base de données :
   ```sql
   CREATE DATABASE tg0810_db;
   CREATE USER tg0810_user WITH PASSWORD 'motdepasse123';
   GRANT ALL PRIVILEGES ON DATABASE tg0810_db TO tg0810_user;
   ```

#### Option B: PostgreSQL Cloud (Recommandé)
- **Supabase** : [https://supabase.com](https://supabase.com) (gratuit)
- **Railway** : [https://railway.app](https://railway.app) (gratuit)
- **Neon** : [https://neon.tech](https://neon.tech) (gratuit)

### 3. Configuration des Variables d'Environnement

Créer un fichier `.env` dans le dossier racine :

```bash
# Copier le fichier d'exemple
cp .env.example .env
```

Éditer le fichier `.env` :

```env
# Base de données PostgreSQL
DATABASE_URL="postgresql://username:password@localhost:5432/tg0810_db?schema=public"

# JWT Secrets (générer des clés sécurisées)
JWT_ACCESS_SECRET="votre-cle-secrete-jwt-super-longue-et-complexe"
JWT_REFRESH_SECRET="votre-cle-secrete-refresh-super-longue-et-complexe"

# Configuration serveur
PORT=3001
NODE_ENV=development

# CORS
FRONTEND_URL="http://localhost:3000"
```

### 4. Initialisation de Prisma

```bash
# Générer le client Prisma
npm run prisma:generate

# Pousser le schéma vers la base de données
npm run prisma:push

# Optionnel: Ouvrir Prisma Studio pour voir la DB
npm run prisma:studio
```

### 5. Démarrage du Serveur

```bash
# Mode développement (avec hot reload)
npm run start:dev

# Mode production
npm run start:prod
```

Le serveur sera accessible sur : `http://localhost:3001`

## 🧪 Test de l'API

### Test avec curl

```bash
# Test d'inscription
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "motdepasse123",
    "name": "Utilisateur Test"
  }'

# Test de connexion
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "motdepasse123"
  }'

# Test du profil (remplacer YOUR_JWT_TOKEN)
curl -X GET http://localhost:3001/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Test avec Postman/Insomnia

1. **POST** `http://localhost:3001/auth/register`
   ```json
   {
     "email": "admin@tg-0810.org",
     "password": "admin123456",
     "name": "Administrateur Principal"
   }
   ```

2. **POST** `http://localhost:3001/auth/login`
   ```json
   {
     "email": "admin@tg-0810.org",
     "password": "admin123456"
   }
   ```

3. **GET** `http://localhost:3001/profile`
   - Headers: `Authorization: Bearer <token_reçu>`

## 🔧 Scripts Disponibles

```bash
# Développement
npm run start:dev          # Démarrer avec hot reload
npm run start:debug        # Démarrer en mode debug

# Production
npm run build              # Build de production
npm run start:prod         # Démarrer en production

# Base de données
npm run prisma:generate    # Générer le client Prisma
npm run prisma:push        # Pousser le schéma
npm run prisma:migrate     # Créer une migration
npm run prisma:studio      # Ouvrir Prisma Studio

# Tests
npm run test              # Tests unitaires
npm run test:e2e          # Tests end-to-end
npm run test:cov          # Coverage des tests

# Qualité de code
npm run lint              # Linter
npm run format            # Formatter
```

## 🚨 Résolution de Problèmes

### Erreur de connexion à la base de données
```
Error: P1001: Can't reach database server
```
**Solution** : Vérifier que PostgreSQL est démarré et que l'URL de connexion est correcte.

### Erreur de module manquant
```
Cannot find module 'class-validator'
```
**Solution** :
```bash
npm install class-validator class-transformer
npm install --save-dev @types/bcryptjs @types/passport-jwt
```

### Port déjà utilisé
```
Error: listen EADDRINUSE: address already in use :::3001
```
**Solution** : Changer le port dans `.env` ou arrêter le processus :
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3001 | xargs kill
```

## 🔒 Sécurité en Production

1. **Variables d'environnement sécurisées**
   ```env
   JWT_ACCESS_SECRET="clé-très-longue-et-aléatoire-minimum-32-caractères"
   NODE_ENV=production
   ```

2. **Base de données sécurisée**
   - Utiliser SSL en production
   - Créer un utilisateur avec permissions limitées
   - Sauvegardes régulières

3. **CORS configuré**
   - Limiter les origines autorisées
   - Configurer les headers de sécurité

## 📞 Support

En cas de problème :
1. Vérifier les logs du serveur
2. Consulter la documentation NestJS
3. Vérifier la configuration Prisma
4. Contacter l'équipe de développement

---

✅ **Installation terminée !** Votre backend TG-0810 est prêt à fonctionner.
