# 🔐 TG-0810 Backend - Système de Sécurité

## 🎯 Vue d'Ensemble

Le backend TG-0810 implémente un système de sécurité complet avec authentification JWT et autorisation basée sur les rôles pour protéger les ressources selon les permissions utilisateur.

## 🚀 Démarrage Rapide

### 1. Installation et Configuration
```bash
# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos configurations

# Initialiser la base de données
npm run prisma:generate
npm run prisma:push

# Démarrer le serveur
npm run start:dev
```

### 2. Test Rapide de Sécurité
```bash
# Exécuter les tests automatisés
node test-security.js
```

## 🔑 Authentification

### Inscription
```bash
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "Nom Utilisateur"
}
```

### Connexion
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com", 
  "password": "password123"
}

# Réponse
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "name": "Nom Utilisateur",
    "role": "VOLUNTEER"
  }
}
```

## 👥 Système de Rôles

| Rôle | Description | Permissions |
|------|-------------|-------------|
| **ADMIN** | Administrateur système | Accès complet à toutes les fonctionnalités |
| **CENTER_MANAGER** | Gestionnaire de centre | Gestion d'un centre spécifique + consultation |
| **VOLUNTEER** | Bénévole | Participation aux projets |
| **DONOR** | Donateur | Suivi des dons et projets soutenus |
| **PARTNER** | Partenaire | Collaboration sur des projets |

## 🛡️ Routes Protégées

### Routes Publiques
```bash
POST /auth/register    # Inscription
POST /auth/login       # Connexion
GET /                  # Santé du serveur
```

### Routes Authentifiées (Tous les utilisateurs connectés)
```bash
GET /profile          # Profil utilisateur
Authorization: Bearer <token>
```

### Routes Admin Uniquement
```bash
GET /admin/dashboard           # Dashboard avec statistiques
POST /admin/users             # Créer un utilisateur
PUT /admin/users/:id/role     # Modifier le rôle d'un utilisateur
DELETE /admin/users/:id       # Supprimer un utilisateur
Authorization: Bearer <admin_token>
```

### Routes Admin + Center Manager
```bash
GET /admin/users              # Liste des utilisateurs
GET /admin/center-stats       # Statistiques du centre
GET /center-manager/dashboard # Dashboard gestionnaire
GET /center-manager/volunteers # Liste des bénévoles
GET /center-manager/donors    # Liste des donateurs
POST /center-manager/activity-report # Créer un rapport
Authorization: Bearer <admin_or_manager_token>
```

## 🔧 Utilisation dans le Code

### Protéger une Route
```typescript
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { Roles } from './auth/roles.decorator';
import { CurrentUser } from './auth/user.decorator';
import { Role, AuthUser } from './auth/types';

@Controller('example')
export class ExampleController {
  
  // Route authentifiée uniquement
  @UseGuards(JwtAuthGuard)
  @Get('authenticated')
  authenticatedRoute(@CurrentUser() user: AuthUser) {
    return { message: `Bonjour ${user.name}` };
  }
  
  // Route admin uniquement
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get('admin-only')
  adminOnlyRoute(@CurrentUser() user: AuthUser) {
    return { message: 'Accès administrateur' };
  }
  
  // Route admin ou manager
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  @Get('admin-or-manager')
  adminOrManagerRoute(@CurrentUser() user: AuthUser) {
    return { message: 'Accès autorisé', role: user.role };
  }
}
```

## 🧪 Tests de Sécurité

### Test Manuel avec curl/Postman
```bash
# 1. S'inscrire
curl -X POST http://localhost:3002/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123456","name":"Test User"}'

# 2. Se connecter
curl -X POST http://localhost:3002/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123456"}'

# 3. Utiliser le token reçu
curl -X GET http://localhost:3002/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# 4. Tester l'accès non autorisé
curl -X GET http://localhost:3002/admin/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Test Automatisé
```bash
# Exécuter le script de test complet
node test-security.js
```

### Utilisation du fichier test-api.http
1. Ouvrir `test-api.http` dans VS Code avec l'extension REST Client
2. Remplacer `YOUR_JWT_TOKEN` par un token valide
3. Exécuter les requêtes une par une

## 🚨 Codes d'Erreur

| Code | Signification | Cause |
|------|---------------|-------|
| **200** | OK | Requête réussie |
| **201** | Created | Ressource créée avec succès |
| **401** | Unauthorized | Token manquant ou invalide |
| **403** | Forbidden | Permissions insuffisantes |
| **404** | Not Found | Ressource non trouvée |
| **422** | Unprocessable Entity | Données de validation incorrectes |

### Exemples de Réponses d'Erreur
```json
// 401 - Token manquant
{
  "message": "Unauthorized",
  "statusCode": 401
}

// 403 - Rôle insuffisant
{
  "message": "Forbidden resource",
  "error": "Forbidden", 
  "statusCode": 403
}

// 422 - Validation échouée
{
  "message": ["email must be an email"],
  "error": "Unprocessable Entity",
  "statusCode": 422
}
```

## 🔒 Sécurité en Production

### Variables d'Environnement Critiques
```env
# JWT - Utiliser des clés longues et aléatoires
JWT_ACCESS_SECRET="your-super-long-random-secret-key-minimum-32-characters"
JWT_REFRESH_SECRET="your-super-long-random-refresh-secret-key-minimum-32-characters"

# Base de données - Utiliser des credentials sécurisés
DATABASE_URL="postgresql://secure_user:secure_password@localhost:5432/tg0810_prod"

# CORS - Limiter aux domaines autorisés
FRONTEND_URL="https://your-production-domain.com"
```

### Checklist de Sécurité
- [ ] **Secrets JWT** - Clés longues et aléatoires
- [ ] **HTTPS** - Activé en production
- [ ] **CORS** - Configuré pour les domaines autorisés uniquement
- [ ] **Rate Limiting** - Protection contre les attaques par force brute
- [ ] **Logs de sécurité** - Traçabilité des accès
- [ ] **Validation des données** - Stricte sur tous les endpoints
- [ ] **Base de données** - Credentials sécurisés et SSL activé

## 🤝 Intégration Frontend

### Configuration React/Next.js
```javascript
// Configuration de l'API client
const API_BASE_URL = 'http://localhost:3002';

// Intercepteur pour ajouter le token automatiquement
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Gestion des erreurs d'authentification
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Rediriger vers la page de connexion
      localStorage.removeItem('accessToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

### Context d'Authentification
```javascript
// AuthContext.js
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('accessToken'));

  const login = async (email, password) => {
    const response = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (response.ok) {
      const data = await response.json();
      setToken(data.accessToken);
      setUser(data.user);
      localStorage.setItem('accessToken', data.accessToken);
      return { success: true };
    }
    
    return { success: false, error: 'Invalid credentials' };
  };

  const hasRole = (requiredRoles) => {
    return user && requiredRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
};
```

## 📞 Support

Pour toute question concernant la sécurité :
- **Documentation** : Consulter les fichiers `SECURITY_IMPLEMENTATION.md` et `PROTECTED_ROUTES_GUIDE.md`
- **Tests** : Utiliser `test-security.js` et `test-api.http`
- **Issues** : Signaler les problèmes de sécurité via les canaux appropriés

---

## ✅ Système Prêt pour la Production

Le système de sécurité TG-0810 est maintenant complet et prêt pour :
- ✅ **Déploiement en production**
- ✅ **Intégration avec le frontend React**
- ✅ **Extension avec de nouvelles fonctionnalités**
- ✅ **Maintenance et évolution**

**Sécurité validée et opérationnelle !** 🚀
