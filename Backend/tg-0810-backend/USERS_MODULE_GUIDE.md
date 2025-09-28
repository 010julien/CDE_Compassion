# 👥 Module Users - Guide Complet

## 🎯 Vue d'Ensemble

Le module Users fournit un système CRUD complet pour la gestion des utilisateurs avec des permissions granulaires basées sur les rôles. Il permet de créer, lire, mettre à jour et supprimer des utilisateurs tout en respectant les règles de sécurité.

## 🔧 Fonctionnalités Implémentées

### ✅ **CRUD Complet**
- **Create** - Création d'utilisateurs (Admin uniquement)
- **Read** - Consultation avec pagination et filtres
- **Update** - Modification des profils et rôles
- **Delete** - Suppression d'utilisateurs (Admin uniquement)

### ✅ **Fonctionnalités Avancées**
- **Pagination** - Navigation efficace dans les listes
- **Filtres** - Par rôle et recherche textuelle
- **Statistiques** - Métriques des utilisateurs
- **Recherche** - Par nom et email
- **Gestion des mots de passe** - Changement sécurisé
- **Permissions granulaires** - Contrôle d'accès par rôle

## 📊 API Endpoints

### 🔴 **Admin Uniquement**

#### `POST /users` - Créer un utilisateur
```bash
POST /users
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "Nom Utilisateur",
  "role": "VOLUNTEER" // optionnel, défaut: VOLUNTEER
}
```

#### `PATCH /users/:id/role` - Modifier le rôle
```bash
PATCH /users/2/role
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "role": "CENTER_MANAGER"
}
```

#### `DELETE /users/:id` - Supprimer un utilisateur
```bash
DELETE /users/3
Authorization: Bearer <admin_token>
```

### 🟡 **Admin + Center Manager**

#### `GET /users` - Liste des utilisateurs avec pagination
```bash
# Pagination par défaut
GET /users
Authorization: Bearer <admin_or_manager_token>

# Avec paramètres
GET /users?page=2&limit=20&role=VOLUNTEER&search=marie
Authorization: Bearer <admin_or_manager_token>
```

#### `GET /users/stats` - Statistiques des utilisateurs
```bash
GET /users/stats
Authorization: Bearer <admin_or_manager_token>
```

#### `GET /users/search` - Rechercher des utilisateurs
```bash
GET /users/search?q=marie&role=VOLUNTEER
Authorization: Bearer <admin_or_manager_token>
```

### 🟢 **Utilisateurs Authentifiés**

#### `GET /users/:id` - Consulter un profil
```bash
# Admin/Manager peuvent voir tous les profils
# Autres utilisateurs : seulement leur propre profil
GET /users/1
Authorization: Bearer <user_token>
```

#### `PATCH /users/:id` - Modifier son profil
```bash
# Utilisateurs peuvent modifier leur propre profil
# Admin peut modifier tous les profils
PATCH /users/3
Authorization: Bearer <user_token>
Content-Type: application/json

{
  "name": "Nouveau Nom",
  "email": "nouvel.email@example.com"
  // "role" ignoré si pas admin
}
```

#### `PATCH /users/:id/password` - Changer son mot de passe
```bash
# Chaque utilisateur peut changer son propre mot de passe uniquement
PATCH /users/3/password
Authorization: Bearer <user_token>
Content-Type: application/json

{
  "currentPassword": "ancien_mot_de_passe",
  "newPassword": "nouveau_mot_de_passe_123"
}
```

## 🔒 Matrice des Permissions

| Action | Admin | Center Manager | Volunteer | Donor | Partner |
|--------|-------|----------------|-----------|-------|---------|
| **Créer utilisateur** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Lister utilisateurs** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Voir statistiques** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Rechercher utilisateurs** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Voir tous les profils** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Voir son profil** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Modifier tous les profils** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Modifier son profil** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Changer les rôles** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Changer son mot de passe** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Supprimer utilisateurs** | ✅ | ❌ | ❌ | ❌ | ❌ |

## 📝 Exemples de Réponses

