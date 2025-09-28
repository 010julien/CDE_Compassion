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
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser } from '../auth/user.decorator';
import { Role } from '../auth/types';
import type { AuthUser } from '../auth/types';

@Controller('centers')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CentersController {
  constructor(private readonly centersService: CentersService) {}

  // Créer un nouveau centre (Admin + Center Manager)
  @Post()
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async create(@Body() createCenterDto: CreateCenterDto, @CurrentUser() currentUser: AuthUser) {
    const center = await this.centersService.create(createCenterDto);
    return {
      message: 'Centre créé avec succès',
      createdBy: currentUser.name,
      center,
    };
  }

  // Récupérer tous les centres avec pagination et filtres (Tous les utilisateurs connectés)
  @Get()
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findAll(
    @CurrentUser() currentUser: AuthUser,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('city') city?: string,
    @Query('search') search?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    
    const result = await this.centersService.findAll(pageNum, limitNum, city, search);
    
    return {
      message: 'Liste des centres récupérée avec succès',
      requestedBy: currentUser.name,
      ...result,
    };
  }

  // Récupérer les statistiques des centres (Admin + Center Manager)
  @Get('stats')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getStats(@CurrentUser() currentUser: AuthUser) {
    const stats = await this.centersService.getStats();
    return {
      message: 'Statistiques des centres',
      requestedBy: currentUser.name,
      stats,
    };
  }

  // Récupérer la liste des villes (Tous les utilisateurs connectés)
  @Get('cities')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async getCities(@CurrentUser() currentUser: AuthUser) {
    const cities = await this.centersService.getCities();
    return {
      message: 'Liste des villes avec centres',
      requestedBy: currentUser.name,
      cities,
    };
  }

  // Rechercher des centres (Tous les utilisateurs connectés)
  @Get('search')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async search(
    @CurrentUser() currentUser: AuthUser,
    @Query('q') query: string,
    @Query('city') city?: string,
  ) {
    if (!query || query.trim().length < 2) {
      return {
        message: 'La recherche doit contenir au moins 2 caractères',
        centers: [],
      };
    }

    const centers = await this.centersService.search(query.trim(), city);
    return {
      message: `Résultats de recherche pour "${query}"`,
      searchedBy: currentUser.name,
      centers,
    };
  }

  // Récupérer les centres par ville (Tous les utilisateurs connectés)
  @Get('by-city/:city')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findByCity(@Param('city') city: string, @CurrentUser() currentUser: AuthUser) {
    const centers = await this.centersService.findByCity(city);
    return {
      message: `Centres dans la ville de ${city}`,
      requestedBy: currentUser.name,
      city,
      centers,
    };
  }

  // Récupérer un centre par ID (Tous les utilisateurs connectés)
  @Get(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    const center = await this.centersService.findOne(id);
    return {
      message: 'Centre récupéré avec succès',
      requestedBy: currentUser.name,
      center,
    };
  }

  // Mettre à jour un centre (Admin + Center Manager)
  @Patch(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCenterDto: UpdateCenterDto,
    @CurrentUser() currentUser: AuthUser,
  ) {
    const center = await this.centersService.update(id, updateCenterDto);
    return {
      message: 'Centre mis à jour avec succès',
      updatedBy: currentUser.name,
      center,
    };
  }

  // Supprimer un centre (Admin seulement)
  @Delete(':id')
  @Roles(Role.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    const result = await this.centersService.remove(id);
    return {
      ...result,
      deletedBy: currentUser.name,
    };
  }
}
