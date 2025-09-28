# 📋 Module Projects - Guide Complet

## 🎯 Vue d'Ensemble

Le module Projects fournit un système complet de gestion des projets d'aide communautaire avec des fonctionnalités CRUD, suivi des statuts, filtrage avancé et permissions granulaires. Il permet de gérer les projets associés aux centres d'aide TG-0810.

## 🔧 Fonctionnalités Implémentées

### ✅ **CRUD Complet**
- **Create** - Création de projets (Admin + Center Manager)
- **Read** - Consultation avec pagination et filtres (Tous les utilisateurs)
- **Update** - Modification des projets (Admin + Center Manager)
- **Delete** - Suppression de projets (Admin uniquement)

### ✅ **Gestion des Statuts**
- **PENDING** - Projet en attente de démarrage
- **IN_PROGRESS** - Projet en cours d'exécution
- **COMPLETED** - Projet terminé avec succès
- **Suivi des transitions** - Historique des changements de statut

### ✅ **Fonctionnalités Avancées**
- **Pagination intelligente** - Navigation efficace dans les listes
- **Filtres multiples** - Par statut, centre et recherche textuelle
- **Statistiques complètes** - Métriques des projets par statut et centre
- **Recherche avancée** - Par titre et description
- **Relations avec centres** - Liaison automatique avec les centres d'aide

## 📊 Modèle de Données

### **Structure Project**
```prisma
model Project {
  id          Int      @id @default(autoincrement())
  title       String   // Titre du projet
  description String   // Description détaillée
  status      Status   @default(PENDING) // Statut du projet
  centerId    Int      // ID du centre responsable
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  center Center @relation(fields: [centerId], references: [id])
}

enum Status {
  PENDING      // En attente
  IN_PROGRESS  // En cours
  COMPLETED    // Terminé
}
```

### **Contraintes de Validation**
- **Titre** : Minimum 3 caractères, requis
- **Description** : Minimum 10 caractères, requis
- **CenterId** : Doit correspondre à un centre existant
- **Statut** : Doit être une valeur de l'énumération Status

## 📡 API Endpoints

### 🔴 **Admin Uniquement**

#### `DELETE /projects/:id` - Supprimer un projet
```bash
DELETE /projects/3
Authorization: Bearer <admin_token>
```

### 🟡 **Admin + Center Manager**

#### `POST /projects` - Créer un projet
```bash
POST /projects
Authorization: Bearer <admin_or_manager_token>
Content-Type: application/json

{
  "title": "Distribution de vivres - Lomé",
  "description": "Projet de distribution de vivres aux familles nécessiteuses dans les quartiers défavorisés de Lomé. Objectif: aider 200 familles.",
  "centerId": 1,
  "status": "PENDING"  // optionnel, défaut: PENDING
}
```

#### `PATCH /projects/:id` - Modifier un projet
```bash
PATCH /projects/1
Authorization: Bearer <admin_or_manager_token>
Content-Type: application/json

{
  "title": "Distribution de vivres - Lomé (Étendu)",
  "description": "Projet étendu avec objectif revu à 300 familles",
  "centerId": 2
}
```

#### `GET /projects/stats` - Statistiques des projets
```bash
GET /projects/stats
Authorization: Bearer <admin_or_manager_token>
```

### 🟢 **Admin + Center Manager + Volunteer**

#### `PATCH /projects/:id/status` - Changer le statut
```bash
PATCH /projects/1/status
Authorization: Bearer <admin_manager_or_volunteer_token>
Content-Type: application/json

{
  "status": "IN_PROGRESS"
}
```

### 🟢 **Tous les Utilisateurs Authentifiés**

#### `GET /projects` - Liste des projets avec pagination
```bash
# Pagination par défaut
GET /projects
Authorization: Bearer <user_token>

# Avec paramètres
GET /projects?page=2&limit=20&status=PENDING&centerId=1&search=distribution
Authorization: Bearer <user_token>
```

#### `GET /projects/search` - Rechercher des projets
```bash
GET /projects/search?q=soutien&status=PENDING&centerId=1
Authorization: Bearer <user_token>
```

#### `GET /projects/by-status/:status` - Projets par statut
```bash
GET /projects/by-status/PENDING
Authorization: Bearer <user_token>
```

#### `GET /projects/by-center/:centerId` - Projets par centre
```bash
GET /projects/by-center/1
Authorization: Bearer <user_token>
```

#### `GET /projects/:id` - Consulter un projet
```bash
GET /projects/1
Authorization: Bearer <user_token>
```

## 🔒 Matrice des Permissions

| Action | Admin | Center Manager | Volunteer | Donor | Partner |
|--------|-------|----------------|-----------|-------|---------|
| **Créer projet** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Lister projets** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Voir statistiques** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Rechercher projets** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Voir détails projet** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Modifier projet** | ✅ | ✅ | ❌ | ❌ | ❌ |
| **Changer statut** | ✅ | ✅ | ✅ | ❌ | ❌ |
| **Supprimer projet** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **Projets par statut** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Projets par centre** | ✅ | ✅ | ✅ | ✅ | ✅ |

