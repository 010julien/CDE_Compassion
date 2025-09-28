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
import { ProjectsService } from './projects.service';
import { ProjectStatus } from './types';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser } from '../auth/user.decorator';
import { Role } from '../auth/types';
import type { AuthUser } from '../auth/types';

@Controller('projects')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  // Créer un nouveau projet (Admin + Center Manager)
  @Post()
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async create(@Body() createProjectDto: CreateProjectDto, @CurrentUser() currentUser: AuthUser) {
    const project = await this.projectsService.create(createProjectDto);
    return {
      message: 'Projet créé avec succès',
      createdBy: currentUser.name,
      project,
    };
  }

  // Récupérer tous les projets avec pagination et filtres (Tous les utilisateurs connectés)
  @Get()
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findAll(
    @CurrentUser() currentUser: AuthUser,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('status') status?: ProjectStatus,
    @Query('centerId') centerId?: string,
    @Query('search') search?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const centerIdNum = centerId ? parseInt(centerId, 10) : undefined;
    
    const result = await this.projectsService.findAll(pageNum, limitNum, status, centerIdNum, search);
    
    return {
      message: 'Liste des projets récupérée avec succès',
      requestedBy: currentUser.name,
      ...result,
    };
  }

  // Récupérer les statistiques des projets (Admin + Center Manager)
  @Get('stats')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getStats(@CurrentUser() currentUser: AuthUser) {
    const stats = await this.projectsService.getStats();
    return {
      message: 'Statistiques des projets',
      requestedBy: currentUser.name,
      stats,
    };
  }

  // Rechercher des projets (Tous les utilisateurs connectés)
  @Get('search')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async search(
    @CurrentUser() currentUser: AuthUser,
    @Query('q') query: string,
    @Query('status') status?: ProjectStatus,
    @Query('centerId') centerId?: string,
  ) {
    if (!query || query.trim().length < 2) {
      return {
        message: 'La recherche doit contenir au moins 2 caractères',
        projects: [],
      };
    }

    const centerIdNum = centerId ? parseInt(centerId, 10) : undefined;
    const projects = await this.projectsService.search(query.trim(), status, centerIdNum);
    
    return {
      message: `Résultats de recherche pour "${query}"`,
      searchedBy: currentUser.name,
      projects,
    };
  }

  // Récupérer les projets par statut (Tous les utilisateurs connectés)
  @Get('by-status/:status')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findByStatus(@Param('status') status: ProjectStatus, @CurrentUser() currentUser: AuthUser) {
    const projects = await this.projectsService.findByStatus(status);
    return {
      message: `Projets avec le statut ${status}`,
      requestedBy: currentUser.name,
      status,
      projects,
    };
  }

  // Récupérer les projets par centre (Tous les utilisateurs connectés)
  @Get('by-center/:centerId')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findByCenter(@Param('centerId', ParseIntPipe) centerId: number, @CurrentUser() currentUser: AuthUser) {
    const projects = await this.projectsService.findByCenter(centerId);
    return {
      message: `Projets du centre ID ${centerId}`,
      requestedBy: currentUser.name,
      centerId,
      projects,
    };
  }

  // Récupérer un projet par ID (Tous les utilisateurs connectés)
  @Get(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    const project = await this.projectsService.findOne(id);
    return {
      message: 'Projet récupéré avec succès',
      requestedBy: currentUser.name,
      project,
    };
  }

  // Mettre à jour un projet (Admin + Center Manager)
  @Patch(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateProjectDto: UpdateProjectDto,
    @CurrentUser() currentUser: AuthUser,
  ) {
    const project = await this.projectsService.update(id, updateProjectDto);
    return {
      message: 'Projet mis à jour avec succès',
      updatedBy: currentUser.name,
      project,
    };
  }

  // Mettre à jour le statut d'un projet (Admin + Center Manager + Volunteer)
  @Patch(':id/status')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER)
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStatusDto: UpdateStatusDto,
    @CurrentUser() currentUser: AuthUser,
  ) {
    const project = await this.projectsService.updateStatus(id, updateStatusDto.status);
    return {
      message: 'Statut du projet mis à jour avec succès',
      updatedBy: currentUser.name,
      project,
    };
  }

  // Supprimer un projet (Admin seulement)
  @Delete(':id')
  @Roles(Role.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    const result = await this.projectsService.remove(id);
    return {
      ...result,
      deletedBy: currentUser.name,
    };
  }
}
