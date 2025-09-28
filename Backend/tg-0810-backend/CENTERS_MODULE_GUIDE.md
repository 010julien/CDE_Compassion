# 🏢 Module Centers - Guide Complet

## 🎯 Vue d'Ensemble

Le module Centers fournit un système complet de gestion des centres d'aide avec des fonctionnalités CRUD, recherche avancée, statistiques et permissions granulaires. Il permet de gérer les informations des centres, leur localisation et leurs coordonnées.

## 🔧 Fonctionnalités Implémentées

### ✅ **CRUD Complet**
- **Create** - Création de centres (Admin + Center Manager)
- **Read** - Consultation avec pagination et filtres (Tous les utilisateurs)
- **Update** - Modification des informations (Admin + Center Manager)
- **Delete** - Suppression de centres (Admin uniquement)

### ✅ **Fonctionnalités Avancées**
- **Pagination intelligente** - Navigation efficace dans les listes
- **Filtres multiples** - Par ville et recherche textuelle
- **Statistiques complètes** - Métriques des centres par ville
- **Recherche avancée** - Par nom, ville et adresse
- **Gestion géographique** - Organisation par villes
- **Validation d'unicité** - Éviter les doublons (nom + ville)

## 📊 Modèle de Données

### **Structure Center**
```prisma
model Center {
  id        Int      @id @default(autoincrement())
  name      String   // Nom du centre
  city      String   // Ville
  address   String   // Adresse complète
  phone     String?  // Téléphone (optionnel)
  email     String?  // Email (optionnel)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### **Contraintes de Validation**
- **Nom** : Minimum 2 caractères, requis
- **Ville** : Minimum 2 caractères, requis
- **Adresse** : Minimum 5 caractères, requis
- **Téléphone** : Optionnel, format libre
- **Email** : Optionnel, format email valide
- **Unicité** : Nom + Ville doivent être uniques ensemble

## 📡 API Endpoints

### 🔴 **Admin Uniquement**

#### `DELETE /centers/:id` - Supprimer un centre
```bash
DELETE /centers/3
Authorization: Bearer <admin_token>
```

### 🟡 **Admin + Center Manager**

#### `POST /centers` - Créer un centre
```bash
POST /centers
Authorization: Bearer <admin_or_manager_token>
Content-Type: application/json

{
  "name": "Centre d'Aide Lomé",
  "city": "Lomé",
  "address": "123 Avenue de la Paix, Lomé, Togo",
  "phone": "+228 22 12 34 56",    // optionnel
  "email": "lome@tg-0810.org"     // optionnel
}
```

#### `PATCH /centers/:id` - Modifier un centre
```bash
PATCH /centers/1
Authorization: Bearer <admin_or_manager_token>
Content-Type: application/json

{
  "name": "Centre d'Aide Lomé - Siège Principal",
  "phone": "+228 22 12 34 57"
}
```

#### `GET /centers/stats` - Statistiques des centres
```bash
GET /centers/stats
Authorization: Bearer <admin_or_manager_token>
```

### 🟢 **Tous les Utilisateurs Authentifiés**

#### `GET /centers` - Liste des centres avec pagination
```bash
# Pagination par défaut
GET /centers
Authorization: Bearer <user_token>

