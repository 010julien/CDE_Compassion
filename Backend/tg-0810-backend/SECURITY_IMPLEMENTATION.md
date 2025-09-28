# 🔐 Implémentation Sécurité - TG-0810 Backend

## ✅ Système de Sécurité Complet Implémenté

### 🛡️ Composants de Sécurité

#### 1. **Authentification JWT**
- ✅ **JwtStrategy** - Stratégie Passport pour validation JWT
- ✅ **JwtAuthGuard** - Guard pour vérifier les tokens
- ✅ **Tokens sécurisés** - Expiration 24h, secrets configurables
- ✅ **Hashage bcrypt** - Mots de passe sécurisés (salt rounds: 10)

#### 2. **Autorisation par Rôles**
- ✅ **RolesGuard** - Guard pour vérifier les permissions
- ✅ **@Roles() Decorator** - Définir les rôles requis
- ✅ **5 Rôles utilisateur** - ADMIN, CENTER_MANAGER, VOLUNTEER, DONOR, PARTNER
- ✅ **@CurrentUser() Decorator** - Récupérer l'utilisateur connecté

#### 3. **Protection des Routes**
- ✅ **Routes Admin** - Accès administrateur uniquement
- ✅ **Routes Manager** - Gestionnaires de centre + Admin
- ✅ **Routes Authentifiées** - Utilisateurs connectés
- ✅ **Validation des permissions** - Contrôle granulaire

### 📁 Architecture des Fichiers

```
src/auth/
├── guards/
│   ├── jwt-auth.guard.ts      # Protection JWT
│   └── roles.guard.ts         # Protection par rôles
├── decorators/
│   ├── roles.decorator.ts     # @Roles()
│   └── user.decorator.ts      # @CurrentUser()
├── controllers/
│   ├── auth.controller.ts     # Inscription/Connexion
│   ├── profile.controller.ts  # Profil utilisateur
│   ├── admin.controller.ts    # Routes administrateur
│   └── center-manager.controller.ts # Routes gestionnaire
├── services/
│   └── auth.service.ts        # Logique d'authentification
├── strategies/
│   └── jwt.strategy.ts        # Stratégie JWT Passport
├── dto/
│   ├── login.dto.ts          # Validation connexion
│   └── register.dto.ts       # Validation inscription
├── types.ts                  # Types TypeScript
└── auth.module.ts           # Module d'authentification
```

### 🔒 Matrice des Permissions

| Route | ADMIN | CENTER_MANAGER | VOLUNTEER | DONOR | PARTNER |
|-------|-------|----------------|-----------|-------|---------|
| `POST /auth/register` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `POST /auth/login` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `GET /profile` | ✅ | ✅ | ✅ | ✅ | ✅ |
| `GET /admin/dashboard` | ✅ | ❌ | ❌ | ❌ | ❌ |
| `GET /admin/users` | ✅ | ✅ | ❌ | ❌ | ❌ |
| `POST /admin/users` | ✅ | ❌ | ❌ | ❌ | ❌ |
| `PUT /admin/users/:id/role` | ✅ | ❌ | ❌ | ❌ | ❌ |
| `DELETE /admin/users/:id` | ✅ | ❌ | ❌ | ❌ | ❌ |
| `GET /admin/center-stats` | ✅ | ✅ | ❌ | ❌ | ❌ |
| `GET /center-manager/dashboard` | ✅ | ✅ | ❌ | ❌ | ❌ |
| `GET /center-manager/volunteers` | ✅ | ✅ | ❌ | ❌ | ❌ |
| `GET /center-manager/donors` | ✅ | ✅ | ❌ | ❌ | ❌ |
| `POST /center-manager/activity-report` | ✅ | ✅ | ❌ | ❌ | ❌ |

### 🚀 API Endpoints Sécurisés

#### **Authentification (Public)**
```typescript
POST /auth/register    // Inscription
POST /auth/login       // Connexion
```

#### **Profil (Authentifié)**
```typescript
GET /profile          // Profil utilisateur connecté
```

#### **Administration (ADMIN uniquement)**
```typescript
GET /admin/dashboard           // Dashboard admin avec stats
POST /admin/users             // Créer un utilisateur
PUT /admin/users/:id/role     // Modifier le rôle
DELETE /admin/users/:id       // Supprimer un utilisateur
```

#### **Administration (ADMIN + CENTER_MANAGER)**
```typescript
GET /admin/users              // Liste des utilisateurs
GET /admin/center-stats       // Statistiques du centre
```

#### **Gestionnaire de Centre (CENTER_MANAGER + ADMIN)**
```typescript
GET /center-manager/dashboard        // Dashboard gestionnaire
GET /center-manager/volunteers       // Liste des bénévoles
GET /center-manager/donors          // Liste des donateurs
POST /center-manager/activity-report // Créer un rapport
```

### 🔧 Configuration de Sécurité

