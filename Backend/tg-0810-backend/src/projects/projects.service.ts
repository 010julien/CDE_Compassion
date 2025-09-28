import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProjectStatus, CreateProjectDto, UpdateProjectDto } from './types';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  // Créer un nouveau projet
  async create(createProjectDto: CreateProjectDto) {
    const { title, description, centerId, status = ProjectStatus.PENDING } = createProjectDto;

    // Vérifier que le centre existe
    const center = await this.prisma.center.findUnique({
      where: { id: centerId },
    });

    if (!center) {
      throw new BadRequestException(`Centre avec l'ID ${centerId} non trouvé`);
    }

    const project = await this.prisma.project.create({
      data: {
        title,
        description,
        status,
        centerId,
      },
      include: {
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    return project;
  }

  // Récupérer tous les projets avec pagination et filtres
  async findAll(page = 1, limit = 10, status?: ProjectStatus, centerId?: number, search?: string) {
    const skip = (page - 1) * limit;
    
    const where: any = {};
    
    if (status) {
      where.status = status;
    }
    
    if (centerId) {
      where.centerId = centerId;
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
      ];
    }

    const [projects, total] = await Promise.all([
      this.prisma.project.findMany({
        where,
        skip,
        take: limit,
        include: {
          center: {
            select: {
              id: true,
              name: true,
              city: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.project.count({ where }),
    ]);

    return {
      projects,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  // Récupérer un projet par ID
  async findOne(id: number) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: {
        center: {
          select: {
            id: true,
            name: true,
            city: true,
            address: true,
            phone: true,
            email: true,
          },
        },
      },
    });

    if (!project) {
      throw new NotFoundException(`Projet avec l'ID ${id} non trouvé`);
    }

    return project;
  }

  // Récupérer les projets par centre
  async findByCenter(centerId: number) {
    // Vérifier que le centre existe
    const center = await this.prisma.center.findUnique({
      where: { id: centerId },
    });

    if (!center) {
      throw new NotFoundException(`Centre avec l'ID ${centerId} non trouvé`);
    }

    return this.prisma.project.findMany({
      where: { centerId },
      include: {
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Récupérer les projets par statut
  async findByStatus(status: ProjectStatus) {
    return this.prisma.project.findMany({
      where: { status },
      include: {
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Mettre à jour un projet
  async update(id: number, updateProjectDto: UpdateProjectDto) {
    // Vérifier si le projet existe
    await this.findOne(id);

    // Si le centerId est modifié, vérifier que le nouveau centre existe
    if (updateProjectDto.centerId) {
      const center = await this.prisma.center.findUnique({
        where: { id: updateProjectDto.centerId },
      });

      if (!center) {
        throw new BadRequestException(`Centre avec l'ID ${updateProjectDto.centerId} non trouvé`);
      }
    }

    const updatedProject = await this.prisma.project.update({
      where: { id },
      data: updateProjectDto,
      include: {
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    return updatedProject;
  }

  // Mettre à jour le statut d'un projet
  async updateStatus(id: number, status: ProjectStatus) {
    await this.findOne(id);

    const updatedProject = await this.prisma.project.update({
      where: { id },
      data: { status },
      include: {
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    return updatedProject;
  }

  // Supprimer un projet
  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.project.delete({
      where: { id },
    });

    return { message: `Projet avec l'ID ${id} supprimé avec succès` };
  }

  // Statistiques des projets
  async getStats() {
    const [
      totalProjects,
      pendingProjects,
      inProgressProjects,
      completedProjects,
      projectsByCenter,
      recentProjects,
    ] = await Promise.all([
      this.prisma.project.count(),
      this.prisma.project.count({ where: { status: ProjectStatus.PENDING } }),
      this.prisma.project.count({ where: { status: ProjectStatus.IN_PROGRESS } }),
      this.prisma.project.count({ where: { status: ProjectStatus.COMPLETED } }),
      this.prisma.project.groupBy({
        by: ['centerId'],
        _count: {
          centerId: true,
        },
        orderBy: {
          _count: {
            centerId: 'desc',
          },
        },
        take: 10,
      }),
      this.prisma.project.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 jours
          },
        },
      }),
    ]);

    // Récupérer les informations des centres pour les statistiques
    const centerIds = projectsByCenter.map(item => item.centerId);
    const centers = await this.prisma.center.findMany({
      where: { id: { in: centerIds } },
      select: { id: true, name: true, city: true },
    });

    const projectsByCenterWithNames = projectsByCenter.map(item => {
      const center = centers.find(c => c.id === item.centerId);
      return {
        centerId: item.centerId,
        centerName: center?.name || 'Centre inconnu',
        centerCity: center?.city || 'Ville inconnue',
        count: item._count.centerId,
      };
    });

    return {
      totalProjects,
      projectsByStatus: {
        pending: pendingProjects,
        inProgress: inProgressProjects,
        completed: completedProjects,
      },
      projectsByCenter: projectsByCenterWithNames,
      recentProjects,
      completionRate: totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0,
    };
  }

  // Rechercher des projets
  async search(query: string, status?: ProjectStatus, centerId?: number) {
    const where: any = {
      OR: [
        { title: { contains: query } },
        { description: { contains: query } },
      ],
    };

    if (status) {
      where.status = status;
    }

    if (centerId) {
      where.centerId = centerId;
    }

    return this.prisma.project.findMany({
      where,
      include: {
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
      take: 20, // Limiter les résultats de recherche
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
