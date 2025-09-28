import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export interface CreateCenterDto {
  name: string;
  city: string;
  address: string;
  phone?: string;
  email?: string;
}

export interface UpdateCenterDto {
  name?: string;
  city?: string;
  address?: string;
  phone?: string;
  email?: string;
}

@Injectable()
export class CentersService {
  constructor(private prisma: PrismaService) {}

  // Créer un nouveau centre
  async create(createCenterDto: CreateCenterDto) {
    // Vérifier si un centre avec le même nom et ville existe déjà
    const existingCenter = await this.prisma.center.findFirst({
      where: {
        name: createCenterDto.name,
        city: createCenterDto.city,
      },
    });

    if (existingCenter) {
      throw new ConflictException(
        `Un centre avec le nom "${createCenterDto.name}" existe déjà dans la ville de ${createCenterDto.city}`,
      );
    }

    const center = await this.prisma.center.create({
      data: createCenterDto,
    });

    return center;
  }

  // Récupérer tous les centres avec pagination et filtres
  async findAll(page = 1, limit = 10, city?: string, search?: string) {
    const skip = (page - 1) * limit;
    
    const where: any = {};
    
    if (city) {
      where.city = { contains: city };
    }
    
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { city: { contains: search } },
        { address: { contains: search } },
      ];
    }

    const [centers, total] = await Promise.all([
      this.prisma.center.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.center.count({ where }),
    ]);

    return {
      centers,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  // Récupérer un centre par ID
  async findOne(id: number) {
    const center = await this.prisma.center.findUnique({
      where: { id },
    });

    if (!center) {
      throw new NotFoundException(`Centre avec l'ID ${id} non trouvé`);
    }

    return center;
  }

  // Récupérer les centres par ville
  async findByCity(city: string) {
    return this.prisma.center.findMany({
      where: {
        city: { contains: city },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  // Mettre à jour un centre
  async update(id: number, updateCenterDto: UpdateCenterDto) {
    // Vérifier si le centre existe
    await this.findOne(id);

    // Si le nom ou la ville sont modifiés, vérifier l'unicité
    if (updateCenterDto.name || updateCenterDto.city) {
      const currentCenter = await this.prisma.center.findUnique({
        where: { id },
      });

      if (!currentCenter) {
        throw new NotFoundException(`Centre avec l'ID ${id} non trouvé`);
      }

      const nameToCheck = updateCenterDto.name || currentCenter.name;
      const cityToCheck = updateCenterDto.city || currentCenter.city;

      const existingCenter = await this.prisma.center.findFirst({
        where: {
          name: nameToCheck,
          city: cityToCheck,
          NOT: { id },
        },
      });

      if (existingCenter) {
        throw new ConflictException(
          `Un centre avec le nom "${nameToCheck}" existe déjà dans la ville de ${cityToCheck}`,
        );
      }
    }

    const updatedCenter = await this.prisma.center.update({
      where: { id },
      data: updateCenterDto,
    });

    return updatedCenter;
  }

  // Supprimer un centre
  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.center.delete({
      where: { id },
    });

    return { message: `Centre avec l'ID ${id} supprimé avec succès` };
  }

  // Statistiques des centres
  async getStats() {
    const [
      totalCenters,
      centersByCity,
      recentCenters,
    ] = await Promise.all([
      this.prisma.center.count(),
      this.prisma.center.groupBy({
        by: ['city'],
        _count: {
          city: true,
        },
        orderBy: {
          _count: {
            city: 'desc',
          },
        },
      }),
      this.prisma.center.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 jours
          },
        },
      }),
    ]);

    return {
      totalCenters,
      centersByCity: centersByCity.map(item => ({
        city: item.city,
        count: item._count.city,
      })),
      recentCenters,
    };
  }

  // Rechercher des centres
  async search(query: string, city?: string) {
    const where: any = {
      OR: [
        { name: { contains: query } },
        { city: { contains: query } },
        { address: { contains: query } },
      ],
    };

    if (city) {
      where.city = { contains: city };
    }

    return this.prisma.center.findMany({
      where,
      take: 20, // Limiter les résultats de recherche
      orderBy: {
        name: 'asc',
      },
    });
  }

  // Récupérer les villes avec des centres
  async getCities() {
    const cities = await this.prisma.center.findMany({
      select: {
        city: true,
      },
      distinct: ['city'],
      orderBy: {
        city: 'asc',
      },
    });

    return cities.map(item => item.city);
  }
}
