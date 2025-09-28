import { Injectable } from '@nestjs/common';
import { Role } from './types';

export enum Permission {
  // Permissions utilisateurs
  CREATE_USER = 'CREATE_USER',
  READ_ALL_USERS = 'READ_ALL_USERS',
  READ_USER = 'READ_USER',
  UPDATE_USER = 'UPDATE_USER',
  DELETE_USER = 'DELETE_USER',
  UPDATE_USER_ROLE = 'UPDATE_USER_ROLE',
  
  // Permissions centres
  CREATE_CENTER = 'CREATE_CENTER',
  READ_ALL_CENTERS = 'READ_ALL_CENTERS',
  READ_CENTER = 'READ_CENTER',
  UPDATE_CENTER = 'UPDATE_CENTER',
  DELETE_CENTER = 'DELETE_CENTER',
  
  // Permissions projets
  CREATE_PROJECT = 'CREATE_PROJECT',
  READ_ALL_PROJECTS = 'READ_ALL_PROJECTS',
  READ_PROJECT = 'READ_PROJECT',
  UPDATE_PROJECT = 'UPDATE_PROJECT',
  DELETE_PROJECT = 'DELETE_PROJECT',
  UPDATE_PROJECT_STATUS = 'UPDATE_PROJECT_STATUS',
  
  // Permissions donations
  CREATE_DONATION = 'CREATE_DONATION',
  READ_ALL_DONATIONS = 'READ_ALL_DONATIONS',
  READ_DONATION = 'READ_DONATION',
  UPDATE_DONATION = 'UPDATE_DONATION',
  DELETE_DONATION = 'DELETE_DONATION',
  PROCESS_PAYMENT = 'PROCESS_PAYMENT',
  
  // Permissions chat
  ACCESS_CHAT = 'ACCESS_CHAT',
  ACCESS_ADMIN_CHAT = 'ACCESS_ADMIN_CHAT',
  ACCESS_MANAGER_CHAT = 'ACCESS_MANAGER_CHAT',
  CREATE_CHAT_ROOM = 'CREATE_CHAT_ROOM',
  
  // Permissions statistiques
  VIEW_STATS = 'VIEW_STATS',
  VIEW_FINANCIAL_STATS = 'VIEW_FINANCIAL_STATS',
  
  // Permissions système
  MANAGE_SYSTEM = 'MANAGE_SYSTEM',
  VIEW_LOGS = 'VIEW_LOGS',
}

@Injectable()
export class PermissionsService {
  private rolePermissions: Map<Role, Permission[]> = new Map();

  constructor() {
    this.initializePermissions();
  }

  private initializePermissions() {
    // Permissions ADMIN - Accès complet
    this.rolePermissions.set(Role.ADMIN, [
      // Utilisateurs
      Permission.CREATE_USER,
      Permission.READ_ALL_USERS,
      Permission.READ_USER,
      Permission.UPDATE_USER,
      Permission.DELETE_USER,
      Permission.UPDATE_USER_ROLE,
      
      // Centres
      Permission.CREATE_CENTER,
      Permission.READ_ALL_CENTERS,
      Permission.READ_CENTER,
      Permission.UPDATE_CENTER,
      Permission.DELETE_CENTER,
      
      // Projets
      Permission.CREATE_PROJECT,
      Permission.READ_ALL_PROJECTS,
      Permission.READ_PROJECT,
      Permission.UPDATE_PROJECT,
      Permission.DELETE_PROJECT,
      Permission.UPDATE_PROJECT_STATUS,
      
      // Donations
      Permission.CREATE_DONATION,
      Permission.READ_ALL_DONATIONS,
      Permission.READ_DONATION,
      Permission.UPDATE_DONATION,
      Permission.DELETE_DONATION,
      Permission.PROCESS_PAYMENT,
      
      // Chat
      Permission.ACCESS_CHAT,
      Permission.ACCESS_ADMIN_CHAT,
      Permission.ACCESS_MANAGER_CHAT,
      Permission.CREATE_CHAT_ROOM,
      
      // Statistiques
      Permission.VIEW_STATS,
      Permission.VIEW_FINANCIAL_STATS,
      
      // Système
      Permission.MANAGE_SYSTEM,
      Permission.VIEW_LOGS,
    ]);

    // Permissions CENTER_MANAGER - Gestion opérationnelle
    this.rolePermissions.set(Role.CENTER_MANAGER, [
      // Utilisateurs (limité)
      Permission.READ_ALL_USERS,
      Permission.READ_USER,
      
      // Centres
      Permission.CREATE_CENTER,
      Permission.READ_ALL_CENTERS,
      Permission.READ_CENTER,
      Permission.UPDATE_CENTER,
      
      // Projets
      Permission.CREATE_PROJECT,
      Permission.READ_ALL_PROJECTS,
      Permission.READ_PROJECT,
      Permission.UPDATE_PROJECT,
      Permission.UPDATE_PROJECT_STATUS,
      
      // Donations
      Permission.CREATE_DONATION,
      Permission.READ_ALL_DONATIONS,
      Permission.READ_DONATION,
      Permission.PROCESS_PAYMENT,
      
      // Chat
      Permission.ACCESS_CHAT,
      Permission.ACCESS_MANAGER_CHAT,
      Permission.CREATE_CHAT_ROOM,
      
      // Statistiques
      Permission.VIEW_STATS,
    ]);

    // Permissions VOLUNTEER - Participation active
    this.rolePermissions.set(Role.VOLUNTEER, [
      // Utilisateurs (très limité)
      Permission.READ_USER,
      
      // Centres
      Permission.READ_ALL_CENTERS,
      Permission.READ_CENTER,
      
      // Projets
      Permission.READ_ALL_PROJECTS,
      Permission.READ_PROJECT,
      Permission.UPDATE_PROJECT_STATUS, // Peut mettre à jour le statut des projets
      
      // Donations
      Permission.CREATE_DONATION,
      Permission.READ_DONATION, // Ses propres donations
      Permission.PROCESS_PAYMENT,
      
      // Chat
      Permission.ACCESS_CHAT,
    ]);

    // Permissions DONOR - Donateur
    this.rolePermissions.set(Role.DONOR, [
      // Utilisateurs (très limité)
      Permission.READ_USER,
      
      // Centres
      Permission.READ_ALL_CENTERS,
      Permission.READ_CENTER,
      
      // Projets
      Permission.READ_ALL_PROJECTS,
      Permission.READ_PROJECT,
      
      // Donations
      Permission.CREATE_DONATION,
      Permission.READ_DONATION, // Ses propres donations
      Permission.PROCESS_PAYMENT,
      
      // Chat
      Permission.ACCESS_CHAT,
    ]);

    // Permissions PARTNER - Partenaire
    this.rolePermissions.set(Role.PARTNER, [
      // Utilisateurs (très limité)
      Permission.READ_USER,
      
      // Centres
      Permission.READ_ALL_CENTERS,
      Permission.READ_CENTER,
      
      // Projets
      Permission.READ_ALL_PROJECTS,
      Permission.READ_PROJECT,
      
      // Donations
      Permission.CREATE_DONATION,
      Permission.READ_DONATION, // Ses propres donations
      Permission.PROCESS_PAYMENT,
      
      // Chat
      Permission.ACCESS_CHAT,
    ]);
  }