### ✅ **Succès - Liste des utilisateurs**
```json
{
  "message": "Liste des utilisateurs récupérée avec succès",
  "requestedBy": "Admin Principal",
  "users": [
    {
      "id": 1,
      "email": "admin@tg-0810.org",
      "name": "Admin Principal",
      "role": "ADMIN",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### ✅ **Succès - Statistiques**
```json
{
  "message": "Statistiques des utilisateurs",
  "requestedBy": "Admin Principal",
  "stats": {
    "totalUsers": 25,
    "usersByRole": {
      "admin": 2,
      "centerManager": 3,
      "volunteer": 15,
      "donor": 4,
      "partner": 1
    },
    "recentUsers": 8
  }
}
```

### ✅ **Succès - Création d'utilisateur**
```json
{
  "message": "Utilisateur créé avec succès",
  "createdBy": "Admin Principal",
  "user": {
    "id": 26,
    "email": "nouveau@tg-0810.org",
    "name": "Nouvel Utilisateur",
    "role": "VOLUNTEER",
    "createdAt": "2024-01-20T14:30:00Z",
    "updatedAt": "2024-01-20T14:30:00Z"
  }
}
```

### ❌ **Erreur - Permission refusée**
```json
{
  "message": "Accès refusé : vous ne pouvez consulter que votre propre profil",
  "statusCode": 403
}
```

### ❌ **Erreur - Validation**
```json
{
  "message": [
    "Email invalide",
    "Le mot de passe doit contenir au moins 6 caractères"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

### ❌ **Erreur - Utilisateur non trouvé**
```json
{
  "message": "Utilisateur avec l'ID 999 non trouvé",
  "error": "Not Found",
  "statusCode": 404
}
```

### ❌ **Erreur - Email déjà utilisé**
```json
{
  "message": "Un utilisateur avec cet email existe déjà",
  "error": "Conflict",
  "statusCode": 409
}
```

## 🧪 Tests et Validation

### **Validation des Données**
- **Email** : Format valide requis
- **Mot de passe** : Minimum 6 caractères
- **Nom** : Minimum 2 caractères
- **Rôle** : Doit être un rôle valide (ADMIN, CENTER_MANAGER, etc.)

### **Tests de Sécurité**
- ✅ Protection JWT sur toutes les routes
- ✅ Vérification des rôles selon les permissions
- ✅ Utilisateurs ne peuvent modifier que leur propre profil
- ✅ Seuls les admins peuvent créer/supprimer des utilisateurs
- ✅ Validation des mots de passe lors du changement

### **Tests Edge Cases**
- ✅ Pagination avec valeurs limites
- ✅ Recherche avec chaînes courtes
- ✅ Accès à des utilisateurs inexistants
- ✅ Admin ne peut pas se supprimer lui-même
- ✅ Gestion des emails en double

## 🔧 Utilisation dans le Code

### **Service Users**
```typescript
import { UsersService } from './users/users.service';

@Injectable()
export class ExampleService {
  constructor(private usersService: UsersService) {}

  async getVolunteers() {
    return this.usersService.findAll(1, 50, Role.VOLUNTEER);
  }

  async searchUsers(query: string) {
    return this.usersService.search(query);
  }
}
```

### **Contrôleur Personnalisé**
```typescript
import { UsersService } from './users/users.service';

@Controller('custom')
export class CustomController {
  constructor(private usersService: UsersService) {}

  @Get('volunteers')
  @UseGuards(JwtAuthGuard)
  async getVolunteers() {
    const result = await this.usersService.findAll(1, 100, Role.VOLUNTEER);
    return result.users;
  }
}
```

## 📊 Paramètres de Requête

### **Pagination**
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 10, max recommandé: 100)

### **Filtres**
- `role` : Filtrer par rôle (ADMIN, CENTER_MANAGER, VOLUNTEER, DONOR, PARTNER)
- `search` : Recherche dans nom et email (insensible à la casse)

### **Recherche**
- `q` : Terme de recherche (minimum 2 caractères)
- `role` : Filtrer les résultats par rôle

## 🚀 Intégration Frontend

### **React/Next.js - Hook personnalisé**
```javascript
// hooks/useUsers.js
import { useState, useEffect } from 'react';
import { api } from '../services/api';

export const useUsers = (page = 1, limit = 10, filters = {}) => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...filters
      });
      
      const response = await api.get(`/users?${params}`);
      setUsers(response.data.users);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Erreur lors du chargement des utilisateurs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, limit, filters]);

  return { users, pagination, loading, refetch: fetchUsers };
};
```

### **Composant Liste d'Utilisateurs**
```javascript
// components/UsersList.jsx
import { useUsers } from '../hooks/useUsers';

export const UsersList = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({});
  const { users, pagination, loading } = useUsers(page, 10, filters);

  const handleRoleFilter = (role) => {
    setFilters({ ...filters, role });
    setPage(1);
  };

  const handleSearch = (search) => {
    setFilters({ ...filters, search });
    setPage(1);
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      <RoleFilter onFilter={handleRoleFilter} />
      
      <UserTable users={users} />
      
      <Pagination 
        current={page}
        total={pagination.pages}
        onChange={setPage}
      />
    </div>
  );
};
```

## 🔄 Workflow Complet

### **1. Gestion des Utilisateurs (Admin)**
```javascript
// Créer un utilisateur
const createUser = async (userData) => {
  const response = await api.post('/users', userData);
  return response.data;
};

// Modifier le rôle
const updateRole = async (userId, role) => {
  const response = await api.patch(`/users/${userId}/role`, { role });
  return response.data;
};

// Supprimer un utilisateur
const deleteUser = async (userId) => {
  const response = await api.delete(`/users/${userId}`);
  return response.data;
};
```

### **2. Gestion du Profil (Utilisateur)**
```javascript
// Modifier son profil
const updateProfile = async (userId, profileData) => {
  const response = await api.patch(`/users/${userId}`, profileData);
  return response.data;
};

// Changer son mot de passe
const changePassword = async (userId, passwordData) => {
  const response = await api.patch(`/users/${userId}/password`, passwordData);
  return response.data;
};
```

## 📈 Métriques et Monitoring

### **Statistiques Disponibles**
- **Total des utilisateurs** par rôle
- **Utilisateurs récents** (30 derniers jours)
- **Répartition par rôle** avec pourcentages
- **Croissance** des inscriptions

### **Logs Recommandés**
- Créations d'utilisateurs (qui, quand, quel rôle)
- Modifications de rôles (ancien → nouveau)
- Suppressions d'utilisateurs
- Tentatives d'accès non autorisées
- Changements de mots de passe

---

## ✅ **Module Users Complet et Opérationnel !**

Le module Users offre maintenant :
- **CRUD complet** avec toutes les opérations
- **Sécurité robuste** avec permissions granulaires
- **Validation stricte** des données d'entrée
- **Pagination et filtres** pour une navigation efficace
- **API RESTful** bien documentée
- **Tests complets** pour valider le fonctionnement
- **Intégration frontend** prête à l'emploi

**Prêt pour la production et l'utilisation !** 🚀