## 📝 Exemples de Réponses

### ✅ **Succès - Liste des projets**
```json
{
  "message": "Liste des projets récupérée avec succès",
  "requestedBy": "Admin Principal",
  "projects": [
    {
      "id": 1,
      "title": "Distribution de vivres - Lomé",
      "description": "Projet de distribution de vivres aux familles nécessiteuses...",
      "status": "IN_PROGRESS",
      "centerId": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-16T14:20:00Z",
      "center": {
        "id": 1,
        "name": "Centre d'Aide Lomé",
        "city": "Lomé"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 15,
    "pages": 2
  }
}
```

### ✅ **Succès - Statistiques**
```json
{
  "message": "Statistiques des projets",
  "requestedBy": "Admin Principal",
  "stats": {
    "totalProjects": 25,
    "projectsByStatus": {
      "pending": 8,
      "inProgress": 12,
      "completed": 5
    },
    "projectsByCenter": [
      {
        "centerId": 1,
        "centerName": "Centre d'Aide Lomé",
        "centerCity": "Lomé",
        "count": 10
      },
      {
        "centerId": 2,
        "centerName": "Centre d'Aide Kara",
        "centerCity": "Kara",
        "count": 8
      }
    ],
    "recentProjects": 7,
    "completionRate": 20
  }
}
```

### ✅ **Succès - Création de projet**
```json
{
  "message": "Projet créé avec succès",
  "createdBy": "Gestionnaire Centre",
  "project": {
    "id": 26,
    "title": "Formation professionnelle - Couture",
    "description": "Formation en couture pour les femmes déscolarisées...",
    "status": "PENDING",
    "centerId": 1,
    "createdAt": "2024-01-20T14:30:00Z",
    "updatedAt": "2024-01-20T14:30:00Z",
    "center": {
      "id": 1,
      "name": "Centre d'Aide Lomé",
      "city": "Lomé"
    }
  }
}
```

### ❌ **Erreur - Centre inexistant**
```json
{
  "message": "Centre avec l'ID 999 non trouvé",
  "error": "Bad Request",
  "statusCode": 400
}
```

### ❌ **Erreur - Validation**
```json
{
  "message": [
    "Le titre doit contenir au moins 3 caractères",
    "La description doit contenir au moins 10 caractères"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

## 🧪 Tests et Validation

### **Validation des Données**
- **Titre** : Minimum 3 caractères, requis
- **Description** : Minimum 10 caractères, requis
- **CenterId** : Doit être un entier correspondant à un centre existant
- **Statut** : Doit être PENDING, IN_PROGRESS ou COMPLETED

### **Règles Métier**
- ✅ Vérification de l'existence du centre avant création
- ✅ Validation du statut lors des mises à jour
- ✅ Relations automatiques avec les centres
- ✅ Statistiques calculées en temps réel

### **Tests de Sécurité**
- ✅ Protection JWT sur toutes les routes
- ✅ Vérification des rôles selon les permissions
- ✅ Validation stricte des données d'entrée
- ✅ Gestion appropriée des erreurs

## 🔧 Utilisation dans le Code

### **Service Projects**
```typescript
import { ProjectsService } from './projects/projects.service';
import { ProjectStatus } from './projects/types';

@Injectable()
export class ExampleService {
  constructor(private projectsService: ProjectsService) {}

  async getActiveProjects() {
    return this.projectsService.findByStatus(ProjectStatus.IN_PROGRESS);
  }

  async getCenterProjects(centerId: number) {
    return this.projectsService.findByCenter(centerId);
  }
}
```

### **Contrôleur Personnalisé**
```typescript
import { ProjectsService } from './projects/projects.service';

@Controller('public')
export class PublicController {
  constructor(private projectsService: ProjectsService) {}

  @Get('projects-map')
  async getProjectsForMap() {
    const result = await this.projectsService.findAll(1, 100);
    return result.projects.map(project => ({
      id: project.id,
      title: project.title,
      status: project.status,
      center: project.center
    }));
  }
}
```

## 📊 Paramètres de Requête

### **Pagination**
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre d'éléments par page (défaut: 10, max recommandé: 100)

### **Filtres**
- `status` : Filtrer par statut (PENDING, IN_PROGRESS, COMPLETED)
- `centerId` : Filtrer par centre (ID du centre)
- `search` : Recherche dans titre et description

### **Recherche**
- `q` : Terme de recherche (minimum 2 caractères)
- `status` : Filtrer les résultats par statut
- `centerId` : Filtrer les résultats par centre

## 🚀 Intégration Frontend

### **React/Next.js - Hook personnalisé**
```javascript
// hooks/useProjects.js
import { useState, useEffect } from 'react';
import { api } from '../services/api';

