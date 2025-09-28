# 🚀 Guide de Démarrage Rapide - Backend TG-0810

## ✅ **Statut Actuel**
- ✅ **Backend complet** avec 5 modules opérationnels
- ✅ **Compilation réussie** - Prêt pour le démarrage
- ✅ **Base de données** SQLite configurée
- ✅ **Tests** disponibles pour tous les modules

## 🏃‍♂️ **Démarrage Rapide**

### **1. Démarrer le Serveur**
```bash
# Démarrage en mode développement
npm run start:dev

# Ou démarrage en mode production
npm run build
node dist/main.js
```

### **2. Vérifier le Fonctionnement**
- **URL** : `http://localhost:3002`
- **Status** : GET `/` - Devrait retourner "Hello World!"
- **Health Check** : GET `/health` - Vérification de l'état

### **3. Créer le Premier Admin**
```bash
POST http://localhost:3002/auth/register
Content-Type: application/json

{
  "email": "admin@tg-0810.org",
  "password": "admin123456",
  "name": "Administrateur Principal"
}
```

### **4. Se Connecter et Récupérer le Token**
```bash
POST http://localhost:3002/auth/login
Content-Type: application/json

{
  "email": "admin@tg-0810.org",
  "password": "admin123456"
}
```

**Copier le `accessToken` pour les requêtes suivantes**

## 🧪 **Tests Rapides**

### **Tester les Modules Principaux**

#### **1. Module Users**
```bash
# Lister les utilisateurs
GET http://localhost:3002/users
Authorization: Bearer YOUR_TOKEN_HERE

# Statistiques utilisateurs
GET http://localhost:3002/users/stats
Authorization: Bearer YOUR_TOKEN_HERE
```

#### **2. Module Centers**
```bash
# Créer un centre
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

#### **3. Module Projects**
```bash
# Créer un projet
POST http://localhost:3002/projects
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "title": "Distribution de vivres - Lomé",
  "description": "Projet de distribution de vivres aux familles nécessiteuses",
  "centerId": 1
}
```

#### **4. Module Donations**
```bash
# Créer une donation
POST http://localhost:3002/donations
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
  "amount": 5000,
  "currency": "XOF",
  "projectId": 1,
  "paymentMethod": "T_MONEY",
  "message": "Soutien pour le projet"
}
```

#### **5. Module Chat (WebSocket)**
```javascript
// Connexion WebSocket
const socket = io('http://localhost:3002/chat', {
  auth: {
    token: 'YOUR_JWT_TOKEN_HERE'
  }
});

// Rejoindre le salon général
socket.emit('joinRoom', { roomId: 'general' });

// Envoyer un message
socket.emit('sendMessage', { 
  roomId: 'general', 
  content: 'Bonjour la communauté !' 
});
```

## 📁 **Fichiers de Test Disponibles**

### **Tests REST Client (VS Code)**
- `test-users-api.http` - 30 tests utilisateurs
- `test-centers-api.http` - 40 tests centres  
- `test-projects-api.http` - 45 tests projets
- `test-donations-api.http` - 37 tests donations

### **Utilisation**
1. Installer l'extension **REST Client** dans VS Code
2. Ouvrir un fichier `.http`
3. Remplacer `YOUR_ADMIN_JWT_TOKEN_HERE` par votre token
4. Cliquer sur "Send Request" au-dessus de chaque requête

## 🔑 **Système de Rôles**

### **Rôles Disponibles**
- **ADMIN** - Accès complet à tout
- **CENTER_MANAGER** - Gestion des centres et projets
- **VOLUNTEER** - Participation aux projets
- **DONOR** - Création de donations
- **PARTNER** - Partenaire de l'organisation

### **Changer le Rôle d'un Utilisateur (Admin seulement)**
```bash
PATCH http://localhost:3002/users/2/role
Authorization: Bearer YOUR_ADMIN_TOKEN
Content-Type: application/json