#### **Variables d'Environnement**
```env
# JWT Configuration
JWT_ACCESS_SECRET="your-super-secret-jwt-key-minimum-32-characters"
JWT_REFRESH_SECRET="your-super-secret-refresh-key-minimum-32-characters"

# Session Configuration
SESSION_TIMEOUT=86400000  # 24 heures en millisecondes

# CORS Configuration
FRONTEND_URL="http://localhost:3000"
```

#### **Configuration CORS**
```typescript
app.enableCors({
  origin: ['http://localhost:3000', 'https://tg-0810.netlify.app'],
  credentials: true,
});
```

#### **Validation Globale**
```typescript
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

### 🧪 Tests de Sécurité Réussis

#### ✅ **Tests d'Authentification**
- [x] Inscription avec validation des données
- [x] Connexion avec vérification des credentials
- [x] Génération de tokens JWT valides
- [x] Hashage sécurisé des mots de passe

#### ✅ **Tests d'Autorisation**
- [x] Accès refusé sans token (401 Unauthorized)
- [x] Accès refusé avec token invalide (401 Unauthorized)
- [x] Accès refusé avec rôle insuffisant (403 Forbidden)
- [x] Accès autorisé avec token et rôle valides (200 OK)

#### ✅ **Tests de Routes Protégées**
- [x] Routes admin accessibles aux ADMIN uniquement
- [x] Routes mixtes accessibles aux ADMIN + CENTER_MANAGER
- [x] Routes authentifiées accessibles à tous les utilisateurs connectés
- [x] Validation des permissions en temps réel

### 📊 Exemples de Réponses API

#### **Connexion Réussie**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@tg-0810.org",
    "name": "Administrateur Principal",
    "role": "ADMIN"
  }
}
```

#### **Dashboard Admin**
```json
{
  "message": "Dashboard administrateur",
  "user": {
    "id": 1,
    "name": "Administrateur Principal",
    "email": "admin@tg-0810.org",
    "role": "ADMIN"
  },
  "stats": {
    "totalUsers": 5,
    "adminUsers": 1,
    "centerManagers": 2,
    "volunteers": 1,
    "donors": 1,
    "partners": 0
  }
}
```

#### **Erreur d'Autorisation**
```json
{
  "message": "Forbidden resource",
  "error": "Forbidden",
  "statusCode": 403
}
```

### 🔄 Workflow d'Utilisation

#### **1. Pour les Développeurs**
```typescript
// Protéger une route avec authentification
@UseGuards(JwtAuthGuard)
@Get('protected')
protectedRoute(@CurrentUser() user: AuthUser) {
  return { message: `Bonjour ${user.name}` };
}

// Protéger une route avec rôles spécifiques
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.CENTER_MANAGER)
@Get('admin-or-manager')
adminOrManagerRoute(@CurrentUser() user: AuthUser) {
  return { message: 'Accès autorisé', user: user.role };
}
```

#### **2. Pour les Clients Frontend**
```javascript
// Stocker le token après connexion
const response = await fetch('/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
const { accessToken } = await response.json();
localStorage.setItem('token', accessToken);

// Utiliser le token pour les requêtes protégées
const protectedResponse = await fetch('/admin/dashboard', {
  headers: { 'Authorization': `Bearer ${accessToken}` }
});
```

### 🚨 Mesures de Sécurité Additionnelles

#### **Implémentées**
- ✅ **Validation des entrées** - class-validator + DTOs
- ✅ **Protection CORS** - Origines autorisées uniquement
- ✅ **Hashage des mots de passe** - bcrypt avec salt
- ✅ **Tokens avec expiration** - 24h maximum
- ✅ **Validation des rôles** - Contrôle granulaire
- ✅ **Headers de sécurité** - Configuration NestJS

#### **Recommandées pour la Production**
- 🔄 **Rate limiting** - Protection contre les attaques par force brute
- 🔄 **Logs de sécurité** - Traçabilité des accès
- 🔄 **Refresh tokens** - Renouvellement automatique
- 🔄 **2FA (Two-Factor Auth)** - Sécurité renforcée
- 🔄 **Audit des permissions** - Révision périodique
- 🔄 **Chiffrement des données sensibles** - Protection supplémentaire

### 🎯 Intégration Frontend

Le backend est maintenant prêt pour l'intégration avec le frontend React TG-0810 :

1. **AuthContext** - Utiliser les endpoints `/auth/login` et `/auth/register`
2. **Token Management** - Stocker et utiliser les JWT tokens
3. **Role-based UI** - Afficher/masquer selon les rôles utilisateur
4. **Protected Routes** - Redirection selon l'authentification
5. **Error Handling** - Gérer les erreurs 401/403

---

## ✅ **Système de Sécurité Complet et Fonctionnel !**

Le backend TG-0810 dispose maintenant d'un système de sécurité robuste avec :
- **Authentification JWT** sécurisée
- **Autorisation par rôles** granulaire  
- **Protection des routes** complète
- **Validation des données** stricte
- **Tests de sécurité** validés

**Prêt pour la production et l'intégration frontend !** 🚀