export const useProjects = (page = 1, limit = 10, filters = {}) => {
  const [projects, setProjects] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...filters
      });
      
      const response = await api.get(`/projects?${params}`);
      setProjects(response.data.projects);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Erreur lors du chargement des projets:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [page, limit, filters]);

  return { projects, pagination, loading, refetch: fetchProjects };
};
```

### **Composant Tableau de Bord Projets**
```javascript
// components/ProjectsDashboard.jsx
import { useProjects } from '../hooks/useProjects';

export const ProjectsDashboard = () => {
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedCenter, setSelectedCenter] = useState('');
  const { projects, loading } = useProjects(1, 20, { 
    status: selectedStatus, 
    centerId: selectedCenter 
  });

  if (loading) return <div>Chargement des projets...</div>;

  return (
    <div>
      <StatusFilter onStatusChange={setSelectedStatus} />
      <CenterFilter onCenterChange={setSelectedCenter} />
      
      <div className="projects-grid">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};
```

### **Composant Suivi de Statut**
```javascript
// components/ProjectStatusTracker.jsx
import { useState } from 'react';
import { api } from '../services/api';

export const ProjectStatusTracker = ({ project, onStatusChange }) => {
  const [updating, setUpdating] = useState(false);

  const updateStatus = async (newStatus) => {
    setUpdating(true);
    try {
      const response = await api.patch(`/projects/${project.id}/status`, {
        status: newStatus
      });
      onStatusChange(response.data.project);
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error);
    } finally {
      setUpdating(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return 'yellow';
      case 'IN_PROGRESS': return 'blue';
      case 'COMPLETED': return 'green';
      default: return 'gray';
    }
  };

  return (
    <div className="status-tracker">
      <div className={`status-badge ${getStatusColor(project.status)}`}>
        {project.status}
      </div>
      
      {!updating && (
        <div className="status-actions">
          {project.status === 'PENDING' && (
            <button onClick={() => updateStatus('IN_PROGRESS')}>
              Démarrer
            </button>
          )}
          {project.status === 'IN_PROGRESS' && (
            <button onClick={() => updateStatus('COMPLETED')}>
              Terminer
            </button>
          )}
        </div>
      )}
    </div>
  );
};
```

## 🔄 Workflow Complet

### **1. Gestion des Projets (Admin/Manager)**
```javascript
// Créer un projet
const createProject = async (projectData) => {
  const response = await api.post('/projects', projectData);
  return response.data;
};

// Modifier un projet
const updateProject = async (projectId, updates) => {
  const response = await api.patch(`/projects/${projectId}`, updates);
  return response.data;
};

// Supprimer un projet (Admin seulement)
const deleteProject = async (projectId) => {
  const response = await api.delete(`/projects/${projectId}`);
  return response.data;
};
```

### **2. Suivi des Projets (Tous les utilisateurs)**
```javascript
// Rechercher des projets
const searchProjects = async (query, filters = {}) => {
  const params = new URLSearchParams({ q: query, ...filters });
  const response = await api.get(`/projects/search?${params}`);
  return response.data.projects;
};

// Projets par centre
const getProjectsByCenter = async (centerId) => {
  const response = await api.get(`/projects/by-center/${centerId}`);
  return response.data.projects;
};

// Projets par statut
const getProjectsByStatus = async (status) => {
  const response = await api.get(`/projects/by-status/${status}`);
  return response.data.projects;
};
```

### **3. Mise à jour des Statuts (Admin/Manager/Volunteer)**
```javascript
// Changer le statut d'un projet
const updateProjectStatus = async (projectId, status) => {
  const response = await api.patch(`/projects/${projectId}/status`, {
    status
  });
  return response.data.project;
};
```

## 📈 Métriques et Monitoring

### **Statistiques Disponibles**
- **Total des projets** par statut
- **Projets par centre** avec compteurs
- **Projets récents** (30 derniers jours)
- **Taux de completion** (projets terminés / total)
- **Répartition par centre** avec noms et villes

### **Logs Recommandés**
- Créations de projets (qui, quand, quel centre)
- Changements de statut (transitions)
- Modifications de projets
- Suppressions de projets
- Recherches fréquentes

## 🌍 Cas d'Usage Spécifiques

### **Gestion de Projets**
- **Planification** - Création et organisation des projets
- **Suivi d'avancement** - Transitions de statut
- **Coordination** - Répartition par centres
- **Reporting** - Statistiques et métriques

### **Interface Publique**
- **Consultation** - Visualisation des projets en cours
- **Recherche** - Trouver des projets par thématique
- **Suivi** - Évolution des projets soutenus

---

## ✅ **Module Projects Complet et Opérationnel !**

Le module Projects offre maintenant :
- **CRUD complet** avec toutes les opérations sécurisées
- **Gestion des statuts** avec transitions contrôlées
- **Relations avec centres** automatiques et validées
- **Recherche avancée** multi-critères
- **Permissions granulaires** selon les rôles
- **Statistiques complètes** en temps réel
- **API RESTful** bien documentée
- **Tests exhaustifs** pour valider le fonctionnement
- **Intégration frontend** prête à l'emploi

**Prêt pour la gestion complète des projets d'aide TG-0810 !** 🚀
