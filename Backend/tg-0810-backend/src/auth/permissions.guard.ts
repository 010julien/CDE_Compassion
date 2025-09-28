import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PermissionsService, Permission } from './permissions.service';
import { PERMISSIONS_KEY } from './permissions.decorator';
import { Role } from './types';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private permissionsService: PermissionsService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    // Récupérer les permissions requises depuis les métadonnées
    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    // Si aucune permission n'est requise, autoriser l'accès
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    // Récupérer l'utilisateur depuis la requête
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Utilisateur non authentifié');
    }

    // Vérifier si l'utilisateur a au moins une des permissions requises
    const hasPermission = this.permissionsService.hasAnyPermission(
      user.role as Role,
      requiredPermissions,
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        `Permissions insuffisantes. Permissions requises: ${requiredPermissions.join(', ')}`,
      );
    }

    return true;
  }
}

@Injectable()
export class ContextualPermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private permissionsService: PermissionsService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Utilisateur non authentifié');
    }

    // Vérifier les permissions avec contexte
    const allowOwnResource = this.reflector.get<boolean>('allowOwnResource', context.getHandler());
    const actionMeta = this.reflector.get<{ action: string; resource: string }>('action', context.getHandler());

    if (actionMeta) {
      const { action, resource } = actionMeta;
      const resourceId = request.params.id ? parseInt(request.params.id) : undefined;
      
      // Déterminer si c'est la propre ressource de l'utilisateur
      let isOwn = false;
      if (allowOwnResource && resourceId) {
        // Cette logique peut être étendue selon les besoins
        if (resource === 'user') {
          isOwn = resourceId === user.id;
        }
        // Ajouter d'autres logiques pour d'autres ressources
      }

      const canPerform = this.permissionsService.canPerformAction(
        user.role as Role,
        action as any,
        resource as any,
        { userId: user.id, ownerId: resourceId, isOwn },
      );

      if (!canPerform) {
        throw new ForbiddenException(
          `Permissions insuffisantes pour ${action} ${resource}`,
        );
      }
    }

    return true;
  }
}
