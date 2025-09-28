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
import { DonationsService } from './donations.service';
import { CreateDonationDto } from './dto/create-donation.dto';
import { 
  ProcessPaymentDto, 
  TMonePaymentDto, 
  FloozPaymentDto, 
  StripePaymentDto, 
  PayPalPaymentDto 
} from './dto/process-payment.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser } from '../auth/user.decorator';
import { Role } from '../auth/types';
import type { AuthUser } from '../auth/types';
import { PaymentMethod, PaymentStatus } from './types';

@Controller('donations')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DonationsController {
  constructor(private readonly donationsService: DonationsService) {}

  // Créer une nouvelle donation (Tous les utilisateurs connectés)
  @Post()
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async create(@Body() createDonationDto: CreateDonationDto, @CurrentUser() currentUser: AuthUser) {
    // Si pas de donorId fourni, utiliser l'utilisateur connecté
    if (!createDonationDto.donorId && !createDonationDto.isAnonymous) {
      createDonationDto.donorId = currentUser.id;
    }

    const donation = await this.donationsService.create(createDonationDto);
    return {
      message: 'Donation créée avec succès',
      createdBy: currentUser.name,
      donation,
    };
  }

  // Traiter un paiement T-Money
  @Post('process/tmoney')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async processTMoneyPayment(@Body() paymentDto: TMonePaymentDto & { donationId: number }, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.processTMoneyPayment(paymentDto.donationId, {
      phoneNumber: paymentDto.phoneNumber,
      otp: paymentDto.otp,
    });
    
    return {
      message: 'Paiement T-Money traité avec succès',
      processedBy: currentUser.name,
      ...result,
    };
  }

  // Traiter un paiement Flooz
  @Post('process/flooz')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async processFloozPayment(@Body() paymentDto: FloozPaymentDto & { donationId: number }, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.processFloozPayment(paymentDto.donationId, {
      phoneNumber: paymentDto.phoneNumber,
      pin: paymentDto.pin,
    });
    
    return {
      message: 'Paiement Flooz traité avec succès',
      processedBy: currentUser.name,
      ...result,
    };
  }

  // Traiter un paiement Stripe
  @Post('process/stripe')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async processStripePayment(@Body() paymentDto: StripePaymentDto & { donationId: number }, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.processStripePayment(paymentDto.donationId, {
      paymentMethodId: paymentDto.paymentMethodId,
      confirmationToken: paymentDto.confirmationToken,
    });
    
    return {
      message: 'Paiement Stripe traité avec succès',
      processedBy: currentUser.name,
      ...result,
    };
  }

  // Traiter un paiement PayPal
  @Post('process/paypal')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async processPayPalPayment(@Body() paymentDto: PayPalPaymentDto & { donationId: number }, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.processPayPalPayment(paymentDto.donationId, {
      orderId: paymentDto.orderId,
      payerId: paymentDto.payerId,
    });
    
    return {
      message: 'Paiement PayPal traité avec succès',
      processedBy: currentUser.name,
      ...result,
    };
  }

  // Récupérer toutes les donations avec pagination et filtres
  @Get()
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async findAll(
    @CurrentUser() currentUser: AuthUser,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('status') status?: PaymentStatus,
    @Query('method') method?: PaymentMethod,
    @Query('projectId') projectId?: string,
    @Query('centerId') centerId?: string,
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const projectIdNum = projectId ? parseInt(projectId, 10) : undefined;
    const centerIdNum = centerId ? parseInt(centerId, 10) : undefined;
    
    const result = await this.donationsService.findAll(pageNum, limitNum, status, method, projectIdNum, centerIdNum);
    
    return {
      message: 'Liste des donations récupérée avec succès',
      requestedBy: currentUser.name,
      ...result,
    };
  }

  // Récupérer ses propres donations (Utilisateurs connectés)
  @Get('my-donations')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async getMyDonations(
    @CurrentUser() currentUser: AuthUser,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    
    // Filtrer par l'utilisateur connecté
    const result = await this.donationsService.findAll(pageNum, limitNum, undefined, undefined, undefined, undefined);
    
    // Filtrer côté application pour les donations de l'utilisateur
    const userDonations = result.donations.filter(donation => 
      donation.donorId === currentUser.id || 
      (!donation.isAnonymous && donation.donorEmail === currentUser.email)
    );
    
    return {
      message: 'Vos donations récupérées avec succès',
      requestedBy: currentUser.name,
      donations: userDonations,
      pagination: {
        ...result.pagination,
        total: userDonations.length,
      },
    };
  }

  // Récupérer les statistiques des donations (Admin + Center Manager)
  @Get('stats')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async getStats(@CurrentUser() currentUser: AuthUser) {
    const stats = await this.donationsService.getStats();
    return {
      message: 'Statistiques des donations',
      requestedBy: currentUser.name,
      stats,
    };
  }

  // Récupérer les donations par projet (Tous les utilisateurs connectés)
  @Get('by-project/:projectId')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findByProject(@Param('projectId', ParseIntPipe) projectId: number, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.findAll(1, 100, undefined, undefined, projectId);
    return {
      message: `Donations pour le projet ID ${projectId}`,
      requestedBy: currentUser.name,
      projectId,
      donations: result.donations,
    };
  }

  // Récupérer les donations par centre (Tous les utilisateurs connectés)
  @Get('by-center/:centerId')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findByCenter(@Param('centerId', ParseIntPipe) centerId: number, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.findAll(1, 100, undefined, undefined, undefined, centerId);
    return {
      message: `Donations pour le centre ID ${centerId}`,
      requestedBy: currentUser.name,
      centerId,
      donations: result.donations,
    };
  }

  // Récupérer les donations par statut (Admin + Center Manager)
  @Get('by-status/:status')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER)
  async findByStatus(@Param('status') status: PaymentStatus, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.findAll(1, 100, status);
    return {
      message: `Donations avec le statut ${status}`,
      requestedBy: currentUser.name,
      status,
      donations: result.donations,
    };
  }

  // Récupérer une donation par ID
  @Get(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    const donation = await this.donationsService.findOne(id);
    
    // Vérifier les permissions : Admin/Manager peuvent voir toutes les donations,
    // les autres utilisateurs ne peuvent voir que leurs propres donations
    if (
      currentUser.role !== Role.ADMIN &&
      currentUser.role !== Role.CENTER_MANAGER &&
      donation.donorId !== currentUser.id
    ) {
      return {
        message: 'Accès refusé : vous ne pouvez consulter que vos propres donations',
        statusCode: 403,
      };
    }

    return {
      message: 'Donation récupérée avec succès',
      requestedBy: currentUser.name,
      donation,
    };
  }

  // Mettre à jour une donation (Admin + propriétaire avant paiement)
  @Patch(':id')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDonationDto: any,
    @CurrentUser() currentUser: AuthUser,
  ) {
    const donation = await this.donationsService.findOne(id);
    
    // Vérifier les permissions
    if (
      currentUser.role !== Role.ADMIN &&
      donation.donorId !== currentUser.id
    ) {
      return {
        message: 'Accès refusé : vous ne pouvez modifier que vos propres donations',
        statusCode: 403,
      };
    }

    // Empêcher la modification si le paiement est déjà traité
    if (donation.paymentStatus === PaymentStatus.COMPLETED) {
      return {
        message: 'Impossible de modifier une donation déjà payée',
        statusCode: 400,
      };
    }

    const updatedDonation = await this.donationsService.update(id, updateDonationDto);
    return {
      message: 'Donation mise à jour avec succès',
      updatedBy: currentUser.name,
      donation: updatedDonation,
    };
  }

  // Annuler une donation (Admin + propriétaire si statut PENDING)
  @Patch(':id/cancel')
  @Roles(Role.ADMIN, Role.CENTER_MANAGER, Role.VOLUNTEER, Role.DONOR, Role.PARTNER)
  async cancel(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    const donation = await this.donationsService.findOne(id);
    
    // Vérifier les permissions
    if (
      currentUser.role !== Role.ADMIN &&
      donation.donorId !== currentUser.id
    ) {
      return {
        message: 'Accès refusé : vous ne pouvez annuler que vos propres donations',
        statusCode: 403,
      };
    }

    // Vérifier que la donation peut être annulée
    if (donation.paymentStatus === PaymentStatus.COMPLETED) {
      return {
        message: 'Impossible d\'annuler une donation déjà payée',
        statusCode: 400,
      };
    }

    await this.donationsService.updatePaymentStatus(id, PaymentStatus.CANCELLED);
    
    return {
      message: 'Donation annulée avec succès',
      cancelledBy: currentUser.name,
    };
  }

  // Supprimer une donation (Admin seulement)
  @Delete(':id')
  @Roles(Role.ADMIN)
  async remove(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: AuthUser) {
    const result = await this.donationsService.remove(id);
    return {
      ...result,
      deletedBy: currentUser.name,
    };
  }
}
