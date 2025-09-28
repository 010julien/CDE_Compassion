import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { 
  PaymentMethod, 
  PaymentStatus, 
  CreateDonationDto, 
  UpdateDonationDto,
  TMonePaymentData,
  FloozPaymentData,
  StripePaymentData,
  PayPalPaymentData
} from './types';

@Injectable()
export class DonationsService {
  constructor(private prisma: PrismaService) {}

  // Créer une nouvelle donation
  async create(createDonationDto: CreateDonationDto) {
    const { 
      amount, 
      currency = 'XOF', 
      donorId, 
      donorName, 
      donorEmail,
      projectId, 
      centerId, 
      paymentMethod, 
      message, 
      isAnonymous = false 
    } = createDonationDto;

    // Vérifier que le projet ou le centre existe
    if (projectId) {
      const project = await this.prisma.project.findUnique({
        where: { id: projectId },
      });
      if (!project) {
        throw new BadRequestException(`Projet avec l'ID ${projectId} non trouvé`);
      }
    }

    if (centerId) {
      const center = await this.prisma.center.findUnique({
        where: { id: centerId },
      });
      if (!center) {
        throw new BadRequestException(`Centre avec l'ID ${centerId} non trouvé`);
      }
    }

    // Vérifier que le donateur existe si donorId est fourni
    if (donorId) {
      const donor = await this.prisma.user.findUnique({
        where: { id: donorId },
      });
      if (!donor) {
        throw new BadRequestException(`Donateur avec l'ID ${donorId} non trouvé`);
      }
    }

    const donation = await this.prisma.donation.create({
      data: {
        amount,
        currency,
        donorId,
        donorName,
        donorEmail,
        projectId,
        centerId,
        paymentMethod,
        paymentStatus: PaymentStatus.PENDING,
        message,
        isAnonymous,
      },
      include: {
        donor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        project: {
          select: {
            id: true,
            title: true,
          },
        },
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    return donation;
  }

  // Traiter un paiement Mobile Money (T-Money)
  async processTMoneyPayment(donationId: number, paymentData: TMonePaymentData) {
    const donation = await this.findOne(donationId);
    
    if (donation.paymentMethod !== PaymentMethod.T_MONEY) {
      throw new BadRequestException('Cette donation n\'utilise pas T-Money');
    }

    try {
      // Mise à jour du statut en cours de traitement
      await this.updatePaymentStatus(donationId, PaymentStatus.PROCESSING);

      // Simulation de l'API T-Money (à remplacer par la vraie intégration)
      const tmoneyResult = await this.simulateTMoneyPayment(donation.amount, paymentData.phoneNumber);
      
      if (tmoneyResult.success) {
        await this.updatePaymentStatus(donationId, PaymentStatus.COMPLETED, tmoneyResult.transactionId);
        return { success: true, transactionId: tmoneyResult.transactionId };
      } else {
        await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
        throw new BadRequestException('Échec du paiement T-Money: ' + tmoneyResult.error);
      }
    } catch (error) {
      await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
      throw error;
    }
  }

  // Traiter un paiement Flooz
  async processFloozPayment(donationId: number, paymentData: FloozPaymentData) {
    const donation = await this.findOne(donationId);
    
    if (donation.paymentMethod !== PaymentMethod.FLOOZ) {
      throw new BadRequestException('Cette donation n\'utilise pas Flooz');
    }

    try {
      await this.updatePaymentStatus(donationId, PaymentStatus.PROCESSING);

      // Simulation de l'API Flooz (à remplacer par la vraie intégration)
      const floozResult = await this.simulateFloozPayment(donation.amount, paymentData.phoneNumber);
      
      if (floozResult.success) {
        await this.updatePaymentStatus(donationId, PaymentStatus.COMPLETED, floozResult.transactionId);
        return { success: true, transactionId: floozResult.transactionId };
      } else {
        await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
        throw new BadRequestException('Échec du paiement Flooz: ' + floozResult.error);
      }
    } catch (error) {
      await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
      throw error;
    }
  }

  // Traiter un paiement Stripe
  async processStripePayment(donationId: number, paymentData: StripePaymentData) {
    const donation = await this.findOne(donationId);
    
    if (donation.paymentMethod !== PaymentMethod.STRIPE) {
      throw new BadRequestException('Cette donation n\'utilise pas Stripe');
    }

    try {
      await this.updatePaymentStatus(donationId, PaymentStatus.PROCESSING);

      // Simulation de l'API Stripe (à remplacer par la vraie intégration)
      const stripeResult = await this.simulateStripePayment(donation.amount, paymentData.paymentMethodId);
      
      if (stripeResult.success) {
        await this.updatePaymentStatus(donationId, PaymentStatus.COMPLETED, stripeResult.transactionId);
        return { success: true, transactionId: stripeResult.transactionId };
      } else {
        await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
        throw new BadRequestException('Échec du paiement Stripe: ' + stripeResult.error);
      }
    } catch (error) {
      await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
      throw error;
    }
  }

  // Traiter un paiement PayPal
  async processPayPalPayment(donationId: number, paymentData: PayPalPaymentData) {
    const donation = await this.findOne(donationId);
    
    if (donation.paymentMethod !== PaymentMethod.PAYPAL) {
      throw new BadRequestException('Cette donation n\'utilise pas PayPal');
    }

    try {
      await this.updatePaymentStatus(donationId, PaymentStatus.PROCESSING);

      // Simulation de l'API PayPal (à remplacer par la vraie intégration)
      const paypalResult = await this.simulatePayPalPayment(donation.amount, paymentData.orderId);
      
      if (paypalResult.success) {
        await this.updatePaymentStatus(donationId, PaymentStatus.COMPLETED, paypalResult.transactionId);
        return { success: true, transactionId: paypalResult.transactionId };
      } else {
        await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
        throw new BadRequestException('Échec du paiement PayPal: ' + paypalResult.error);
      }
    } catch (error) {
      await this.updatePaymentStatus(donationId, PaymentStatus.FAILED);
      throw error;
    }
  }

  // Récupérer toutes les donations avec pagination et filtres
  async findAll(page = 1, limit = 10, status?: PaymentStatus, method?: PaymentMethod, projectId?: number, centerId?: number) {
    const skip = (page - 1) * limit;
    
    const where: any = {};
    
    if (status) {
      where.paymentStatus = status;
    }
    
    if (method) {
      where.paymentMethod = method;
    }
    
    if (projectId) {
      where.projectId = projectId;
    }
    
    if (centerId) {
      where.centerId = centerId;
    }

    const [donations, total] = await Promise.all([
      this.prisma.donation.findMany({
        where,
        skip,
        take: limit,
        include: {
          donor: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          project: {
            select: {
              id: true,
              title: true,
            },
          },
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
      this.prisma.donation.count({ where }),
    ]);

    return {
      donations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  // Récupérer une donation par ID
  async findOne(id: number) {
    const donation = await this.prisma.donation.findUnique({
      where: { id },
      include: {
        donor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        project: {
          select: {
            id: true,
            title: true,
            description: true,
          },
        },
        center: {
          select: {
            id: true,
            name: true,
            city: true,
            address: true,
          },
        },
      },
    });

    if (!donation) {
      throw new NotFoundException(`Donation avec l'ID ${id} non trouvée`);
    }

    return donation;
  }

  // Mettre à jour une donation
  async update(id: number, updateDonationDto: UpdateDonationDto) {
    await this.findOne(id);

    const updatedDonation = await this.prisma.donation.update({
      where: { id },
      data: updateDonationDto,
      include: {
        donor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        project: {
          select: {
            id: true,
            title: true,
          },
        },
        center: {
          select: {
            id: true,
            name: true,
            city: true,
          },
        },
      },
    });

    return updatedDonation;
  }

  // Mettre à jour le statut de paiement
  async updatePaymentStatus(id: number, status: PaymentStatus, transactionId?: string) {
    const updateData: any = { paymentStatus: status };
    if (transactionId) {
      updateData.transactionId = transactionId;
    }

    return this.prisma.donation.update({
      where: { id },
      data: updateData,
    });
  }

  // Supprimer une donation (Admin seulement)
  async remove(id: number) {
    await this.findOne(id);

    await this.prisma.donation.delete({
      where: { id },
    });

    return { message: `Donation avec l'ID ${id} supprimée avec succès` };
  }

  // Statistiques des donations
  async getStats() {
    const [
      totalDonations,
      totalAmount,
      completedDonations,
      pendingDonations,
      failedDonations,
      donationsByMethod,
      donationsByProject,
      recentDonations,
    ] = await Promise.all([
      this.prisma.donation.count(),
      this.prisma.donation.aggregate({
        where: { paymentStatus: PaymentStatus.COMPLETED },
        _sum: { amount: true },
      }),
      this.prisma.donation.count({ where: { paymentStatus: PaymentStatus.COMPLETED } }),
      this.prisma.donation.count({ where: { paymentStatus: PaymentStatus.PENDING } }),
      this.prisma.donation.count({ where: { paymentStatus: PaymentStatus.FAILED } }),
      this.prisma.donation.groupBy({
        by: ['paymentMethod'],
        _count: { paymentMethod: true },
        _sum: { amount: true },
      }),
      this.prisma.donation.findMany({
        where: { projectId: { not: null } },
        select: { projectId: true, amount: true },
        take: 10,
      }),
      this.prisma.donation.count({
        where: {
          createdAt: {
            gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 jours
          },
        },
      }),
    ]);

    return {
      totalDonations,
      totalAmount: totalAmount._sum.amount || 0,
      donationsByStatus: {
        completed: completedDonations,
        pending: pendingDonations,
        failed: failedDonations,
      },
      donationsByMethod: donationsByMethod.map(item => ({
        method: item.paymentMethod,
        count: item._count.paymentMethod,
        totalAmount: item._sum.amount || 0,
      })),
      donationsByProject: donationsByProject.reduce((acc, item) => {
        const existing = acc.find(p => p.projectId === item.projectId);
        if (existing) {
          existing.count += 1;
          existing.totalAmount += item.amount;
        } else {
          acc.push({
            projectId: item.projectId,
            count: 1,
            totalAmount: item.amount,
          });
        }
        return acc;
      }, [] as Array<{ projectId: number | null; count: number; totalAmount: number }>),
      recentDonations,
      successRate: totalDonations > 0 ? Math.round((completedDonations / totalDonations) * 100) : 0,
    };
  }

  // Méthodes de simulation des paiements (à remplacer par les vraies intégrations)
  private async simulateTMoneyPayment(amount: number, phoneNumber: string) {
    // Simulation - à remplacer par l'API T-Money réelle
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simule le délai
    
    if (phoneNumber.startsWith('228')) {
      return {
        success: true,
        transactionId: `TMONEY_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    } else {
      return {
        success: false,
        error: 'Numéro de téléphone invalide pour T-Money',
      };
    }
  }

  private async simulateFloozPayment(amount: number, phoneNumber: string) {
    // Simulation - à remplacer par l'API Flooz réelle
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (phoneNumber.startsWith('228')) {
      return {
        success: true,
        transactionId: `FLOOZ_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    } else {
      return {
        success: false,
        error: 'Numéro de téléphone invalide pour Flooz',
      };
    }
  }

  private async simulateStripePayment(amount: number, paymentMethodId: string) {
    // Simulation - à remplacer par l'API Stripe réelle
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (paymentMethodId.startsWith('pm_')) {
      return {
        success: true,
        transactionId: `STRIPE_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    } else {
      return {
        success: false,
        error: 'ID de méthode de paiement Stripe invalide',
      };
    }
  }

  private async simulatePayPalPayment(amount: number, orderId: string) {
    // Simulation - à remplacer par l'API PayPal réelle
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (orderId.length > 10) {
      return {
        success: true,
        transactionId: `PAYPAL_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
    } else {
      return {
        success: false,
        error: 'ID de commande PayPal invalide',
      };
    }
  }
}
