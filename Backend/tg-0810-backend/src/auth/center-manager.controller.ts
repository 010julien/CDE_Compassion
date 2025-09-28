import { Controller, Get, Post, Body, UseGuards, Param } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';
import { CurrentUser } from './user.decorator';
import { Role } from './types';
import type { AuthUser } from './types';
import { PrismaService } from '../prisma/prisma.service';

@Controller('center-manager')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CenterManagerController {
  constructor(private prisma: PrismaService) {}

  // Route accessible aux gestionnaires de centre et administrateurs
  @Get('dashboard')
  @Roles(Role.CENTER_MANAGER, Role.ADMIN)
  async getCenterManagerDashboard(@CurrentUser() user: AuthUser) {
    const centerStats = {
      // Ici vous pourriez ajouter des statistiques spécifiques au centre géré
      managedBy: user.name,
      role: user.role,
      // Exemple de statistiques
      totalVolunteers: await this.prisma.user.count({ 
        where: { role: Role.VOLUNTEER } 
      }),
      totalDonors: await this.prisma.user.count({ 
        where: { role: Role.DONOR } 
      }),
    };

    return {
      message: 'Dashboard gestionnaire de centre',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      centerStats,
    };
  }

  // Route pour voir les bénévoles du centre
  @Get('volunteers')
  @Roles(Role.CENTER_MANAGER, Role.ADMIN)
  async getCenterVolunteers(@CurrentUser() user: AuthUser) {
    const volunteers = await this.prisma.user.findMany({
      where: { role: Role.VOLUNTEER },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    return {
      message: 'Liste des bénévoles',
      managedBy: user.name,
      volunteers,
    };
  }

  // Route pour voir les donateurs
  @Get('donors')
  @Roles(Role.CENTER_MANAGER, Role.ADMIN)
  async getCenterDonors(@CurrentUser() user: AuthUser) {
    const donors = await this.prisma.user.findMany({
      where: { role: Role.DONOR },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    return {
      message: 'Liste des donateurs',
      managedBy: user.name,
      donors,
    };
  }

  // Route pour créer un rapport d'activité
  @Post('activity-report')
  @Roles(Role.CENTER_MANAGER, Role.ADMIN)
  async createActivityReport(
    @Body() reportData: { title: string; description: string; date: string },
    @CurrentUser() user: AuthUser,
  ) {
    // Ici vous pourriez sauvegarder le rapport dans une table dédiée
    return {
      message: 'Rapport d\'activité créé',
      createdBy: user.name,
      report: {
        ...reportData,
        createdAt: new Date().toISOString(),
        managerId: user.id,
      },
    };
  }
}
