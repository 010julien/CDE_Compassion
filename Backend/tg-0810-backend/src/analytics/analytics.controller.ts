import {
  Controller,
  Get,
  Param,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser } from '../auth/user.decorator';
import { Role } from '../auth/types';
import type { AuthUser } from '../auth/types';

@Controller('analytics')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  // Dashboard complet pour Admin
  @Get('dashboard/admin')
  @Roles(Role.ADMIN)
  async getAdminDashboard(@CurrentUser() currentUser: AuthUser) {
    const dashboard = await this.analyticsService.getAdminDashboard();
    return {
      message: 'Dashboard administrateur récupéré avec succès',
      requestedBy: currentUser.name,
      dashboard,
    };
  }

  // Dashboard limité pour Manager
  @Get('dashboard/manager')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getManagerDashboard(@CurrentUser() currentUser: AuthUser) {
    const dashboard = await this.analyticsService.getManagerDashboard(currentUser.id);
    return {
      message: 'Dashboard gestionnaire récupéré avec succès',
      requestedBy: currentUser.name,
      dashboard,
    };
  }

  // Dashboard général selon le rôle
  @Get('dashboard')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER)
  async getDashboard(@CurrentUser() currentUser: AuthUser) {
    let dashboard;
    
    if (currentUser.role === Role.ADMIN) {
      dashboard = await this.analyticsService.getAdminDashboard();
    } else if (currentUser.role === Role.CENTER_MANAGER) {
      dashboard = await this.analyticsService.getManagerDashboard(currentUser.id);
    } else {
      // Pour les autres rôles, dashboard très limité
      dashboard = {
        overview: {
          totalUsers: 0,
          totalCenters: 0,
          totalProjects: 0,
          totalDonations: 0,
          totalAmount: 0,
        },
      };
    }

    return {
      message: 'Dashboard récupéré avec succès',
      requestedBy: currentUser.name,
      userRole: currentUser.role,
      dashboard,
    };
  }

  // Statistiques d'un centre spécifique
  @Get('center/:id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getCenterAnalytics(
    @Param('id', ParseIntPipe) centerId: number,
    @CurrentUser() currentUser: AuthUser,
  ) {
    const analytics = await this.analyticsService.getCenterAnalytics(centerId);
    return {
      message: `Statistiques du centre ${centerId} récupérées avec succès`,
      requestedBy: currentUser.name,
      analytics,
    };
  }

  // Statistiques d'un projet spécifique
  @Get('project/:id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER)
  async getProjectAnalytics(
    @Param('id', ParseIntPipe) projectId: number,
    @CurrentUser() currentUser: AuthUser,
  ) {
    const analytics = await this.analyticsService.getProjectAnalytics(projectId);
    return {
      message: `Statistiques du projet ${projectId} récupérées avec succès`,
      requestedBy: currentUser.name,
      analytics,
    };
  }

  // Statistiques en temps réel
  @Get('realtime')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getRealTimeStats(@CurrentUser() currentUser: AuthUser) {
    const stats = await this.analyticsService.getRealTimeStats();
    return {
      message: 'Statistiques temps réel récupérées avec succès',
      requestedBy: currentUser.name,
      stats,
    };
  }

  // Vue d'ensemble rapide (pour tous les utilisateurs connectés)
  @Get('overview')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async getOverview(@CurrentUser() currentUser: AuthUser) {
    // Version simplifiée accessible à tous
    const overview = {
      totalCenters: await this.analyticsService['prisma'].center.count(),
      totalProjects: await this.analyticsService['prisma'].project.count(),
      activeProjects: await this.analyticsService['prisma'].project.count({
        where: { status: 'IN_PROGRESS' },
      }),
      completedProjects: await this.analyticsService['prisma'].project.count({
        where: { status: 'COMPLETED' },
      }),
    };

    return {
      message: 'Vue d\'ensemble récupérée avec succès',
      requestedBy: currentUser.name,
      overview,
    };
  }
}
