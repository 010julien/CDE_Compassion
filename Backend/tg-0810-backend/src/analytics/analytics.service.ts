import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '../auth/types';

export interface DashboardStats {
  overview: {
    totalUsers: number;
    totalCenters: number;
    totalProjects: number;
    totalDonations: number;
    totalAmount: number;
  };
  userStats: {
    byRole: Array<{ role: string; count: number }>;
    recentUsers: number;
    activeUsers: number;
  };
  centerStats: {
    byCities: Array<{ city: string; count: number }>;
    recentCenters: number;
    topCenters: Array<{ id: number; name: string; city: string; projectCount: number }>;
  };
  projectStats: {
    byStatus: Array<{ status: string; count: number }>;
    completionRate: number;
    recentProjects: number;
    topProjects: Array<{ id: number; title: string; donationCount: number; totalAmount: number }>;
  };
  donationStats: {
    byMethod: Array<{ method: string; count: number; totalAmount: number }>;
    byStatus: Array<{ status: string; count: number }>;
    successRate: number;
    recentDonations: number;
    monthlyTrend: Array<{ month: string; amount: number; count: number }>;
  };
  activityTimeline: Array<{
    date: string;
    type: 'user' | 'center' | 'project' | 'donation';
    count: number;
  }>;
}

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  // Dashboard complet pour Admin
  async getAdminDashboard(): Promise<DashboardStats> {
    const [
      totalUsers,
      totalCenters,
      totalProjects,
      totalDonations,
      totalDonationAmount,
      usersByRole,
      recentUsers,
      centersByCities,
      recentCenters,
      projectsByStatus,
      recentProjects,
      donationsByMethod,
      donationsByStatus,
      completedDonations,
      recentDonations,
    ] = await Promise.all([
      this.prisma.user.count(),
      this.prisma.center.count(),
      this.prisma.project.count(),
      this.prisma.donation.count(),
      this.prisma.donation.aggregate({
        where: { paymentStatus: 'COMPLETED' },
        _sum: { amount: true },
      }),
      this.prisma.user.groupBy({
        by: ['role'],
        _count: { role: true },
      }),
      this.prisma.user.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
      }),
      this.prisma.center.groupBy({
        by: ['city'],
        _count: { city: true },
      }),
      this.prisma.center.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
      }),
      this.prisma.project.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
      this.prisma.project.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
      }),
      this.prisma.donation.groupBy({
        by: ['paymentMethod'],
        _count: { paymentMethod: true },
        _sum: { amount: true },
      }),
      this.prisma.donation.groupBy({
        by: ['paymentStatus'],
        _count: { paymentStatus: true },
      }),
      this.prisma.donation.count({
        where: { paymentStatus: 'COMPLETED' },
      }),
      this.prisma.donation.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
        },
      }),
    ]);

    // Calculer les centres top avec nombre de projets
    const topCenters = await this.prisma.center.findMany({
      include: {
        _count: {
          select: { projects: true },
        },
      },
      orderBy: {
        projects: {
          _count: 'desc',
        },
      },
      take: 5,
    });

    // Calculer les projets top avec donations
    const topProjects = await this.prisma.project.findMany({
      include: {
        _count: {
          select: { donations: true },
        },
        donations: {
          where: { paymentStatus: 'COMPLETED' },
          select: { amount: true },
        },
      },
      orderBy: {
        donations: {
          _count: 'desc',
        },
      },
      take: 5,
    });

    // Tendance mensuelle des donations
    const monthlyTrend = await this.getMonthlyDonationTrend();

    // Timeline d'activité
    const activityTimeline = await this.getActivityTimeline();

    const completionRate = totalProjects > 0 
      ? Math.round((projectsByStatus.find(p => p.status === 'COMPLETED')?._count.status || 0) / totalProjects * 100)
      : 0;

    const successRate = totalDonations > 0 
      ? Math.round((completedDonations / totalDonations) * 100)
      : 0;

    return {
      overview: {
        totalUsers,
        totalCenters,
        totalProjects,
        totalDonations,
        totalAmount: totalDonationAmount._sum.amount || 0,
      },
      userStats: {
        byRole: usersByRole.map(item => ({
          role: item.role,
          count: item._count.role,
        })),
        recentUsers,
        activeUsers: totalUsers, // Peut être affiné avec une logique de "dernière activité"
      },
      centerStats: {
        byCities: centersByCities.map(item => ({
          city: item.city,
          count: item._count.city,
        })),
        recentCenters,
        topCenters: topCenters.map(center => ({
          id: center.id,
          name: center.name,
          city: center.city,
          projectCount: center._count.projects,
        })),
      },
      projectStats: {
        byStatus: projectsByStatus.map(item => ({
          status: item.status,
          count: item._count.status,
        })),
        completionRate,
        recentProjects,
        topProjects: topProjects.map(project => ({
          id: project.id,
          title: project.title,
          donationCount: project._count.donations,
          totalAmount: project.donations.reduce((sum, d) => sum + d.amount, 0),
        })),
      },
      donationStats: {
        byMethod: donationsByMethod.map(item => ({
          method: item.paymentMethod,
          count: item._count.paymentMethod,
          totalAmount: item._sum.amount || 0,
        })),
        byStatus: donationsByStatus.map(item => ({
          status: item.paymentStatus,
          count: item._count.paymentStatus,
        })),
        successRate,
        recentDonations,
        monthlyTrend,
      },
      activityTimeline,
    };
  }

  // Dashboard pour Center Manager (données limitées)
  async getManagerDashboard(userId: number): Promise<Partial<DashboardStats>> {
    // Pour un manager, on peut limiter aux centres qu'il gère
    // Pour simplifier, on retourne des stats générales mais sans données sensibles
    
    const [
      totalCenters,
      totalProjects,
      totalDonations,
      centersByCities,
      projectsByStatus,
      donationsByMethod,
    ] = await Promise.all([
      this.prisma.center.count(),
      this.prisma.project.count(),
      this.prisma.donation.count(),
      this.prisma.center.groupBy({
        by: ['city'],
        _count: { city: true },
      }),
      this.prisma.project.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
      this.prisma.donation.groupBy({
        by: ['paymentMethod'],
        _count: { paymentMethod: true },
        _sum: { amount: true },
      }),
    ]);

    return {
      overview: {
        totalUsers: 0, // Masqué pour les managers
        totalCenters,
        totalProjects,
        totalDonations,
        totalAmount: 0, // Masqué pour les managers
      },
      centerStats: {
        byCities: centersByCities.map(item => ({
          city: item.city,
          count: item._count.city,
        })),
        recentCenters: 0,
        topCenters: [],
      },
      projectStats: {
        byStatus: projectsByStatus.map(item => ({
          status: item.status,
          count: item._count.status,
        })),
        completionRate: 0,
        recentProjects: 0,
        topProjects: [],
      },
      donationStats: {
        byMethod: donationsByMethod.map(item => ({
          method: item.paymentMethod,
          count: item._count.paymentMethod,
          totalAmount: 0, // Masqué pour les managers
        })),
        byStatus: [],
        successRate: 0,
        recentDonations: 0,
        monthlyTrend: [],
      },
    };
  }

  // Statistiques spécifiques par centre
  async getCenterAnalytics(centerId: number) {
    const [
      center,
      projectsCount,
      donationsCount,
      totalDonationAmount,
      projectsByStatus,
      recentProjects,
      recentDonations,
    ] = await Promise.all([
      this.prisma.center.findUnique({
        where: { id: centerId },
        include: {
          _count: {
            select: { projects: true, donations: true },
          },
        },
      }),
      this.prisma.project.count({
        where: { centerId },
      }),
      this.prisma.donation.count({
        where: { centerId },
      }),
      this.prisma.donation.aggregate({
        where: { centerId, paymentStatus: 'COMPLETED' },
        _sum: { amount: true },
      }),
      this.prisma.project.groupBy({
        by: ['status'],
        where: { centerId },
        _count: { status: true },
      }),
      this.prisma.project.findMany({
        where: { centerId },
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          title: true,
          status: true,
          createdAt: true,
        },
      }),
      this.prisma.donation.findMany({
        where: { centerId },
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          amount: true,
          paymentStatus: true,
          createdAt: true,
          donor: {
            select: { name: true },
          },
        },
      }),
    ]);

    if (!center) {
      throw new Error('Centre non trouvé');
    }

    return {
      center: {
        id: center.id,
        name: center.name,
        city: center.city,
        address: center.address,
        projectsCount: center._count.projects,
        donationsCount: center._count.donations,
      },
      stats: {
        totalProjects: projectsCount,
        totalDonations: donationsCount,
        totalAmount: totalDonationAmount._sum.amount || 0,
        projectsByStatus: projectsByStatus.map(item => ({
          status: item.status,
          count: item._count.status,
        })),
      },
      recentActivity: {
        projects: recentProjects,
        donations: recentDonations,
      },
    };
  }

  // Statistiques spécifiques par projet
  async getProjectAnalytics(projectId: number) {
    const [
      project,
      donationsCount,
      totalDonationAmount,
      donationsByMethod,
      donationsByStatus,
      recentDonations,
      topDonors,
    ] = await Promise.all([
      this.prisma.project.findUnique({
        where: { id: projectId },
        include: {
          center: {
            select: { id: true, name: true, city: true },
          },
          _count: {
            select: { donations: true },
          },
        },
      }),
      this.prisma.donation.count({
        where: { projectId },
      }),
      this.prisma.donation.aggregate({
        where: { projectId, paymentStatus: 'COMPLETED' },
        _sum: { amount: true },
      }),
      this.prisma.donation.groupBy({
        by: ['paymentMethod'],
        where: { projectId },
        _count: { paymentMethod: true },
        _sum: { amount: true },
      }),
      this.prisma.donation.groupBy({
        by: ['paymentStatus'],
        where: { projectId },
        _count: { paymentStatus: true },
      }),
      this.prisma.donation.findMany({
        where: { projectId },
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: {
          id: true,
          amount: true,
          paymentStatus: true,
          createdAt: true,
          donor: {
            select: { name: true },
          },
        },
      }),
      this.prisma.donation.findMany({
        where: { projectId, paymentStatus: 'COMPLETED' },
        orderBy: { amount: 'desc' },
        take: 5,
        select: {
          amount: true,
          donor: {
            select: { name: true },
          },
        },
      }),
    ]);

    if (!project) {
      throw new Error('Projet non trouvé');
    }

    return {
      project: {
        id: project.id,
        title: project.title,
        description: project.description,
        status: project.status,
        center: project.center,
        donationsCount: project._count.donations,
      },
      stats: {
        totalDonations: donationsCount,
        totalAmount: totalDonationAmount._sum.amount || 0,
        donationsByMethod: donationsByMethod.map(item => ({
          method: item.paymentMethod,
          count: item._count.paymentMethod,
          totalAmount: item._sum.amount || 0,
        })),
        donationsByStatus: donationsByStatus.map(item => ({
          status: item.paymentStatus,
          count: item._count.paymentStatus,
        })),
      },
      recentDonations,
      topDonors: topDonors.map(donation => ({
        amount: donation.amount,
        donorName: donation.donor?.name || 'Anonyme',
      })),
    };
  }

  // Tendance mensuelle des donations
  private async getMonthlyDonationTrend() {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const donations = await this.prisma.donation.findMany({
      where: {
        createdAt: { gte: sixMonthsAgo },
        paymentStatus: 'COMPLETED',
      },
      select: {
        amount: true,
        createdAt: true,
      },
    });

    const monthlyData = new Map<string, { amount: number; count: number }>();

    donations.forEach(donation => {
      const monthKey = donation.createdAt.toISOString().substring(0, 7); // YYYY-MM
      const existing = monthlyData.get(monthKey) || { amount: 0, count: 0 };
      monthlyData.set(monthKey, {
        amount: existing.amount + donation.amount,
        count: existing.count + 1,
      });
    });

    return Array.from(monthlyData.entries()).map(([month, data]) => ({
      month,
      amount: data.amount,
      count: data.count,
    }));
  }

  // Timeline d'activité récente
  private async getActivityTimeline() {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [users, centers, projects, donations] = await Promise.all([
      this.prisma.user.findMany({
        where: { createdAt: { gte: sevenDaysAgo } },
        select: { createdAt: true },
      }),
      this.prisma.center.findMany({
        where: { createdAt: { gte: sevenDaysAgo } },
        select: { createdAt: true },
      }),
      this.prisma.project.findMany({
        where: { createdAt: { gte: sevenDaysAgo } },
        select: { createdAt: true },
      }),
      this.prisma.donation.findMany({
        where: { createdAt: { gte: sevenDaysAgo } },
        select: { createdAt: true },
      }),
    ]);

    const timeline = new Map<string, { user: number; center: number; project: number; donation: number }>();

    // Initialiser les 7 derniers jours
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateKey = date.toISOString().substring(0, 10);
      timeline.set(dateKey, { user: 0, center: 0, project: 0, donation: 0 });
    }

    // Compter les activités par jour
    users.forEach(item => {
      const dateKey = item.createdAt.toISOString().substring(0, 10);
      const existing = timeline.get(dateKey);
      if (existing) existing.user++;
    });

    centers.forEach(item => {
      const dateKey = item.createdAt.toISOString().substring(0, 10);
      const existing = timeline.get(dateKey);
      if (existing) existing.center++;
    });

    projects.forEach(item => {
      const dateKey = item.createdAt.toISOString().substring(0, 10);
      const existing = timeline.get(dateKey);
      if (existing) existing.project++;
    });

    donations.forEach(item => {
      const dateKey = item.createdAt.toISOString().substring(0, 10);
      const existing = timeline.get(dateKey);
      if (existing) existing.donation++;
    });

    return Array.from(timeline.entries()).map(([date, counts]) => [
      { date, type: 'user' as const, count: counts.user },
      { date, type: 'center' as const, count: counts.center },
      { date, type: 'project' as const, count: counts.project },
      { date, type: 'donation' as const, count: counts.donation },
    ]).flat();
  }

  // Statistiques en temps réel
  async getRealTimeStats() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const thisWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [
      todayStats,
      weekStats,
      monthStats,
      onlineUsers, // Simulation - à implémenter avec Redis ou session store
    ] = await Promise.all([
      this.getStatsForPeriod(today),
      this.getStatsForPeriod(thisWeek),
      this.getStatsForPeriod(thisMonth),
      Promise.resolve(0), // Placeholder pour les utilisateurs en ligne
    ]);

    return {
      today: todayStats,
      thisWeek: weekStats,
      thisMonth: monthStats,
      onlineUsers,
      lastUpdated: now.toISOString(),
    };
  }

  private async getStatsForPeriod(since: Date) {
    const [users, centers, projects, donations, donationAmount] = await Promise.all([
      this.prisma.user.count({ where: { createdAt: { gte: since } } }),
      this.prisma.center.count({ where: { createdAt: { gte: since } } }),
      this.prisma.project.count({ where: { createdAt: { gte: since } } }),
      this.prisma.donation.count({ where: { createdAt: { gte: since } } }),
      this.prisma.donation.aggregate({
        where: { createdAt: { gte: since }, paymentStatus: 'COMPLETED' },
        _sum: { amount: true },
      }),
    ]);

    return {
      users,
      centers,
      projects,
      donations,
      donationAmount: donationAmount._sum.amount || 0,
    };
  }
}