{
  "role": "CENTER_MANAGER"
}
```

## 💰 **Système de Paiements**

### **Méthodes Supportées**
- **T_MONEY** - Mobile Money Togo
- **FLOOZ** - Mobile Money Togo  
- **STRIPE** - Paiements internationaux
- **PAYPAL** - Paiements internationaux
- **BANK_TRANSFER** - Virements bancaires
- **CASH** - Espèces

### **Traiter un Paiement T-Money**
```bash
POST http://localhost:3002/donations/process/tmoney
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "donationId": 1,
  "phoneNumber": "22890123456",
  "otp": "123456"
}
```

## 💬 **Chat Temps Réel**

### **Salles Disponibles**
- **general** - Salon public pour tous
- **admin** - Salon privé des administrateurs
- **managers** - Salon des gestionnaires de centre
- **project_X** - Salles par projet (créées dynamiquement)

### **Events WebSocket**
```javascript
// Écouter les nouveaux messages
socket.on('newMessage', (message) => {
  console.log('Nouveau message:', message);
});

// Écouter les utilisateurs connectés
socket.on('connectedUsers', (users) => {
  console.log('Utilisateurs connectés:', users);
});
```

## 📊 **Statistiques Disponibles**

### **Endpoints de Statistiques**
```bash
# Statistiques utilisateurs
GET http://localhost:3002/users/stats

# Statistiques centres  
GET http://localhost:3002/centers/stats

# Statistiques projets
GET http://localhost:3002/projects/stats

# Statistiques donations
GET http://localhost:3002/donations/stats
```

## 🔧 **Configuration**

### **Variables d'Environnement**
```env
# Base de données
DATABASE_URL="file:./dev.db"

# JWT
JWT_SECRET="your-super-secret-jwt-key"

# Serveur
PORT=3002

# CORS
FRONTEND_URL="http://localhost:3000"
```

### **Ports Utilisés**
- **3002** - API REST
- **3002/chat** - WebSocket Chat

## 🚨 **Résolution de Problèmes**

### **Erreur de Port Occupé**
```bash
# Trouver le processus utilisant le port 3002
netstat -ano | findstr :3002

# Arrêter tous les processus Node
taskkill /F /IM node.exe

# Redémarrer
npm run start:dev
```

### **Erreur de Base de Données**
```bash
# Régénérer Prisma
npx prisma generate
npx prisma db push

# Vérifier la base de données
npx prisma studio
```

### **Erreur de Compilation**
```bash
# Nettoyer et rebuilder
rm -rf dist/
npm run build

# Vérifier les dépendances
npm install
```

## 📈 **Prochaines Étapes**

### **Développement Frontend**
1. **Créer l'application React/Next.js**
2. **Intégrer les APIs** avec les hooks suggérés
3. **Implémenter le chat** avec Socket.IO client
4. **Ajouter les paiements** avec les SDKs appropriés

### **Déploiement Production**
1. **Configurer les variables d'environnement**
2. **Utiliser PostgreSQL** au lieu de SQLite
3. **Configurer HTTPS** et les certificats SSL
4. **Ajouter le monitoring** et les logs

### **Intégrations Réelles**
1. **API T-Money** - Remplacer les simulations
2. **API Flooz** - Remplacer les simulations
3. **Stripe Production** - Configurer les clés réelles
4. **PayPal Production** - Configurer le compte marchand

## ✅ **Checklist de Vérification**

- [ ] Serveur démarre sur le port 3002
- [ ] Connexion admin fonctionne
- [ ] Token JWT récupéré
- [ ] Module Users accessible
- [ ] Module Centers fonctionnel
- [ ] Module Projects opérationnel
- [ ] Module Donations actif
- [ ] Chat WebSocket connecté
- [ ] Statistiques disponibles
- [ ] Tests REST Client fonctionnent

## 🎉 **Félicitations !**

Votre backend TG-0810 est maintenant **opérationnel** avec :
- **5 modules complets** 
- **44 endpoints sécurisés**
- **Chat temps réel**
- **Système de paiements**
- **Permissions granulaires**

**Prêt pour transformer l'aide communautaire au Togo !** 🇹🇬✨