  // Vérifier si un rôle a une permission spécifique
  hasPermission(role: Role, permission: Permission): boolean {
    const permissions = this.rolePermissions.get(role);
    return permissions ? permissions.includes(permission) : false;
  }

  // Obtenir toutes les permissions d'un rôle
  getRolePermissions(role: Role): Permission[] {
    return this.rolePermissions.get(role) || [];
  }

  // Vérifier plusieurs permissions à la fois
  hasAnyPermission(role: Role, permissions: Permission[]): boolean {
    return permissions.some(permission => this.hasPermission(role, permission));
  }

  // Vérifier toutes les permissions
  hasAllPermissions(role: Role, permissions: Permission[]): boolean {
    return permissions.every(permission => this.hasPermission(role, permission));
  }

  // Vérifier les permissions avec contexte (pour les ressources propres)
  hasContextualPermission(
    role: Role, 
    permission: Permission, 
    context: {
      userId?: number;
      ownerId?: number;
      resourceType?: string;
      resourceId?: number;
    }
  ): boolean {
    // Vérifier d'abord la permission de base
    if (!this.hasPermission(role, permission)) {
      return false;
    }

    // Logique contextuelle pour les ressources propres
    if (context.userId && context.ownerId) {
      // L'utilisateur peut accéder à ses propres ressources
      if (context.userId === context.ownerId) {
        return true;
      }
      
      // Les admins et managers peuvent accéder aux ressources des autres
      if (role === Role.ADMIN || role === Role.CENTER_MANAGER) {
        return true;
      }
      
      return false;
    }

    return true;
  }

  // Obtenir les permissions par module
  getModulePermissions(role: Role, module: string): Permission[] {
    const allPermissions = this.getRolePermissions(role);
    
    switch (module.toLowerCase()) {
      case 'users':
        return allPermissions.filter(p => p.includes('USER'));
      case 'centers':
        return allPermissions.filter(p => p.includes('CENTER'));
      case 'projects':
        return allPermissions.filter(p => p.includes('PROJECT'));
      case 'donations':
        return allPermissions.filter(p => p.includes('DONATION') || p.includes('PAYMENT'));
      case 'chat':
        return allPermissions.filter(p => p.includes('CHAT'));
      case 'stats':
        return allPermissions.filter(p => p.includes('STATS'));
      default:
        return [];
    }
  }

  // Vérifier si un utilisateur peut effectuer une action sur une ressource
  canPerformAction(
    userRole: Role,
    action: 'create' | 'read' | 'update' | 'delete',
    resource: 'user' | 'center' | 'project' | 'donation',
    context?: { userId?: number; ownerId?: number; isOwn?: boolean }
  ): boolean {
    const permissionMap = {
      user: {
        create: Permission.CREATE_USER,
        read: context?.isOwn ? Permission.READ_USER : Permission.READ_ALL_USERS,
        update: Permission.UPDATE_USER,
        delete: Permission.DELETE_USER,
      },
      center: {
        create: Permission.CREATE_CENTER,
        read: Permission.READ_ALL_CENTERS,
        update: Permission.UPDATE_CENTER,
        delete: Permission.DELETE_CENTER,
      },
      project: {
        create: Permission.CREATE_PROJECT,
        read: Permission.READ_ALL_PROJECTS,
        update: Permission.UPDATE_PROJECT,
        delete: Permission.DELETE_PROJECT,
      },
      donation: {
        create: Permission.CREATE_DONATION,
        read: context?.isOwn ? Permission.READ_DONATION : Permission.READ_ALL_DONATIONS,
        update: Permission.UPDATE_DONATION,
        delete: Permission.DELETE_DONATION,
      },
    };

    const requiredPermission = permissionMap[resource]?.[action];
    if (!requiredPermission) return false;

    return this.hasContextualPermission(userRole, requiredPermission, {
      userId: context?.userId,
      ownerId: context?.ownerId,
      resourceType: resource,
    });
  }
}
