import { Controller, Get, Post, Body, UseGuards, Delete, Param, Put } from '@nestjs/common';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';
import { CurrentUser } from './user.decorator';
import { Role } from './types';
import type { AuthUser } from './types';
import { PrismaService } from '../prisma/prisma.service';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AdminController {
  constructor(private prisma: PrismaService) {}

  // Route accessible uniquement aux administrateurs
  @Get('dashboard')
  @Roles(Role.ADMIN)
  async getAdminDashboard(@CurrentUser() user: AuthUser) {
    const stats = {
      totalUsers: await this.prisma.user.count(),
      adminUsers: await this.prisma.user.count({ where: { role: Role.ADMIN } }),
      centerManagers: await this.prisma.user.count({ where: { role: Role.CENTER_MANAGER } }),
      volunteers: await this.prisma.user.count({ where: { role: Role.VOLUNTEER } }),
      donors: await this.prisma.user.count({ where: { role: Role.DONOR } }),
      partners: await this.prisma.user.count({ where: { role: Role.PARTNER } }),
    };

    return {
      message: 'Dashboard administrateur',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      stats,
    };
  }

  // Route accessible aux administrateurs et gestionnaires de centre
  @Get('users')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getAllUsers(@CurrentUser() user: any) {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      message: 'Liste des utilisateurs',
      currentUser: user,
      users,
    };
  }

  // Route accessible uniquement aux administrateurs
  @Post('users')
  @Roles(Role.ADMIN)
  async createUser(@Body() createUserDto: any, @CurrentUser() user: any) {
    // Validation basique (à améliorer avec des DTOs)
    if (!createUserDto.email || !createUserDto.password || !createUserDto.name) {
      throw new Error('Email, password et name sont requis');
    }

    const newUser = await this.prisma.user.create({
      data: {
        email: createUserDto.email,
        passwordHash: createUserDto.password, // À hasher en production
        name: createUserDto.name,
        role: createUserDto.role || Role.VOLUNTEER,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    return {
      message: 'Utilisateur créé avec succès',
      createdBy: user.name,
      user: newUser,
    };
  }

  // Route accessible uniquement aux administrateurs
  @Put('users/:id/role')
  @Roles(Role.ADMIN)
  async updateUserRole(
    @Param('id') userId: string,
    @Body() updateRoleDto: { role: Role },
    @CurrentUser() user: any,
  ) {
    const updatedUser = await this.prisma.user.update({
      where: { id: parseInt(userId) },
      data: { role: updateRoleDto.role },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        updatedAt: true,
      },
    });

    return {
      message: 'Rôle utilisateur mis à jour',
      updatedBy: user.name,
      user: updatedUser,
    };
  }

  // Route accessible uniquement aux administrateurs
  @Delete('users/:id')
  @Roles(Role.ADMIN)
  async deleteUser(@Param('id') userId: string, @CurrentUser() user: any) {
    await this.prisma.user.delete({
      where: { id: parseInt(userId) },
    });

    return {
      message: 'Utilisateur supprimé avec succès',
      deletedBy: user.name,
      deletedUserId: userId,
    };
  }

  // Route accessible aux gestionnaires de centre et administrateurs
  @Get('center-stats')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getCenterStats(@CurrentUser() user: any) {
    return {
      message: 'Statistiques du centre',
      user: user.name,
      role: user.role,
      stats: {
        // Ici vous pourriez ajouter des statistiques spécifiques au centre
        message: 'Statistiques à implémenter selon vos besoins',
      },
    };
  }
}
