import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser } from '../auth/user.decorator';
import { Role } from '../auth/types';
import type { AuthUser } from '../auth/types';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Créer un nouvel utilisateur (Admin seulement)
  @Post()
  @Roles(Role.ADMIN)
  async create(@Body() createUserDto: CreateUserDto, @CurrentUser() currentUser: AuthUser) {
    const user = await this.usersService.create(createUserDto);
    return {
      message: 'Utilisateur créé avec succès',
      createdBy: currentUser.name,
      user,
    };
  }

  // Récupérer tous les utilisateurs avec pagination et filtres (Admin + Center Manager)
  @Get()
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async findAll(
    @CurrentUser() currentUser: AuthUser,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('role') role?: Role,
    @Query('search') search?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    
    const result = await this.usersService.findAll(pageNum, limitNum, role, search);
    
    return {
      message: 'Liste des utilisateurs récupérée avec succès',
      requestedBy: currentUser.name,
      ...result,
    };
  }

  // Récupérer les statistiques des utilisateurs (Admin + Center Manager)
  @Get('stats')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getStats(@CurrentUser() currentUser: AuthUser) {
    const stats = await this.usersService.getStats();
    return {
      message: 'Statistiques des utilisateurs',
      requestedBy: currentUser.name,
      stats,
    };
  }

  // Rechercher des utilisateurs (Admin + Center Manager)
  @Get('search')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async search(
    @CurrentUser() currentUser: AuthUser,
    @Query('q') query: string,
    @Query('role') role?: Role,
  ) {
    if (!query || query.trim().length < 2) {
      return {
        message: 'La recherche doit contenir au moins 2 caractères',
        users: [],
      };
    }

    const users = await this.usersService.search(query.trim(), role);
    return {
      message: `Résultats de recherche pour "${query}"`,
      searchedBy: currentUser.name,
      users,
    };
  }

  // Récupérer un utilisateur par ID (Admin + Center Manager + Propriétaire)
  @Get(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    // Vérifier les permissions : Admin/Manager peuvent voir tous les profils, 
    // les autres utilisateurs ne peuvent voir que leur propre profil
    if (
      currentUser.role !== Role.ADMIN &&
      currentUser.role !== Role.CENTER_MANAGER &&
      currentUser.id !== id
    ) {
      return {
        message: 'Accès refusé : vous ne pouvez consulter que votre propre profil',
        statusCode: 403,
      };
    }

    const user = await this.usersService.findOne(id);
    return {
      message: 'Utilisateur récupéré avec succès',
      requestedBy: currentUser.name,
      user,
    };
  }

  // Mettre à jour un utilisateur (Admin + Propriétaire pour ses propres données)
  @Patch(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() currentUser: AuthUser,
  ) {
    // Vérifier les permissions
    if (currentUser.role !== Role.ADMIN && currentUser.id !== id) {
      return {
        message: 'Accès refusé : vous ne pouvez modifier que votre propre profil',
        statusCode: 403,
      };
    }

    // Les non-admins ne peuvent pas modifier leur rôle
    if (currentUser.role !== Role.ADMIN && updateUserDto.role) {
      delete updateUserDto.role;
    }

    const user = await this.usersService.update(id, updateUserDto);
    return {
      message: 'Utilisateur mis à jour avec succès',
      updatedBy: currentUser.name,
      user,
    };
  }

  // Mettre à jour le rôle d'un utilisateur (Admin seulement)
  @Patch(':id/role')
  @Roles(Role.ADMIN)
  async updateRole(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRoleDto: UpdateRoleDto,
    @CurrentUser() currentUser: AuthUser,
  ) {
    const user = await this.usersService.updateRole(id, updateRoleDto.role);
    return {
      message: 'Rôle utilisateur mis à jour avec succès',
      updatedBy: currentUser.name,
      user,
    };
  }

  // Mettre à jour le mot de passe (Utilisateur connecté pour son propre compte)
  @Patch(':id/password')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async updatePassword(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePasswordDto: UpdatePasswordDto,
    @CurrentUser() currentUser: AuthUser,
  ) {
    // Seul l'utilisateur peut changer son propre mot de passe (même les admins)
    if (currentUser.id !== id) {
      return {
        message: 'Accès refusé : vous ne pouvez modifier que votre propre mot de passe',
        statusCode: 403,
      };
    }

    const result = await this.usersService.updatePassword(id, updatePasswordDto);
    return {
      ...result,
      updatedBy: currentUser.name,
    };
  }

  // Supprimer un utilisateur (Admin seulement)
  @Delete(':id')
  @Roles(Role.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    // Empêcher l'admin de se supprimer lui-même
    if (currentUser.id === id) {
      return {
        message: 'Erreur : vous ne pouvez pas supprimer votre propre compte',
        statusCode: 400,
      };
    }

    const result = await this.usersService.remove(id);
    return {
      ...result,
      deletedBy: currentUser.name,
    };
  }
}
