import { IsNumber, IsString, IsOptional, IsEnum, IsEmail, IsBoolean, Min } from 'class-validator';
import { PaymentMethod } from '../types';

export class CreateDonationDto {
  @IsNumber({}, { message: 'Le montant doit être un nombre' })
  @Min(100, { message: 'Le montant minimum est de 100 XOF' })
  amount: number;

  @IsOptional()
  @IsString({ message: 'La devise doit être une chaîne de caractères' })
  currency?: string;

  @IsOptional()
  @IsNumber({}, { message: 'L\'ID du donateur doit être un nombre' })
  donorId?: number;

  @IsOptional()
  @IsString({ message: 'Le nom du donateur doit être une chaîne de caractères' })
  donorName?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Email invalide' })
  donorEmail?: string;

  @IsOptional()
  @IsNumber({}, { message: 'L\'ID du projet doit être un nombre' })
  projectId?: number;

  @IsOptional()
  @IsNumber({}, { message: 'L\'ID du centre doit être un nombre' })
  centerId?: number;

  @IsEnum(PaymentMethod, { message: 'Méthode de paiement invalide' })
  paymentMethod: PaymentMethod;

  @IsOptional()
  @IsString({ message: 'Le message doit être une chaîne de caractères' })
  message?: string;

  @IsOptional()
  @IsBoolean({ message: 'isAnonymous doit être un booléen' })
  isAnonymous?: boolean;
}
