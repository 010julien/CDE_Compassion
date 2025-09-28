# 🔐 Guide des Routes Protégées - TG-0810 Backend

## 🛡️ Système de Protection Implémenté

### Guards Disponibles
1. **JwtAuthGuard** - Vérifie la validité du token JWT
2. **RolesGuard** - Vérifie les permissions selon le rôle utilisateur

### Rôles Utilisateur
- **ADMIN** - Accès complet à toutes les fonctionnalités
- **CENTER_MANAGER** - Gestion d'un centre spécifique
- **VOLUNTEER** - Participation aux projets
- **DONOR** - Suivi des dons
- **PARTNER** - Collaboration sur des projets

## 🚀 Test des Routes Protégées

### Étape 1: Créer des Utilisateurs de Test

```bash
# 1. Créer un administrateur
POST http://localhost:3002/auth/register
{
  "email": "admin@tg-0810.org",
  "password": "admin123456",
  "name": "Administrateur Principal"
}

# 2. Créer un gestionnaire de centre
POST http://localhost:3002/auth/register
{
  "email": "manager@tg-0810.org", 
  "password": "manager123456",
  "name": "Gestionnaire Centre"
}

# 3. Créer un bénévole
POST http://localhost:3002/auth/register
{
  "email": "volunteer@tg-0810.org",
  "password": "volunteer123456", 
  "name": "Bénévole Test"
}
```

### Étape 2: Obtenir les Tokens JWT

```bash
# Connexion Admin
POST http://localhost:3002/auth/login
{
  "email": "admin@tg-0810.org",
  "password": "admin123456"
}
# Copier le accessToken reçu

# Connexion Manager  
POST http://localhost:3002/auth/login
{
  "email": "manager@tg-0810.org",
  "password": "manager123456"
}
# Copier le accessToken reçu
```

### Étape 3: Modifier les Rôles (Admin seulement)

```bash
# Promouvoir le manager en CENTER_MANAGER
PUT http://localhost:3002/admin/users/2/role
Authorization: Bearer ADMIN_TOKEN_HERE
{
  "role": "CENTER_MANAGER"
}
```

## 📊 Routes Disponibles par Rôle

### 🔴 Routes ADMIN Uniquement

| Route | Méthode | Description |
|-------|---------|-------------|
| `/admin/dashboard` | GET | Dashboard administrateur avec statistiques |
| `/admin/users` | POST | Créer un nouvel utilisateur |
| `/admin/users/:id/role` | PUT | Modifier le rôle d'un utilisateur |
| `/admin/users/:id` | DELETE | Supprimer un utilisateur |

### 🟡 Routes ADMIN + CENTER_MANAGER

| Route | Méthode | Description |
|-------|---------|-------------|
| `/admin/users` | GET | Liste de tous les utilisateurs |
| `/admin/center-stats` | GET | Statistiques du centre |
| `/center-manager/dashboard` | GET | Dashboard gestionnaire |
| `/center-manager/volunteers` | GET | Liste des bénévoles |
| `/center-manager/donors` | GET | Liste des donateurs |
| `/center-manager/activity-report` | POST | Créer un rapport d'activité |

### 🟢 Routes Authentifiées (Tous les rôles)

| Route | Méthode | Description |
|-------|---------|-------------|
| `/profile` | GET | Profil utilisateur connecté |

## 🧪 Tests de Sécurité

### Test 1: Accès sans Token
```bash
GET http://localhost:3002/admin/dashboard
# Résultat attendu: 401 Unauthorized
```

### Test 2: Token Invalide
```bash
GET http://localhost:3002/admin/dashboard
Authorization: Bearer invalid_token
# Résultat attendu: 401 Unauthorized
```

### Test 3: Rôle Insuffisant
```bash
# Bénévole tentant d'accéder aux routes admin
GET http://localhost:3002/admin/dashboard
Authorization: Bearer VOLUNTEER_TOKEN
# Résultat attendu: 403 Forbidden
```

### Test 4: Accès Autorisé
```bash
# Admin accédant au dashboard
GET http://localhost:3002/admin/dashboard
Authorization: Bearer ADMIN_TOKEN
# Résultat attendu: 200 OK avec données
```

## 📝 Exemples de Réponses

### Succès - Dashboard Admin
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
    "totalUsers": 3,
    "adminUsers": 1,
    "centerManagers": 1,
    "volunteers": 1,
    "donors": 0,
    "partners": 0
  }
}
```

### Erreur - Accès Non Autorisé
```json
{
  "message": "Unauthorized",
  "statusCode": 401
}
```

### Erreur - Rôle Insuffisant
```json
{
  "message": "Forbidden resource",
  "error": "Forbidden",
  "statusCode": 403
}
```

## 🔧 Utilisation dans le Code

### Protéger une Route
```typescript
@Controller('example')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ExampleController {
  
  @Get('admin-only')
  @Roles(Role.ADMIN)
  adminOnlyRoute(@CurrentUser() user: AuthUser) {
    return { message: 'Accès admin uniquement' };
  }
  
  @Get('admin-or-manager')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  adminOrManagerRoute(@CurrentUser() user: AuthUser) {
    return { message: 'Accès admin ou manager' };
  }
  
  @Get('authenticated')
  @UseGuards(JwtAuthGuard)
  authenticatedRoute(@CurrentUser() user: AuthUser) {
    return { message: 'Utilisateur connecté' };
  }
}
```

### Récupérer l'Utilisateur Actuel
```typescript
@Get('profile')
@UseGuards(JwtAuthGuard)
getProfile(@CurrentUser() user: AuthUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };
}
```

## 🚨 Bonnes Pratiques de Sécurité

1. **Toujours valider les tokens** avec JwtAuthGuard
2. **Vérifier les rôles** avec RolesGuard quand nécessaire
3. **Utiliser HTTPS** en production
4. **Tokens avec expiration** courte (24h max)
5. **Logs de sécurité** pour les tentatives d'accès non autorisées
6. **Validation des données** d'entrée
7. **Rate limiting** pour éviter les attaques par force brute

## 🔄 Workflow de Test Complet

1. **Démarrer le serveur** : `npm run start:dev`
2. **Créer les utilisateurs** de test
3. **Se connecter** et récupérer les tokens
4. **Modifier les rôles** si nécessaire
5. **Tester les routes** avec les bons tokens
6. **Vérifier les erreurs** d'accès non autorisé

---

✅ **Système de sécurité complet implémenté !**
