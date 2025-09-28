import { SetMetadata } from '@nestjs/common';
import { Permission } from './permissions.service';

export const PERMISSIONS_KEY = 'permissions';

// Décorateur pour définir les permissions requises
export const RequirePermissions = (...permissions: Permission[]) => 
  SetMetadata(PERMISSIONS_KEY, permissions);

// Décorateur pour vérifier une permission spécifique
export const RequirePermission = (permission: Permission) => 
  SetMetadata(PERMISSIONS_KEY, [permission]);

// Décorateur pour les actions CRUD avec contexte
export const RequireAction = (action: 'create' | 'read' | 'update' | 'delete', resource: string) =>
  SetMetadata('action', { action, resource });

// Décorateur pour les ressources propres (l'utilisateur peut accéder à ses propres données)
export const AllowOwnResource = () => SetMetadata('allowOwnResource', true);

// Décorateur pour les permissions conditionnelles
export const ConditionalPermissions = (conditions: {
  admin?: Permission[];
  manager?: Permission[];
  volunteer?: Permission[];
  donor?: Permission[];
  partner?: Permission[];
}) => SetMetadata('conditionalPermissions', conditions);