# Avec paramètres
GET /centers?page=2&limit=20&city=Lomé&search=aide
Authorization: Bearer <user_token>
```

#### `GET /centers/cities` - Liste des villes
```bash
GET /centers/cities
Authorization: Bearer <user_token>
```

#### `GET /centers/search` - Rechercher des centres
```bash
GET /centers/search?q=lomé&city=Lomé
Authorization: Bearer <user_token>
```

#### `GET /centers/by-city/:city` - Centres par ville
```bash
GET /centers/by-city/Lomé
Authorization: Bearer <user_token>
```

#### `GET /centers/:id` - Consulter un centre
```bash
GET /centers/1
Authorization: Bearer <user_token>
```

## 🔒 Matrice des Permissions

| Action | Admin | Center Manager | Volunteer | Donor | Partner |
|--------|-------|----------------|-----------|-------|---------|
| **Créer centre** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Lister centres** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Voir statistiques** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Rechercher centres** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Voir détails centre** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Modifier centre** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Supprimer centre** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Lister villes** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Centres par ville** | ✅ | ✅ | ✅ | ✅ | ✅ |

## 📝 Exemples de Réponses

### ✅ **Succès - Liste des centres**
```json
{
  "message": "Liste des centres récupérée avec succès",
  "requestedBy": "Admin Principal",
  "centers": [
    {
      "id": 1,
      "name": "Centre d'Aide Lomé",
      "city": "Lomé",
      "address": "123 Avenue de la Paix, Lomé, Togo",
      "phone": "+228 22 12 34 56",
      "email": "lome@tg-0810.org",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

### ✅ **Succès - Statistiques**
```json
{
  "message": "Statistiques des centres",
  "requestedBy": "Admin Principal",
  "stats": {
    "totalCenters": 5,
    "centersByCity": [
      {
        "city": "Lomé",
        "count": 2
      },
      {
        "city": "Kara",
        "count": 1
      },
      {
        "city": "Sokodé",
        "count": 1
      }
    ],
    "recentCenters": 3
  }
}
```

### ✅ **Succès - Création de centre**
```json
{
  "message": "Centre créé avec succès",
  "createdBy": "Admin Principal",
  "center": {
    "id": 6,
    "name": "Centre d'Aide Atakpamé",
    "city": "Atakpamé",
    "address": "789 Rue de la Solidarité, Atakpamé, Togo",
    "phone": "+228 24 56 78 90",
    "email": "atakpame@tg-0810.org",
    "createdAt": "2024-01-20T14:30:00Z",
    "updatedAt": "2024-01-20T14:30:00Z"
  }
}
```

### ✅ **Succès - Liste des villes**
```json
{
  "message": "Liste des villes avec centres",
  "requestedBy": "Bénévole Marie",
  "cities": [
    "Atakpamé",
    "Kara",
    "Lomé",
    "Sokodé"
  ]
}
```

### ❌ **Erreur - Centre en double**
```json
{
  "message": "Un centre avec le nom \"Centre d'Aide Lomé\" existe déjà dans la ville de Lomé",
  "error": "Conflict",
  "statusCode": 409
}
```

### ❌ **Erreur - Validation**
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

### ❌ **Erreur - Centre non trouvé**
```json
{
  "message": "Centre avec l'ID 999 non trouvé",
  "error": "Not Found",
  "statusCode": 404
}
```

## 🧪 Tests et Validation

### **Validation des Données**
- **Nom** : Minimum 2 caractères, requis
- **Ville** : Minimum 2 caractères, requis
- **Adresse** : Minimum 5 caractères, requis
- **Téléphone** : Optionnel, format libre
- **Email** : Optionnel, format email valide

### **Règles Métier**
- ✅ Unicité nom + ville (éviter les doublons)
- ✅ Recherche insensible à la casse
- ✅ Pagination avec limites raisonnables
- ✅ Validation des paramètres de requête

### **Tests de Sécurité**
- ✅ Protection JWT sur toutes les routes
- ✅ Vérification des rôles selon les permissions
- ✅ Validation stricte des données d'entrée
- ✅ Gestion des erreurs appropriée

## 🔧 Utilisation dans le Code

### **Service Centers**
```typescript
import { CentersService } from './centers/centers.service';

@Injectable()
export class ExampleService {
  constructor(private centersService: CentersService) {}

  async getCentersByCity(city: string) {
    return this.centersService.findByCity(city);
  }

  async searchCenters(query: string) {
    return this.centersService.search(query);
  }
}
```

### **Contrôleur Personnalisé**
```typescript
import { CentersService } from './centers/centers.service';

@Controller('public')
export class PublicController {
  constructor(private centersService: CentersService) {}

  @Get('centers-map')
  async getCentersForMap() {
    const result = await this.centersService.findAll(1, 100);
    return result.centers.map(center => ({
      id: center.id,
      name: center.name,
      city: center.city,
      address: center.address
    }));
  }
}
```

## 📊 Paramètres de Requête

### **Pagination**
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 10, max recommandé: 100)

### **Filtres**
- `city` : Filtrer par ville (recherche partielle, insensible à la casse)
- `search` : Recherche dans nom, ville et adresse (insensible à la casse)

### **Recherche**
- `q` : Terme de recherche (minimum 2 caractères)
- `city` : Filtrer les résultats par ville

## 🚀 Intégration Frontend

### **React/Next.js - Hook personnalisé**
```javascript
// hooks/useCenters.js
import { useState, useEffect } from 'react';
import { api } from '../services/api';

export const useCenters = (page = 1, limit = 10, filters = {}) => {
  const [centers, setCenters] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchCenters = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...filters
      });
      
      const response = await api.get(`/centers?${params}`);
      setCenters(response.data.centers);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Erreur lors du chargement des centres:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCenters();
  }, [page, limit, filters]);

  return { centers, pagination, loading, refetch: fetchCenters };
};
```

### **Composant Carte des Centres**
```javascript
// components/CentersMap.jsx
import { useCenters } from '../hooks/useCenters';

export const CentersMap = () => {
  const [selectedCity, setSelectedCity] = useState('');
  const { centers, loading } = useCenters(1, 50, { city: selectedCity });

  if (loading) return <div>Chargement de la carte...</div>;

  return (
    <div>
      <CityFilter onCityChange={setSelectedCity} />
      
      <div className="centers-grid">
        {centers.map(center => (
          <CenterCard key={center.id} center={center} />
        ))}
      </div>
    </div>
  );
};
```

### **Composant Recherche de Centres**
```javascript
// components/CenterSearch.jsx
import { useState } from 'react';
import { api } from '../services/api';

export const CenterSearch = ({ onResults }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (query.length < 2) return;
    
    setLoading(true);
    try {
      const response = await api.get(`/centers/search?q=${query}`);
      onResults(response.data.centers);
    } catch (error) {
      console.error('Erreur de recherche:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Rechercher un centre..."
        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
      />
      <button onClick={handleSearch} disabled={loading}>
        {loading ? 'Recherche...' : 'Rechercher'}
      </button>
    </div>
  );
};
```

## 🔄 Workflow Complet

### **1. Gestion des Centres (Admin/Manager)**
```javascript
// Créer un centre
const createCenter = async (centerData) => {
  const response = await api.post('/centers', centerData);
  return response.data;
};

// Modifier un centre
const updateCenter = async (centerId, updates) => {
  const response = await api.patch(`/centers/${centerId}`, updates);
  return response.data;
};

// Supprimer un centre (Admin seulement)
const deleteCenter = async (centerId) => {
  const response = await api.delete(`/centers/${centerId}`);
  return response.data;
};
```

### **2. Consultation Publique (Tous les utilisateurs)**
```javascript
// Rechercher des centres
const searchCenters = async (query, city) => {
  const params = new URLSearchParams();
  if (query) params.append('q', query);
  if (city) params.append('city', city);
  
  const response = await api.get(`/centers/search?${params}`);
  return response.data.centers;
};

// Centres par ville
const getCentersByCity = async (city) => {
  const response = await api.get(`/centers/by-city/${city}`);
  return response.data.centers;
};
```

## 📈 Métriques et Monitoring

### **Statistiques Disponibles**
- **Total des centres** par ville
- **Centres récents** (30 derniers jours)
- **Répartition géographique** avec compteurs
- **Croissance** du réseau de centres

### **Logs Recommandés**
- Créations de centres (qui, quand, où)
- Modifications d'informations
- Suppressions de centres
- Recherches fréquentes par ville
- Accès aux détails des centres

## 🌍 Cas d'Usage Spécifiques

### **Gestion Géographique**
- **Expansion du réseau** - Identifier les zones sans centres
- **Optimisation logistique** - Répartition équilibrée par ville
- **Coordination régionale** - Gestion par gestionnaires de centre

### **Interface Publique**
- **Localisation de centres** - Recherche par proximité
- **Informations de contact** - Téléphone et email
- **Planification de visites** - Adresses complètes

---

## ✅ **Module Centers Complet et Opérationnel !**

Le module Centers offre maintenant :
- **CRUD complet** avec toutes les opérations sécurisées
- **Gestion géographique** par villes et régions
- **Recherche avancée** multi-critères
- **Validation stricte** avec règles métier
- **Permissions granulaires** selon les rôles
- **API RESTful** bien documentée
- **Tests complets** pour valider le fonctionnement
- **Intégration frontend** prête à l'emploi

**Prêt pour la gestion complète du réseau de centres TG-0810 !** 🚀
